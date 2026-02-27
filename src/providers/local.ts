import * as fs from 'fs';
import * as path from 'path';
import { IRepoProvider, languageFromPath, matchesGlobs } from './base';
import { RepoContext, RepoFile, AgentConfig } from '../types';
import { logger } from '../utils/logger';
import { dynamicImport } from '../utils/dynamic-import';

/**
 * Reads files from a local directory on disk.
 * Useful for development, CI pipelines, or when repo is already cloned.
 */
export class LocalProvider implements IRepoProvider {
  async fetchFiles(config: AgentConfig['targetRepo']): Promise<RepoContext> {
    const rootDir = config.url; // For local, url is the directory path
    logger.info(`Reading local files from: ${rootDir}`);

    if (!fs.existsSync(rootDir)) {
      throw new Error(`Local path does not exist: ${rootDir}`);
    }

    const defaultInclude = config.include || [
      '**/*.ts', '**/*.tsx', '**/*.js', '**/*.jsx',
      '**/*.css', '**/*.scss', '**/*.less',
      '**/*.html', '**/*.vue', '**/*.svelte',
    ];

    const defaultExclude = config.exclude || [
      '**/node_modules/**', '**/dist/**', '**/build/**',
      '**/.git/**', '**/coverage/**',
    ];

    const { glob } = await dynamicImport('glob');

    const allFiles = await glob('**/*', {
      cwd: rootDir,
      nodir: true,
      ignore: defaultExclude,
    });

    const files: RepoFile[] = [];
    for (const relPath of allFiles) {
      if (!matchesGlobs(relPath, defaultInclude, [])) continue;

      const fullPath = path.join(rootDir, relPath);
      try {
        const content = fs.readFileSync(fullPath, 'utf-8');
        files.push({
          path: relPath,
          content,
          language: languageFromPath(relPath),
          size: content.length,
        });
      } catch (err) {
        logger.warn(`Could not read ${fullPath}: ${err}`);
      }
    }

    logger.info(`Successfully read ${files.length} files`);

    return {
      provider: 'local',
      repoUrl: rootDir,
      branch: config.branch || 'local',
      files,
    };
  }
}
