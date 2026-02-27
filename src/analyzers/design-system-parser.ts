import {
  DesignSystem,
  DesignToken,
  DesignComponent,
  TextStyle,
  RepoFile,
  AgentConfig,
} from '../types';
import { logger } from '../utils/logger';

/**
 * Parses a design system repository / directory to extract tokens,
 * components, and text styles that will be used as the "source of truth"
 * during code review.
 */
export class DesignSystemParser {
  /**
   * Parse design system data from a set of files.
   * Works with common formats:
   *   - JSON token files (Style Dictionary, Tokens Studio, Figma Tokens)
   *   - CSS / SCSS variables
   *   - TypeScript / JS component exports
   */
  parse(files: RepoFile[], config: AgentConfig['designSystem']): DesignSystem {
    logger.info('Parsing design system sources…');

    const tokens: DesignToken[] = [];
    const components: DesignComponent[] = [];
    const textStyles: TextStyle[] = [];

    for (const file of files) {
      if (this.isTokenFile(file, config)) {
        tokens.push(...this.extractTokens(file));
      }
      if (this.isComponentFile(file, config)) {
        components.push(...this.extractComponents(file));
      }
      if (this.isStyleFile(file)) {
        textStyles.push(...this.extractTextStyles(file));
      }
    }

    logger.info(
      `Design system parsed: ${tokens.length} tokens, ${components.length} components, ${textStyles.length} text styles`,
    );

    return {
      name: 'design-system',
      tokens,
      components,
      textStyles,
    };
  }

  // ── Token extraction ───────────────────────────────────────

  private isTokenFile(file: RepoFile, config: AgentConfig['designSystem']): boolean {
    if (config.tokenFiles?.length) {
      return this.matchesAnyPattern(file.path, config.tokenFiles);
    }
    return (
      file.path.includes('token') ||
      file.path.includes('design-token') ||
      (file.language === 'json' && file.path.includes('style'))
    );
  }

  private extractTokens(file: RepoFile): DesignToken[] {
    const tokens: DesignToken[] = [];

    if (file.language === 'json') {
      try {
        const data = JSON.parse(file.content);
        this.walkTokenJson(data, [], tokens);
      } catch {
        logger.warn(`Failed to parse JSON token file: ${file.path}`);
      }
    }

    if (file.language === 'css' || file.language === 'scss') {
      tokens.push(...this.extractCssVariables(file.content));
    }

    return tokens;
  }

  /** Recursively walk a JSON token tree (Style Dictionary / Tokens Studio format) */
  private walkTokenJson(
    obj: Record<string, any>,
    path: string[],
    tokens: DesignToken[],
  ): void {
    if (obj && typeof obj === 'object') {
      // Leaf node: has a "value" or "$value" property
      if (obj.value !== undefined || obj.$value !== undefined) {
        const value = String(obj.value ?? obj.$value);
        const type = this.inferTokenType(obj.type || obj.$type || '', path);
        tokens.push({
          name: path.join('.'),
          value,
          type,
          description: obj.description || obj.$description,
          cssVariable: `--${path.join('-')}`,
          aliases: obj.aliases,
        });
        return;
      }
      // Recurse into children
      for (const [key, child] of Object.entries(obj)) {
        if (key.startsWith('$')) continue; // meta keys
        this.walkTokenJson(child, [...path, key], tokens);
      }
    }
  }

  private inferTokenType(
    rawType: string,
    path: string[],
  ): DesignToken['type'] {
    const t = rawType.toLowerCase();
    const p = path.join('.').toLowerCase();

    if (t.includes('color') || p.includes('color')) return 'color';
    if (t.includes('spacing') || p.includes('spacing') || p.includes('space'))
      return 'spacing';
    if (t.includes('fontSize') || p.includes('font-size') || p.includes('fontsize'))
      return 'font-size';
    if (t.includes('fontWeight') || p.includes('font-weight') || p.includes('fontweight'))
      return 'font-weight';
    if (t.includes('lineHeight') || p.includes('line-height') || p.includes('lineheight'))
      return 'line-height';
    if (t.includes('borderRadius') || p.includes('border-radius') || p.includes('radius'))
      return 'border-radius';
    if (t.includes('shadow') || p.includes('shadow')) return 'shadow';
    if (t.includes('opacity') || p.includes('opacity')) return 'opacity';
    if (t.includes('zIndex') || p.includes('z-index') || p.includes('zindex'))
      return 'z-index';
    return 'other';
  }

