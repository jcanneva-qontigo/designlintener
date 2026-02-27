import { IRepoProvider, languageFromPath, matchesGlobs } from './base';
import { RepoContext, RepoFile, AgentConfig } from '../types';
import { logger } from '../utils/logger';
import { dynamicImport } from '../utils/dynamic-import';

/**
 * Fetches code files from a GitHub repository using the GitHub REST API.
 */
export class GitHubProvider implements IRepoProvider {
  private token: string;

  constructor(token?: string) {
    this.token = token || process.env.GITHUB_TOKEN || '';
  }

  private async getOctokit() {
    const { Octokit } = await dynamicImport('@octokit/rest');
    return new Octokit({ auth: this.token });
  }

  async fetchFiles(config: AgentConfig['targetRepo']): Promise<RepoContext> {
    const octokit = await this.getOctokit();
    const { owner, repo } = this.parseRepoUrl(config.url);
    const branch = config.branch || 'main';

    logger.info(`Fetching files from GitHub: ${owner}/${repo}@${branch}`);

    // Get the full repo tree recursively
    const { data: refData } = await octokit.git.getRef({
      owner,
      repo,
      ref: `heads/${branch}`,
    });

    const commitSha = refData.object.sha;

    const { data: treeData } = await octokit.git.getTree({
      owner,
      repo,
      tree_sha: commitSha,
      recursive: 'true',
    });

    // Filter to relevant source files
    const relevantExtensions = new Set([
      'ts', 'tsx', 'js', 'jsx', 'css', 'scss', 'less',
      'html', 'vue', 'svelte', 'json',
    ]);

    const candidateFiles = treeData.tree.filter((item: any) => {
      if (item.type !== 'blob' || !item.path) return false;
      const ext = item.path.split('.').pop()?.toLowerCase() ?? '';
      if (!relevantExtensions.has(ext)) return false;
      return matchesGlobs(item.path, config.include, config.exclude);
    });

    logger.info(`Found ${candidateFiles.length} candidate files`);

    // Fetch content for each file (in batches to respect rate limits)
    const files: RepoFile[] = [];
    const batchSize = 10;

    for (let i = 0; i < candidateFiles.length; i += batchSize) {
      const batch = candidateFiles.slice(i, i + batchSize);
      const results = await Promise.all(
        batch.map(async (item: any) => {
          try {
            const { data } = await octokit.git.getBlob({
              owner,
              repo,
              file_sha: item.sha!,
            });
            const content = Buffer.from(data.content, 'base64').toString('utf-8');
            return {
              path: item.path!,
              content,
              language: languageFromPath(item.path!),
              size: data.size,
            } as RepoFile;
          } catch (err) {
            logger.warn(`Failed to fetch ${item.path}: ${err}`);
            return null;
          }
        }),
      );
      files.push(...results.filter(Boolean) as RepoFile[]);
    }

    logger.info(`Successfully fetched ${files.length} files`);

    return {
      provider: 'github',
      repoUrl: config.url,
      branch,
      files,
    };
  }

  private parseRepoUrl(url: string): { owner: string; repo: string } {
    // Handle formats:  https://github.com/owner/repo  or  owner/repo
    const match = url.match(/(?:github\.com\/)?([^/]+)\/([^/.]+)/);
    if (!match) throw new Error(`Invalid GitHub repo URL: ${url}`);
    return { owner: match[1], repo: match[2] };
  }
}
