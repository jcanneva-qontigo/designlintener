import { RepoContext, RepoFile, AgentConfig } from '../types';

/**
 * Abstract interface every repository provider must implement.
 */
export interface IRepoProvider {
  /**
   * Fetch relevant source files from the repository.
   */
  fetchFiles(config: AgentConfig['targetRepo']): Promise<RepoContext>;
}

/** File-extension → language mapping */
export function languageFromPath(path: string): string {
  const ext = path.split('.').pop()?.toLowerCase() ?? '';
  const map: Record<string, string> = {
    ts: 'typescript',
    tsx: 'typescriptreact',
    js: 'javascript',
    jsx: 'javascriptreact',
    css: 'css',
    scss: 'scss',
    less: 'less',
    html: 'html',
    json: 'json',
    yaml: 'yaml',
    yml: 'yaml',
    md: 'markdown',
    vue: 'vue',
    svelte: 'svelte',
  };
  return map[ext] || 'plaintext';
}

/**
 * Filter files by include / exclude glob patterns.
 * Works with minimatch-style patterns via the native glob module.
 */
export function matchesGlobs(
  filePath: string,
  include?: string[],
  exclude?: string[],
): boolean {
  // Quick implementation using basic pattern matching
  const matchPattern = (pattern: string, fp: string): boolean => {
    const regex = new RegExp(
      '^' +
        pattern
          .replace(/\./g, '\\.')
          .replace(/\*\*/g, '<<GLOBSTAR>>')
          .replace(/\*/g, '[^/]*')
          .replace(/<<GLOBSTAR>>/g, '.*') +
        '$',
    );
    return regex.test(fp);
  };

  if (include && include.length > 0) {
    const included = include.some((p) => matchPattern(p, filePath));
    if (!included) return false;
  }

  if (exclude && exclude.length > 0) {
    const excluded = exclude.some((p) => matchPattern(p, filePath));
    if (excluded) return false;
  }

  return true;
}
