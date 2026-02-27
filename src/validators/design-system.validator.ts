import { RepoFile, DesignSystem, ReviewFinding } from '../types';
import { logger } from '../utils/logger';
import { v4Fallback as uid } from '../utils/uid';

/**
 * Validates that the target codebase uses design system components,
 * tokens, and text styles correctly.
 */
export class DesignSystemValidator {
  constructor(private designSystem: DesignSystem) {}

  validate(files: RepoFile[]): ReviewFinding[] {
    const findings: ReviewFinding[] = [];

    for (const file of files) {
      findings.push(...this.checkComponentUsage(file));
      findings.push(...this.checkTokenUsage(file));
      findings.push(...this.checkHardcodedValues(file));
    }

    logger.info(`Design system validation: ${findings.length} findings`);
    return findings;
  }

  // ── Component usage checks ─────────────────────────────────

  private checkComponentUsage(file: RepoFile): ReviewFinding[] {
    const findings: ReviewFinding[] = [];

    if (!this.isComponentFile(file)) return findings;

    // Check for deprecated component usage
    for (const comp of this.designSystem.components) {
      if (!comp.deprecated) continue;

      // Match class name imports and JSX/HTML usage, plus web component tag names
      const patterns = [`<${comp.name}[\\s/>]`, `from\\s+['"].*${comp.name}`];
      if (comp.tagName) {
        patterns.push(`<${comp.tagName}[\\s/>]`);
      }
      const regex = new RegExp(patterns.join('|'), 'g');
      let match: RegExpExecArray | null;
      while ((match = regex.exec(file.content)) !== null) {
        const line = this.getLineNumber(file.content, match.index);
        const displayName = comp.tagName || comp.name;
        findings.push({
          id: uid(),
          category: 'component-usage',
          severity: 'error',
          file: file.path,
          line,
          component: displayName,
          message: `Deprecated component "${displayName}" is used.${comp.replacedBy ? ` Use "${comp.replacedBy}" instead.` : ''}`,
          suggestion: comp.replacedBy
            ? `Replace <${displayName}> with <${comp.replacedBy}>`
            : `Remove usage of deprecated component "${displayName}"`,
          snippet: this.getSnippet(file.content, match.index),
        });
      }
    }

    // Check for HTML elements that have design system equivalents
    const htmlToComponent: Record<string, string[]> = {};
    for (const comp of this.designSystem.components) {
      const lower = (comp.tagName || comp.name).toLowerCase();
      if (lower.includes('button')) htmlToComponent['<button'] = [...(htmlToComponent['<button'] || []), comp.tagName || comp.name];
      if (lower.includes('input')) htmlToComponent['<input'] = [...(htmlToComponent['<input'] || []), comp.tagName || comp.name];
      if (lower.includes('select')) htmlToComponent['<select'] = [...(htmlToComponent['<select'] || []), comp.tagName || comp.name];
      if (lower.includes('textarea')) htmlToComponent['<textarea'] = [...(htmlToComponent['<textarea'] || []), comp.tagName || comp.name];
      if (lower.includes('link') || lower.includes('anchor')) htmlToComponent['<a '] = [...(htmlToComponent['<a '] || []), comp.tagName || comp.name];
      if (lower.includes('modal') || lower.includes('dialog')) htmlToComponent['<dialog'] = [...(htmlToComponent['<dialog'] || []), comp.tagName || comp.name];
    }

    for (const [htmlTag, dsComponents] of Object.entries(htmlToComponent)) {
      const regex = new RegExp(htmlTag.replace('<', '<'), 'gi');
      let match: RegExpExecArray | null;
      while ((match = regex.exec(file.content)) !== null) {
        const line = this.getLineNumber(file.content, match.index);
        findings.push({
          id: uid(),
          category: 'component-usage',
          severity: 'warning',
          file: file.path,
          line,
          message: `Native HTML "${htmlTag.replace('<', '').trim()}" element used instead of design system component(s): ${dsComponents.join(', ')}`,
          suggestion: `Consider using ${dsComponents[0]} from the design system`,
          snippet: this.getSnippet(file.content, match.index),
        });
      }
    }

    return findings;
  }

  // ── Token usage checks ─────────────────────────────────────

  private checkTokenUsage(file: RepoFile): ReviewFinding[] {
    const findings: ReviewFinding[] = [];
    if (!this.isStyleFile(file)) return findings;

    // Build a quick lookup of known token values → token names
    const tokenValueMap = new Map<string, string>();
    for (const token of this.designSystem.tokens) {
      tokenValueMap.set(token.value.toLowerCase(), token.cssVariable || token.name);
    }

    return findings;
  }

  // ── Hardcoded value checks ─────────────────────────────────

  private checkHardcodedValues(file: RepoFile): ReviewFinding[] {
    const findings: ReviewFinding[] = [];
    if (!this.isStyleFile(file) && !this.isComponentFile(file)) return findings;

    // Check for hardcoded hex colors
    const hexRegex = /#[0-9a-fA-F]{3,8}\b/g;
    let match: RegExpExecArray | null;
    while ((match = hexRegex.exec(file.content)) !== null) {
      // Skip if it's inside a comment or it's a well-known non-color pattern
      const surrounding = file.content.slice(
        Math.max(0, match.index - 80),
        match.index + match[0].length + 20,
      );
      if (surrounding.includes('//') || surrounding.includes('/*')) continue;

      const hexValue = match[0].toLowerCase();
      const matchingToken = this.designSystem.tokens.find(
        (t) => t.type === 'color' && t.value.toLowerCase() === hexValue,
      );

      const line = this.getLineNumber(file.content, match.index);
      findings.push({
        id: uid(),
        category: 'color',
        severity: matchingToken ? 'warning' : 'info',
        file: file.path,
        line,
        message: matchingToken
          ? `Hardcoded color "${hexValue}" should use design token "${matchingToken.cssVariable || matchingToken.name}"`
          : `Hardcoded color "${hexValue}" found — verify it exists in the design system`,
        suggestion: matchingToken
          ? `Replace "${hexValue}" with var(${matchingToken.cssVariable})`
          : 'Use a design token or CSS variable instead of a hardcoded color',
        snippet: this.getSnippet(file.content, match.index),
      });
    }

    // Check for hardcoded pixel values in spacing contexts
    const pxRegex = /:\s*(\d+)px/g;
    while ((match = pxRegex.exec(file.content)) !== null) {
      const surrounding = file.content.slice(
        Math.max(0, match.index - 40),
        match.index,
      );
      if (
        surrounding.includes('margin') ||
        surrounding.includes('padding') ||
        surrounding.includes('gap')
      ) {
        const line = this.getLineNumber(file.content, match.index);
        findings.push({
          id: uid(),
          category: 'spacing',
          severity: 'info',
          file: file.path,
          line,
          message: `Hardcoded spacing value "${match[1]}px" — consider using a design system spacing token`,
          suggestion: 'Use a spacing token from the design system',
          snippet: this.getSnippet(file.content, match.index),
        });
      }
    }

    return findings;
  }

  // ── Helpers ────────────────────────────────────────────────

  private isComponentFile(file: RepoFile): boolean {
    return ['typescript', 'typescriptreact', 'javascript', 'javascriptreact', 'vue', 'svelte'].includes(
      file.language,
    );
  }

  private isStyleFile(file: RepoFile): boolean {
    return ['css', 'scss', 'less'].includes(file.language);
  }

  private getLineNumber(content: string, index: number): number {
    return content.slice(0, index).split('\n').length;
  }

  private getSnippet(content: string, index: number, radius = 100): string {
    return content.slice(Math.max(0, index - radius), index + radius).trim();
  }
}
