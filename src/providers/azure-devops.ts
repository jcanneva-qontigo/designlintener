import * as azdev from 'azure-devops-node-api';
import { IRepoProvider, languageFromPath, matchesGlobs } from './base';
import { RepoContext, RepoFile, AgentConfig } from '../types';
import { logger } from '../utils/logger';

/**
 * Fetches code files from an Azure DevOps repository using the Azure DevOps Node API.
 */
export class AzureDevOpsProvider implements IRepoProvider {
  private orgUrl: string;
  private token: string;

  constructor(orgUrl?: string, token?: string) {
    this.orgUrl = orgUrl || process.env.AZURE_DEVOPS_ORG_URL || '';
    this.token = token || process.env.AZURE_DEVOPS_TOKEN || '';
  }

  async fetchFiles(config: AgentConfig['targetRepo']): Promise<RepoContext> {
    const parsed = this.parseRepoUrl(config.url);
    const { project, repoName } = parsed;
    const branch = config.branch || 'main';

    // Auto-detect orgUrl from the repo URL if not set
    if (!this.orgUrl && parsed.orgUrl) {
      this.orgUrl = parsed.orgUrl;
    }
    if (!this.orgUrl) {
      throw new Error('Azure DevOps org URL is required. Set AZURE_DEVOPS_ORG_URL or include it in the repo URL.');
    }
    if (!this.token) {
      throw new Error('Azure DevOps PAT is required. Set AZURE_DEVOPS_TOKEN env variable.');
    }

    logger.info(`Fetching files from Azure DevOps: ${this.orgUrl} → ${project}/${repoName}@${branch}`);

    const authHandler = azdev.getPersonalAccessTokenHandler(this.token);
    const connection = new azdev.WebApi(this.orgUrl, authHandler);
    const gitApi = await connection.getGitApi();

    // Get repository ID
    const repos = await gitApi.getRepositories(project);
    const targetRepo = repos.find(
      (r) => r.name?.toLowerCase() === repoName.toLowerCase(),
    );
    if (!targetRepo || !targetRepo.id) {
      throw new Error(`Repository "${repoName}" not found in project "${project}". Available repos: ${repos.map(r => r.name).join(', ')}`);
    }

    // Get items (files) recursively — VersionControlRecursionType.Full = 120
    const items = await gitApi.getItems(
      targetRepo.id,
      project,
      '/',                     // scopePath
      120 as any,              // recursionLevel: Full (None=0, OneLevel=1, Full=120)
      true,                    // includeContentMetadata
      undefined,               // latestProcessedChange
      undefined,               // download
      undefined,               // includeLinks
      { version: branch, versionType: 0 } as any, // versionDescriptor
    );

    const relevantExtensions = new Set([
      'ts', 'tsx', 'js', 'jsx', 'css', 'scss', 'less',
      'html', 'vue', 'svelte', 'json',
    ]);

    const candidateItems = (items || []).filter((item) => {
      if (item.isFolder || !item.path) return false;
      // Normalize: strip leading '/' for glob matching
      const normalizedPath = item.path.startsWith('/') ? item.path.slice(1) : item.path;
      const ext = normalizedPath.split('.').pop()?.toLowerCase() ?? '';
      if (!relevantExtensions.has(ext)) return false;
      return matchesGlobs(normalizedPath, config.include, config.exclude);
    });

    logger.info(`Found ${candidateItems.length} candidate files`);

    const files: RepoFile[] = [];
    const batchSize = 10;

    for (let i = 0; i < candidateItems.length; i += batchSize) {
      const batch = candidateItems.slice(i, i + batchSize);
      const results = await Promise.all(
        batch.map(async (item) => {
          try {
            const stream = await gitApi.getItemContent(
              targetRepo.id!,
              item.path!,
              project,
              undefined,
              undefined,
              undefined,
              undefined,
              undefined,
              { version: branch, versionType: 0 } as any,
            );

            const content = await this.streamToString(stream as NodeJS.ReadableStream);
            const normalizedPath = item.path!.startsWith('/') ? item.path!.slice(1) : item.path!;

            return {
              path: normalizedPath,
              content,
              language: languageFromPath(normalizedPath),
              size: content.length,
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
      provider: 'azure-devops',
      repoUrl: config.url,
      branch,
      files,
    };
  }

  private parseRepoUrl(url: string): { project: string; repoName: string; orgUrl?: string } {
    // Handle: https://dev.azure.com/org/project/_git/repo
    const fullMatch = url.match(
      /https?:\/\/dev\.azure\.com\/([^/]+)\/([^/]+)\/_git\/([^/]+)/,
    );
    if (fullMatch) {
      return {
        orgUrl: `https://dev.azure.com/${fullMatch[1]}`,
        project: fullMatch[2],
        repoName: fullMatch[3],
      };
    }

    // Handle: https://dev.azure.com/org/_git/repo  (project = repo when omitted)
    const shortMatch = url.match(
      /https?:\/\/dev\.azure\.com\/([^/]+)\/_git\/([^/]+)/,
    );
    if (shortMatch) {
      return {
        orgUrl: `https://dev.azure.com/${shortMatch[1]}`,
        project: shortMatch[2],
        repoName: shortMatch[2],
      };
    }

    // Handle: org/project/repo shorthand
    const parts = url.split('/');
    if (parts.length >= 2) {
      return { project: parts[parts.length - 2], repoName: parts[parts.length - 1] };
    }
    throw new Error(`Invalid Azure DevOps repo URL: ${url}`);
  }

  private streamToString(stream: NodeJS.ReadableStream): Promise<string> {
    return new Promise((resolve, reject) => {
      const chunks: Buffer[] = [];
      stream.on('data', (chunk: Buffer) => chunks.push(chunk));
      stream.on('end', () => resolve(Buffer.concat(chunks).toString('utf-8')));
      stream.on('error', reject);
    });
  }
}