  private extractCssVariables(content: string): DesignToken[] {
    const tokens: DesignToken[] = [];
    const regex = /--([\w-]+)\s*:\s*([^;]+);/g;
    let match: RegExpExecArray | null;

    while ((match = regex.exec(content)) !== null) {
      const name = match[1];
      const value = match[2].trim();
      tokens.push({
        name,
        value,
        type: this.inferTokenType('', [name]),
        cssVariable: `--${name}`,
      });
    }
    return tokens;
  }

  // ── Component extraction ───────────────────────────────────

  private isComponentFile(file: RepoFile, config: AgentConfig['designSystem']): boolean {
    if (config.componentFiles?.length) {
      return this.matchesAnyPattern(file.path, config.componentFiles);
    }
    return (
      (file.language === 'typescript' || file.language === 'typescriptreact' ||
       file.language === 'javascript' || file.language === 'javascriptreact') &&
      (file.path.includes('/components/') || file.path.includes('/Component'))
    );
  }

  private extractComponents(file: RepoFile): DesignComponent[] {
    const components: DesignComponent[] = [];

    // ── Lit web components: @customElement('tag-name') ──
    const customElementRegex = /@customElement\(\s*['"]([^'"]+)['"]\s*\)/g;
    let ceMatch: RegExpExecArray | null;
    while ((ceMatch = customElementRegex.exec(file.content)) !== null) {
      const tagName = ceMatch[1];
      // Find the class name that follows the decorator
      const after = file.content.slice(ceMatch.index);
      const classMatch = after.match(/class\s+(\w+)/);
      const className = classMatch ? classMatch[1] : tagName;

      const deprecated =
        file.content.includes('@deprecated') &&
        Math.abs(file.content.indexOf('@deprecated') - ceMatch.index) < 300;

      // Extract @property() decorated props
      const props = this.extractLitProperties(file.content, ceMatch.index);

      components.push({
        name: className,
        tagName,
        importPath: file.path.replace(/\.(tsx?|jsx?|js)$/, ''),
        deprecated,
        description: this.extractJSDocDescription(file.content, ceMatch.index),
        props,
      });
    }

    // ── Lit web components: class X extends LitElement (without decorator) ──
    const litClassRegex = /class\s+(\w+)\s+extends\s+(?:Lit|Reactive)Element/g;
    let litMatch: RegExpExecArray | null;
    while ((litMatch = litClassRegex.exec(file.content)) !== null) {
      const className = litMatch[1];
      // Skip if already captured via @customElement
      if (components.some((c) => c.name === className)) continue;

      // Try to find a define() call for this class
      const defineRegex = new RegExp(
        `(?:customElements\\.define|window\\.customElements\\.define)\\s*\\(\\s*['"]([^'"]+)['"]\\s*,\\s*${className}`,
      );
      const defineMatch = file.content.match(defineRegex);
      const tagName = defineMatch ? defineMatch[1] : undefined;

      const deprecated =
        file.content.includes('@deprecated') &&
        Math.abs(file.content.indexOf('@deprecated') - litMatch.index) < 300;

      const props = this.extractLitProperties(file.content, litMatch.index);

      components.push({
        name: className,
        tagName,
        importPath: file.path.replace(/\.(tsx?|jsx?|js)$/, ''),
        deprecated,
        description: this.extractJSDocDescription(file.content, litMatch.index),
        props,
      });
    }

    // ── React / generic exports: export const/function/class Name ──
    const exportRegex =
      /export\s+(?:default\s+)?(?:const|function|class)\s+(\w+)/g;
    let match: RegExpExecArray | null;

    while ((match = exportRegex.exec(file.content)) !== null) {
      const name = match[1];
      // Skip lowercase names unlikely to be components
      if (name[0] !== name[0].toUpperCase()) continue;
      // Skip if already captured
      if (components.some((c) => c.name === name)) continue;

      const deprecated =
        file.content.includes(`@deprecated`) &&
        file.content.indexOf(`@deprecated`) < (match.index + 200);

      components.push({
        name,
        importPath: file.path.replace(/\.(tsx?|jsx?)$/, ''),
        deprecated,
        description: this.extractJSDocDescription(file.content, match.index),
      });
    }

    return components;
  }

  /**
   * Extract Lit @property() declarations from a class body.
   */
  private extractLitProperties(content: string, classStart: number): string[] | undefined {
    const props: string[] = [];

    // Find the class body (search for opening brace)
    const classBody = content.slice(classStart, classStart + 5000);

    // @property() decorator style
    const propDecoratorRegex = /@property\([^)]*\)\s+(?:accessor\s+)?(\w+)/g;
    let m: RegExpExecArray | null;
    while ((m = propDecoratorRegex.exec(classBody)) !== null) {
      props.push(m[1]);
    }

