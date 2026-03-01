#!/usr/bin/env node

import { Command } from 'commander';
import * as dotenv from 'dotenv';
import { DesignReviewAgent } from './index';
import { loadConfig } from './config';
import { AgentConfig } from './types';

dotenv.config();

const program = new Command();

// Dynamic import for chalk (ESM-only)
let chalk: any;
async function getChalk() {
  if (!chalk) {
    const dynamicImport = new Function('specifier', 'return import(specifier)');
    chalk = (await dynamicImport('chalk')).default;
  }
  return chalk;
}

program
  .name('design-review')
  .description(
    'AI-powered design review agent — validates code against design systems, Storybook, Supernova guidelines, and WCAG accessibility standards.',
  )
  .version('1.0.0');

program
  .command('review')
  .description('Run a design review on a repository')
  .option('-c, --config <path>', 'Path to config file')
  .option('-r, --repo <url>', 'Target repository URL or local path')
  .option('-b, --branch <branch>', 'Branch to review', 'main')
  .option('-p, --provider <provider>', 'Repository provider: github | azure-devops | local')
  .option('-d, --design-system <url>', 'Design system repo URL or local path')
  .option('-s, --storybook <url>', 'Storybook instance URL')
  .option('-g, --guidelines <path>', 'Supernova guidelines file path')
  .option('-a, --a11y-level <level>', 'WCAG level: A | AA | AAA', 'AA')
  .option('--agent-endpoint <url>', 'Copilot Studio agent endpoint URL')
  .option('--agent-key <key>', 'Copilot Studio Direct Line API key')
  .option('-o, --output <format>', 'Output format: json | markdown | html', 'markdown')
  .option('-f, --file <path>', 'Output file path')
  .option('--no-ai', 'Skip AI-powered analysis')
  .action(async (opts) => {
    const chalk = await getChalk();
    console.log(chalk.blue.bold('\n╔══════════════════════════════════════════╗'));
    console.log(chalk.blue.bold('║     Design Review Agent v1.0.0           ║'));
    console.log(chalk.blue.bold('╚══════════════════════════════════════════╝\n'));

    try {
      // Load base config from file, then overlay CLI options
      const baseConfig = loadConfig(opts.config);
      const config = mergeCliOptions(baseConfig, opts);

      if (!config.targetRepo.url) {
        console.error(chalk.red('Error: Target repository URL is required. Use --repo <url> or provide a config file.'));
        process.exit(1);
      }

      const agent = new DesignReviewAgent(config);
      const report = await agent.run();

      // Print summary to console
      console.log('');
      console.log(chalk.bold('═══ Review Summary ═══'));
      const scoreColor =
        report.summary.score >= 80
          ? chalk.green
          : report.summary.score >= 50
            ? chalk.yellow
            : chalk.red;
      console.log(`Score: ${scoreColor.bold(String(report.summary.score) + '/100')}`);
      console.log(`Errors: ${chalk.red(String(report.summary.errors))} | Warnings: ${chalk.yellow(String(report.summary.warnings))} | Info: ${chalk.blue(String(report.summary.infos))}`);
      console.log(`Total findings: ${report.summary.totalFindings}`);
      console.log('');

    } catch (err: any) {
      console.error(chalk.red(`\nReview failed: ${err.message}`));
      if (process.env.LOG_LEVEL === 'debug') {
        console.error(err.stack);
      }
      process.exit(1);
    }
  });

program
  .command('init')
  .description('Create a sample configuration file')
  .option('-f, --format <format>', 'Config format: json | yaml', 'yaml')
  .action(async (opts) => {
    const chalk = await getChalk();
    const fs = require('fs');

    if (opts.format === 'yaml') {
      const yaml = require('js-yaml');
      const sample = yaml.dump(SAMPLE_CONFIG, { lineWidth: 120 });
      fs.writeFileSync('design-review.config.yaml', sample);
      console.log(chalk.green('Created design-review.config.yaml'));
    } else {
      fs.writeFileSync(
        'design-review.config.json',
        JSON.stringify(SAMPLE_CONFIG, null, 2),
      );
      console.log(chalk.green('Created design-review.config.json'));
    }
  });

program.parse();

// ── Helpers ──────────────────────────────────────────────────

function mergeCliOptions(config: AgentConfig, opts: any): AgentConfig {
  if (opts.repo) config.targetRepo.url = opts.repo;
  if (opts.branch) config.targetRepo.branch = opts.branch;
  if (opts.provider) config.targetRepo.provider = opts.provider;
  if (opts.designSystem) {
    config.designSystem.repoUrl = opts.designSystem;
  }
  if (opts.storybook) {
    config.storybook = { url: opts.storybook };
  }
  if (opts.guidelines) {
    config.supernova = {
      ...config.supernova,
      guidelinesFile: opts.guidelines,
    };
  }
  if (opts.a11yLevel) {
    config.accessibility.level = opts.a11yLevel.toUpperCase() as 'A' | 'AA' | 'AAA';
  }
  if (opts.agentEndpoint) config.ai.endpoint = opts.agentEndpoint;
  if (opts.agentKey) config.ai.apiKey = opts.agentKey;
  if (opts.output) {
    config.output = { ...config.output, format: opts.output };
  }
  if (opts.file) {
    config.output = { ...config.output, format: config.output?.format || 'markdown', file: opts.file };
  }

  return config;
}

const SAMPLE_CONFIG = {
  targetRepo: {
    url: 'https://github.com/your-org/your-app',
    branch: 'main',
    provider: 'github',
    include: ['src/**/*.tsx', 'src/**/*.ts', 'src/**/*.css', 'src/**/*.scss'],
    exclude: ['**/*.test.*', '**/*.spec.*', '**/node_modules/**'],
  },
  designSystem: {
    repoUrl: 'https://github.com/your-org/design-system',
    branch: 'main',
    tokenFiles: ['tokens/**/*.json'],
    componentFiles: ['src/components/**/*.tsx'],
  },
  storybook: {
    url: 'https://your-storybook.example.com',
  },
  supernova: {
    guidelinesFile: './supernova-guidelines.json',
  },
  accessibility: {
    level: 'AA',
  },
  ai: {
    agentName: 'Design Review Agent',
    // endpoint and apiKey are set via env vars COPILOT_STUDIO_ENDPOINT and COPILOT_STUDIO_API_KEY
  },
  output: {
    format: 'markdown',
    file: 'design-review-report.md',
  },
};
