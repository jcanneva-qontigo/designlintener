#!/usr/bin/env node

import { Command } from 'commander';
import * as dotenv from 'dotenv';
import * as fs from 'fs';
import * as path from 'path';
import { exec } from 'node:child_process';
import { DesignReviewAgent } from './index';
import { loadConfig } from './config';
import { ReportGenerator } from './report';
import { AgentConfig } from './types';
import type { ViewerPayload } from './web/viewer';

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
  .option('-m, --model <model>', 'AI model to use', 'gpt-4o')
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
  .command('view')
  .description('Open a local web page to view a report file or generate and view one in-memory')
  .option('-f, --file <path>', 'Report file path')
  .option('-c, --config <path>', 'Path to config file (used when generating report for viewer)')
  .option('-r, --repo <url>', 'Target repository URL or local path (used when generating report for viewer)')
  .option('-b, --branch <branch>', 'Branch to review', 'main')
  .option('--provider <provider>', 'Repository provider: github | azure-devops | local')
  .option('-d, --design-system <url>', 'Design system repo URL or local path')
  .option('-s, --storybook <url>', 'Storybook instance URL')
  .option('-g, --guidelines <path>', 'Supernova guidelines file path')
  .option('-a, --a11y-level <level>', 'WCAG level: A | AA | AAA', 'AA')
  .option('-m, --model <model>', 'AI model to use', 'gpt-4o')
  .option('--no-ai', 'Skip AI-powered analysis')
  .option('--import-md <path>', 'Use Import button to load a pre-generated report file (POC mode)')
  .option('-p, --port <port>', 'Port for local web viewer', '4173')
  .action(async (opts) => {
    const chalk = await getChalk();
    const { startReportViewer, startReportViewerWithImportAction } = await import('./web/viewer');

    const port = Number(opts.port);
    if (!Number.isFinite(port) || port < 1 || port > 65535) {
      console.error(chalk.red(`Invalid port: ${opts.port}`));
      process.exit(1);
    }

    let viewer;
    if (opts.file && fs.existsSync(opts.file)) {
      viewer = await startReportViewer(opts.file, port);
      console.log(chalk.gray(`Viewing file: ${opts.file}`));
    } else {
      const baseConfig = loadConfig(opts.config);
      const config = mergeCliOptions(baseConfig, opts);

      if (!config.targetRepo.url) {
        console.error(chalk.red('Error: Target repository URL is required. Use --repo <url> or provide a config file.'));
        process.exit(1);
      }

      viewer = await startReportViewerWithImportAction(async () => {
        if (opts.importMd) {
          return createViewerPayloadFromFile(opts.importMd);
        }

        const agent = new DesignReviewAgent(config);
        const report = await agent.run();
        const reportGenerator = new ReportGenerator();
        const markdownContent = await reportGenerator.generate(report, 'markdown');

        return {
          format: 'markdown',
          content: markdownContent,
          fileName: 'in-memory-report.md',
          filePath: '<in-memory>',
        };
      }, port);
      if (opts.importMd) {
        console.log(chalk.gray(`Viewer is ready. Click "Import Repository" to load ${opts.importMd}.`));
      } else {
        console.log(chalk.gray('Viewer is ready. Click "Import Repository" in the browser to generate the report.'));
      }
    }

    console.log(chalk.green(`Report viewer running at ${viewer.url}`));
    const opened = await openUrlInBrowser(viewer.url);
    if (opened) {
      console.log(chalk.gray('Opened in your default browser.'));
    } else {
      console.log(chalk.gray(`Open this URL manually: ${viewer.url}`));
    }
    console.log(chalk.gray('Press Ctrl+C to stop.'));

    const stop = async () => {
      await viewer.close();
      process.exit(0);
    };

    process.on('SIGINT', stop);
    process.on('SIGTERM', stop);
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
  if (opts.model) config.ai.model = opts.model;
  if (opts.output) {
    config.output = { ...config.output, format: opts.output };
  }
  if (opts.file) {
    config.output = { ...config.output, format: config.output?.format || 'markdown', file: opts.file };
  }

  return config;
}

function openUrlInBrowser(url: string): Promise<boolean> {
  const escapedUrl = String(url).replace(/"/g, '\\"');
  let command = '';

  if (process.platform === 'win32') {
    command = `start "" "${escapedUrl}"`;
  } else if (process.platform === 'darwin') {
    command = `open "${escapedUrl}"`;
  } else {
    command = `xdg-open "${escapedUrl}"`;
  }

  return new Promise((resolve) => {
    exec(command, (error) => {
      resolve(!error);
    });
  });
}

function createViewerPayloadFromFile(filePath: string): ViewerPayload {
  const resolvedPath = path.resolve(String(filePath));
  if (!fs.existsSync(resolvedPath)) {
    throw new Error(`Report file does not exist: ${resolvedPath}`);
  }

  const fileName = path.basename(resolvedPath);
  const ext = path.extname(fileName).toLowerCase();
  let format: ViewerPayload['format'] = 'markdown';

  if (ext === '.json') {
    format = 'json';
  } else if (ext === '.html' || ext === '.htm') {
    format = 'html';
  }

  return {
    format,
    content: fs.readFileSync(resolvedPath, 'utf-8'),
    fileName,
    filePath: resolvedPath,
  };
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
    model: 'gpt-4o',
  },
  output: {
    format: 'markdown',
    file: 'design-review-report.md',
  },
};
