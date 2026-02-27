import { AgentConfig, ReviewFinding, ReviewReport, RepoContext, DesignSystem, SupernovaGuidelinesSet } from './types';
import { createRepoProvider } from './providers';
import { DesignSystemParser } from './analyzers/design-system-parser';
import {
  DesignSystemValidator,
  StorybookValidator,
  SupernovaValidator,
  AccessibilityValidator,
} from './validators';
import { AIReviewEngine } from './ai';
import { ReportGenerator } from './report';
import { loadConfig } from './config';
import { logger } from './utils/logger';

export { AgentConfig } from './types';
export { loadConfig } from './config';

/**
 * Main orchestrator: coordinates all providers, validators, and the AI
 * engine to produce a comprehensive design review report.
 */
export class DesignReviewAgent {
  private config: AgentConfig;

  constructor(config: AgentConfig) {
    this.config = config;
  }

  /**
   * Run the full review pipeline and return the final report.
   */
  async run(): Promise<ReviewReport> {
    const startTime = Date.now();
    const allFindings: ReviewFinding[] = [];

    // ── Step 1: Fetch target repo files ─────────────────────
    logger.info('═══ Step 1/6: Fetching target repository files…');
    const repoProvider = await createRepoProvider(this.config);
    const repoContext: RepoContext = await repoProvider.fetchFiles(this.config.targetRepo);
    logger.info(`Fetched ${repoContext.files.length} files from ${repoContext.provider}`);

    // ── Step 2: Parse design system ─────────────────────────
    logger.info('═══ Step 2/6: Parsing design system…');
    const dsParser = new DesignSystemParser();
    let designSystem: DesignSystem;

    if (this.config.designSystem.repoUrl || this.config.designSystem.localPath) {
      // Fetch the design system files
      const dsRepoConfig = {
        url: this.config.designSystem.repoUrl || this.config.designSystem.localPath || '',
        branch: this.config.designSystem.branch,
        provider: (this.config.designSystem.localPath ? 'local' : this.config.targetRepo.provider) as any,
        include: [
          ...(this.config.designSystem.tokenFiles || []),
          ...(this.config.designSystem.componentFiles || []),
          '**/*.json', '**/*.css', '**/*.scss', '**/*.ts', '**/*.tsx',
        ],
      };
      const dsProvider = await createRepoProvider({ ...this.config, targetRepo: dsRepoConfig });
      const dsContext = await dsProvider.fetchFiles(dsRepoConfig);
      designSystem = dsParser.parse(dsContext.files, this.config.designSystem);
    } else {
      // Try to infer design system from the target repo itself
      logger.info('No separate design system source — analyzing target repo…');
      designSystem = dsParser.parse(repoContext.files, this.config.designSystem);
    }

    // ── Step 3: Design system validation ────────────────────
    logger.info('═══ Step 3/6: Validating design system compliance…');
    const dsValidator = new DesignSystemValidator(designSystem);
    allFindings.push(...dsValidator.validate(repoContext.files));

    // ── Step 4: Storybook validation ────────────────────────
    logger.info('═══ Step 4/6: Validating Storybook alignment…');
    if (this.config.storybook?.url) {
      const sbValidator = new StorybookValidator(this.config.storybook.url);
      await sbValidator.loadManifest();
      allFindings.push(...sbValidator.validate(repoContext.files));
    } else {
      logger.info('No Storybook URL configured — skipping');
    }

    // ── Step 5: Supernova guidelines validation ─────────────
    logger.info('═══ Step 5/6: Validating Supernova guidelines…');
    let guidelinesSet: SupernovaGuidelinesSet | null = null;
    if (this.config.supernova) {
      const snValidator = new SupernovaValidator();
      guidelinesSet = await snValidator.loadGuidelines(this.config.supernova);
      allFindings.push(...snValidator.validate(repoContext.files));
    } else {
      logger.info('No Supernova configuration — skipping');
    }

    // ── Step 6: Accessibility validation ────────────────────
    logger.info('═══ Step 6/6: Validating WCAG accessibility…');
    const a11yValidator = new AccessibilityValidator(this.config.accessibility.level);
    allFindings.push(...a11yValidator.validate(repoContext.files));

    // ── Step 7: AI-powered deep review ──────────────────────
    logger.info('═══ Bonus: Running AI-powered deep review…');
    const aiEngine = new AIReviewEngine(this.config.ai);
    const aiFindings = await aiEngine.review(
      repoContext.files,
      designSystem,
      guidelinesSet,
    );
    allFindings.push(...aiFindings);

    // ── Build report ────────────────────────────────────────
    const duration = Date.now() - startTime;
    const reportGen = new ReportGenerator();
    const report = reportGen.buildReport(allFindings, {
      repoUrl: this.config.targetRepo.url,
      branch: repoContext.branch,
      metadata: {
        designSystemRepo: this.config.designSystem.repoUrl,
        storybookUrl: this.config.storybook?.url,
        supernovaSource: this.config.supernova?.guidelinesFile || this.config.supernova?.apiUrl,
        wcagLevel: this.config.accessibility.level,
        analyzedFiles: repoContext.files.length,
        duration,
      },
    });

    // ── Output ──────────────────────────────────────────────
    const outputFormat = this.config.output?.format || 'markdown';
    const outputFile = this.config.output?.file || `design-review-report.${outputFormat === 'json' ? 'json' : outputFormat === 'html' ? 'html' : 'md'}`;
    await reportGen.generate(report, outputFormat, outputFile);

    logger.info(`\n✅ Review complete! Score: ${report.summary.score}/100`);
    logger.info(`   Errors: ${report.summary.errors} | Warnings: ${report.summary.warnings} | Info: ${report.summary.infos}`);
    logger.info(`   Report saved to: ${outputFile}`);

    return report;
  }
}