    // static properties = { ... } style
    const staticPropsMatch = classBody.match(/static\s+(?:get\s+)?properties\s*(?:=|\(\))\s*(?:return\s*)?\{([^}]+)\}/);
    if (staticPropsMatch) {
      const propsBlock = staticPropsMatch[1];
      const nameMatcher = /(\w+)\s*:/g;
      while ((m = nameMatcher.exec(propsBlock)) !== null) {
        if (!props.includes(m[1])) props.push(m[1]);
      }
    }

    return props.length > 0 ? props : undefined;
  }

  private extractJSDocDescription(content: string, beforeIndex: number): string | undefined {
    // Look backwards from the export for a JSDoc comment
    const preceding = content.slice(Math.max(0, beforeIndex - 500), beforeIndex);
    const jsdocMatch = preceding.match(/\/\*\*\s*([\s\S]*?)\s*\*\/\s*$/);
    if (jsdocMatch) {
      return jsdocMatch[1]
        .replace(/\n\s*\*\s?/g, ' ')
        .replace(/@\w+.*$/gm, '')
        .trim();
    }
    return undefined;
  }

  // ── Text style extraction ──────────────────────────────────

  private isStyleFile(file: RepoFile): boolean {
    return (
      file.language === 'css' ||
      file.language === 'scss' ||
      (file.language === 'json' && file.path.includes('typography'))
    );
  }

  private extractTextStyles(file: RepoFile): TextStyle[] {
    const styles: TextStyle[] = [];

    if (file.language === 'json') {
      try {
        const data = JSON.parse(file.content);
        this.walkTypographyJson(data, [], styles);
      } catch {
        // ignore
      }
    }

    if (file.language === 'css' || file.language === 'scss') {
      styles.push(...this.extractCssTextStyles(file.content));
    }

    return styles;
  }

  private walkTypographyJson(
    obj: Record<string, any>,
    path: string[],
    styles: TextStyle[],
  ): void {
    if (!obj || typeof obj !== 'object') return;

    if (obj.fontSize || obj.fontFamily) {
      styles.push({
        name: path.join('.'),
        fontFamily: String(obj.fontFamily || ''),
        fontSize: String(obj.fontSize || ''),
        fontWeight: String(obj.fontWeight || ''),
        lineHeight: String(obj.lineHeight || ''),
        letterSpacing: obj.letterSpacing ? String(obj.letterSpacing) : undefined,
      });
      return;
    }

    for (const [key, child] of Object.entries(obj)) {
      this.walkTypographyJson(child, [...path, key], styles);
    }
  }

  private extractCssTextStyles(content: string): TextStyle[] {
    const styles: TextStyle[] = [];
    // Match class definitions that look like typography classes
    const classRegex =
      /\.([\w-]+)\s*\{([^}]+)\}/g;
    let match: RegExpExecArray | null;

    while ((match = classRegex.exec(content)) !== null) {
      const className = match[1];
      const body = match[2];

      if (body.includes('font-size') || body.includes('font-family')) {
        styles.push({
          name: className,
          fontFamily: this.extractProp(body, 'font-family') || '',
          fontSize: this.extractProp(body, 'font-size') || '',
          fontWeight: this.extractProp(body, 'font-weight') || '',
          lineHeight: this.extractProp(body, 'line-height') || '',
          letterSpacing: this.extractProp(body, 'letter-spacing'),
          cssClass: className,
        });
      }
    }
    return styles;
  }

  private extractProp(cssBlock: string, prop: string): string | undefined {
    const regex = new RegExp(`${prop}\\s*:\\s*([^;]+);`);
    const match = cssBlock.match(regex);
    return match ? match[1].trim() : undefined;
  }

  // ── Glob helpers ───────────────────────────────────────────

  /**
   * Check whether a file path matches any of the given glob-like patterns.
   * Supports simple ** and * wildcards.
   */
  private matchesAnyPattern(filePath: string, patterns: string[]): boolean {
    const normalizedPath = filePath.replace(/\\/g, '/');
    return patterns.some((pattern) => {
      // Convert simple glob to regex
      const regexStr = pattern
        .replace(/\./g, '\\.')
        .replace(/\*\*\//g, '(.+/)?')
        .replace(/\*\*/g, '.*')
        .replace(/\*/g, '[^/]*');
      return new RegExp(regexStr).test(normalizedPath);
    });
  }
}
