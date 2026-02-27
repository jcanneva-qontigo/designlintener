import * as fs from 'fs';
import * as yaml from 'js-yaml';
import {
  SupernovaGuideline,
  SupernovaGuidelinesSet,
  ReviewFinding,
  RepoFile,
  AgentConfig,
} from '../types';
import { logger } from '../utils/logger';
import { v4Fallback as uid } from '../utils/uid';

/**
 * Loads Supernova design-system guidelines (from an exported file or API)
 * and validates code against the rules and patterns defined in them.
 *
 * Supernova exports can be JSON or YAML with structures describing
 * component usage rules, naming conventions, spacing rules, etc.
 */
export class SupernovaValidator {
  private guidelines: SupernovaGuidelinesSet | null = null;

  /**
   * Load guidelines from a file path or raw content.
   */
  async loadGuidelines(config: AgentConfig['supernova']): Promise<SupernovaGuidelinesSet> {
    if (!config) {
      this.guidelines = { source: 'none', guidelines: [] };
      return this.guidelines;
    }

    if (config.guidelinesFile) {
      return this.loadFromFile(config.guidelinesFile);
    }

    if (config.apiUrl) {
      return this.loadFromApi(config.apiUrl, config.apiToken);
    }

    this.guidelines = { source: 'none', guidelines: [] };
    return this.guidelines;
  }

  /**
   * Load from an exported JSON/YAML file.
   */
  private async loadFromFile(filePath: string): Promise<SupernovaGuidelinesSet> {
    logger.info(`Loading Supernova guidelines from file: ${filePath}`);

    if (!fs.existsSync(filePath)) {
      logger.warn(`Supernova guidelines file not found: ${filePath} — skipping`);
      this.guidelines = { source: filePath, guidelines: [] };
      return this.guidelines;
    }

    const raw = fs.readFileSync(filePath, 'utf-8');
    let data: any;

    if (filePath.endsWith('.yaml') || filePath.endsWith('.yml')) {
      data = yaml.load(raw);
    } else {
      data = JSON.parse(raw);
    }

    const guidelines = this.parseGuidelinesData(data);
    this.guidelines = { source: filePath, guidelines };

    logger.info(`Loaded ${guidelines.length} Supernova guidelines`);
    return this.guidelines;
  }

  /**
   * Load from the Supernova API (placeholder — real implementation
   * would use Supernova's REST API with proper auth).
   */
  private async loadFromApi(
    apiUrl: string,
    apiToken?: string,
  ): Promise<SupernovaGuidelinesSet> {
    logger.info(`Fetching Supernova guidelines from API: ${apiUrl}`);

    try {
      const axios = (await import('axios')).default;
      const { data } = await axios.get(apiUrl, {
        headers: apiToken ? { Authorization: `Bearer ${apiToken}` } : {},
        timeout: 15000,
      });

      const guidelines = this.parseGuidelinesData(data);
      this.guidelines = { source: apiUrl, guidelines };

      logger.info(`Fetched ${guidelines.length} Supernova guidelines`);
      return this.guidelines;
    } catch (err) {
      logger.warn(`Failed to fetch from Supernova API: ${err}`);
      this.guidelines = { source: apiUrl, guidelines: [] };
      return this.guidelines;
    }
  }

  /**
   * Validate code files against loaded guidelines.
   */
  validate(files: RepoFile[]): ReviewFinding[] {
    if (!this.guidelines || this.guidelines.guidelines.length === 0) return [];

    const findings: ReviewFinding[] = [];

    for (const guideline of this.guidelines.guidelines) {
      for (const file of files) {
        findings.push(...this.checkGuideline(guideline, file));
      }
    }

    logger.info(`Supernova validation: ${findings.length} findings`);
    return findings;
  }

  // ── Guideline checking ─────────────────────────────────────

  private checkGuideline(
    guideline: SupernovaGuideline,
    file: RepoFile,
  ): ReviewFinding[] {
    const findings: ReviewFinding[] = [];

    // If the guideline has machine-checkable "don't" examples, search for them
    if (guideline.dontExamples) {
      for (const dontPattern of guideline.dontExamples) {
        try {
          const regex = new RegExp(this.escapeForRegex(dontPattern), 'gi');
          let match: RegExpExecArray | null;
          while ((match = regex.exec(file.content)) !== null) {
            const line = file.content.slice(0, match.index).split('\n').length;
            findings.push({
              id: uid(),
              category: 'supernova-guideline',
              severity: 'warning',
              file: file.path,
              line,
              rule: guideline.id,
              message: `Violates guideline "${guideline.title}": ${guideline.description}`,
              suggestion:
                guideline.doExamples && guideline.doExamples.length > 0
                  ? `Preferred pattern: ${guideline.doExamples[0]}`
                  : 'Review the Supernova guideline and update accordingly',
              snippet: file.content.slice(
                Math.max(0, match.index - 60),
                match.index + match[0].length + 60,
              ),
            });
          }
        } catch {
          // If the pattern isn't valid regex, skip
        }
      }
    }

    // If the guideline has a regex rule, apply it
    if (guideline.rule) {
      try {
        const regex = new RegExp(guideline.rule, 'gm');
        let match: RegExpExecArray | null;
        while ((match = regex.exec(file.content)) !== null) {
          const line = file.content.slice(0, match.index).split('\n').length;
          findings.push({
            id: uid(),
            category: 'supernova-guideline',
            severity: 'warning',
            file: file.path,
            line,
            rule: guideline.id,
            message: `Guideline "${guideline.title}": ${guideline.description}`,
            suggestion: guideline.doExamples?.[0] || 'See Supernova guidelines',
          });
        }
      } catch {
        // Invalid regex rule
      }
    }

    return findings;
  }

  // ── Parsing helpers ────────────────────────────────────────

  private parseGuidelinesData(data: any): SupernovaGuideline[] {
    if (!data) return [];

    // Handle array format
    if (Array.isArray(data)) {
      return data.map((item, i) => this.normalizGuideline(item, i));
    }

    // Handle object with guidelines array
    if (data.guidelines && Array.isArray(data.guidelines)) {
      return data.guidelines.map((item: any, i: number) =>
        this.normalizGuideline(item, i),
      );
    }

    // Handle object with rules
    if (data.rules && Array.isArray(data.rules)) {
      return data.rules.map((item: any, i: number) =>
        this.normalizGuideline(item, i),
      );
    }

    return [];
  }

  private normalizGuideline(item: any, index: number): SupernovaGuideline {
    return {
      id: item.id || `sn-${index + 1}`,
      title: item.title || item.name || `Guideline ${index + 1}`,
      category: item.category || item.group || 'general',
      description: item.description || item.body || '',
      doExamples: Array.isArray(item.doExamples)
        ? item.doExamples
        : item.do
          ? [item.do]
          : undefined,
      dontExamples: Array.isArray(item.dontExamples)
        ? item.dontExamples
        : item.dont
          ? [item.dont]
          : undefined,
      rule: item.rule || item.pattern || undefined,
    };
  }

  private escapeForRegex(str: string): string {
    // Only escape if it doesn't already look like a regex
    if (/[.*+?^${}()|[\]\\]/.test(str) && str.length > 3) {
      return str; // Assume it's already a regex
    }
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }
}
