import axios from 'axios';
import { StorybookManifest, StorybookComponent, ReviewFinding, RepoFile } from '../types';
import { logger } from '../utils/logger';
import { v4Fallback as uid } from '../utils/uid';

/**
 * Validates that the target codebase's component usage aligns with what
 * is documented / available in a Storybook instance.
 *
 * It connects to a running Storybook and fetches the stories manifest,
 * then cross-references the components found in the code.
 */
export class StorybookValidator {
  private manifest: StorybookManifest | null = null;

  constructor(private storybookUrl: string) {}

  /**
   * Fetch the Storybook stories.json / index.json manifest.
   */
  async loadManifest(): Promise<StorybookManifest> {
    logger.info(`Fetching Storybook manifest from ${this.storybookUrl}`);

    // Strip query string and hash, and trailing slashes
    const baseUrl = this.storybookUrl.split('?')[0].split('#')[0].replace(/\/+$/, '');

    const urls = [
      `${baseUrl}/index.json`,
      `${baseUrl}/stories.json`,
    ];

    for (const url of urls) {
      try {
        logger.info(`Trying Storybook manifest at: ${url}`);
        const { data } = await axios.get(url, { timeout: 15000 });
        const stories = this.parseManifest(data);
        this.manifest = { url: baseUrl, stories };
        logger.info(`Loaded ${stories.length} stories from Storybook`);
        return this.manifest;
      } catch (err: any) {
        logger.warn(`Failed to fetch ${url}: ${err.message || err}`);
      }
    }

    logger.warn('Could not fetch Storybook manifest — skipping Storybook validation');
    this.manifest = { url: baseUrl, stories: [] };
    return this.manifest;
  }

  /**
   * Validate code files against the Storybook manifest.
   */
  validate(files: RepoFile[]): ReviewFinding[] {
    if (!this.manifest || this.manifest.stories.length === 0) return [];

    const findings: ReviewFinding[] = [];
    const storybookComponents = new Set(
      this.manifest.stories.map((s) => s.name.toLowerCase()),
    );

    // Build a map of component names used in the codebase
    for (const file of files) {
      if (!this.isComponentFile(file)) continue;

      const componentUsages = this.extractComponentUsages(file);

      for (const usage of componentUsages) {
        // Check if component exists in Storybook
        if (!storybookComponents.has(usage.name.toLowerCase())) {
          // Only flag if it looks like a custom component (PascalCase, not HTML)
          if (usage.name[0] === usage.name[0].toUpperCase() && usage.name.length > 1) {
            findings.push({
              id: uid(),
              category: 'component-usage',
              severity: 'info',
              file: file.path,
              line: usage.line,
              component: usage.name,
              message: `Component "${usage.name}" is used but not found in Storybook — it may be undocumented or a non-design-system component`,
              suggestion: `Verify that "${usage.name}" is part of the design system. If so, add a Storybook story for it.`,
            });
          }
        }
      }
    }

    logger.info(`Storybook validation: ${findings.length} findings`);
    return findings;
  }

  // ── Internal helpers ───────────────────────────────────────

  private parseManifest(data: any): StorybookComponent[] {
    const stories: StorybookComponent[] = [];

    // Storybook 7+ index.json format
    if (data.entries || data.stories) {
      const entries = data.entries || data.stories;
      for (const [id, entry] of Object.entries(entries) as [string, any][]) {
        if (entry.type === 'story' || entry.type === 'docs' || !entry.type) {
          stories.push({
            id,
            name: entry.name || entry.title || id,
            importPath: entry.importPath,
          });
        }
      }
    }

    // Storybook 6 stories.json format
    if (data.stories && typeof data.stories === 'object' && !data.entries) {
      for (const [id, entry] of Object.entries(data.stories) as [string, any][]) {
        stories.push({
          id,
          name: entry.name || entry.kind || id,
          importPath: entry.parameters?.fileName,
        });
      }
    }

    return stories;
  }

  private extractComponentUsages(
    file: RepoFile,
  ): { name: string; line: number }[] {
    const usages: { name: string; line: number }[] = [];

    // Match JSX / TSX component usage: <ComponentName
    const jsxRegex = /<([A-Z][A-Za-z0-9.]+)/g;
    let match: RegExpExecArray | null;
    while ((match = jsxRegex.exec(file.content)) !== null) {
      const name = match[1].split('.').pop()!; // Handle Namespace.Component
      const line = file.content.slice(0, match.index).split('\n').length;
      usages.push({ name, line });
    }

    return usages;
  }

  private isComponentFile(file: RepoFile): boolean {
    return ['typescriptreact', 'javascriptreact', 'vue', 'svelte'].includes(
      file.language,
    );
  }
}
