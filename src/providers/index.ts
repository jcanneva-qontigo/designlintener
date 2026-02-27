import { AgentConfig } from '../types';
import { IRepoProvider } from './base';

export { IRepoProvider } from './base';

/**
 * Factory: create the correct repo provider based on config.
 * Providers are loaded lazily to avoid pulling in ESM-only
 * dependencies (e.g. @octokit/rest) when they aren't needed.
 */
export async function createRepoProvider(config: AgentConfig): Promise<IRepoProvider> {
  switch (config.targetRepo.provider) {
    case 'github': {
      const { GitHubProvider } = await import('./github');
      return new GitHubProvider();
    }
    case 'azure-devops': {
      const { AzureDevOpsProvider } = await import('./azure-devops');
      return new AzureDevOpsProvider();
    }
    case 'local': {
      const { LocalProvider } = await import('./local');
      return new LocalProvider();
    }
    default:
      throw new Error(`Unsupported repo provider: ${config.targetRepo.provider}`);
  }
}
