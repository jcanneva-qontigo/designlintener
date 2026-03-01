import * as fs from 'fs';
import * as yaml from 'js-yaml';
import { AgentConfig } from '../types';
import { logger } from '../utils/logger';

const DEFAULT_CONFIG_FILES = [
  'design-review.config.json',
  'design-review.config.yaml',
  'design-review.config.yml',
  '.designreviewrc',
  '.designreviewrc.json',
  '.designreviewrc.yaml',
];

/**
 * Load agent configuration from a file, or merge CLI overrides.
 */
export function loadConfig(filePath?: string): AgentConfig {
  let raw: Record<string, any> = {};

  if (filePath) {
    raw = readConfigFile(filePath);
  } else {
    for (const candidate of DEFAULT_CONFIG_FILES) {
      if (fs.existsSync(candidate)) {
        logger.info(`Found config file: ${candidate}`);
        raw = readConfigFile(candidate);
        break;
      }
    }
  }

  return normalizeConfig(raw);
}

function readConfigFile(path: string): Record<string, any> {
  const content = fs.readFileSync(path, 'utf-8');
  if (path.endsWith('.yaml') || path.endsWith('.yml')) {
    return yaml.load(content) as Record<string, any>;
  }
  return JSON.parse(content);
}

function normalizeConfig(raw: Record<string, any>): AgentConfig {
  return {
    targetRepo: {
      url: raw.targetRepo?.url || '',
      branch: raw.targetRepo?.branch || 'main',
      provider: raw.targetRepo?.provider || 'github',
      include: raw.targetRepo?.include || ['**/*.tsx', '**/*.jsx', '**/*.ts', '**/*.js', '**/*.css', '**/*.scss', '**/*.html'],
      exclude: raw.targetRepo?.exclude || ['**/node_modules/**', '**/dist/**', '**/build/**', '**/*.test.*', '**/*.spec.*'],
    },
    designSystem: {
      repoUrl: raw.designSystem?.repoUrl,
      localPath: raw.designSystem?.localPath,
      branch: raw.designSystem?.branch,
      tokenFiles: raw.designSystem?.tokenFiles,
      componentFiles: raw.designSystem?.componentFiles,
    },
    storybook: raw.storybook ? { url: raw.storybook.url } : undefined,
    supernova: raw.supernova
      ? {
          guidelinesFile: raw.supernova.guidelinesFile,
          apiUrl: raw.supernova.apiUrl,
          apiToken: raw.supernova.apiToken,
        }
      : undefined,
    accessibility: {
      level: raw.accessibility?.level || 'AA',
      rules: raw.accessibility?.rules,
    },
    ai: {
      endpoint: raw.ai?.endpoint,
      apiKey: raw.ai?.apiKey,
      agentName: raw.ai?.agentName || 'Design Review Agent',
      tenantId: raw.ai?.tenantId,
      clientId: raw.ai?.clientId,
      clientSecret: raw.ai?.clientSecret,
    },
    output: {
      format: raw.output?.format || 'markdown',
      file: raw.output?.file,
    },
  };
}
