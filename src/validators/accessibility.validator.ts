import { RepoFile, ReviewFinding } from '../types';
import { logger } from '../utils/logger';
import { v4Fallback as uid } from '../utils/uid';

/**
 * WCAG 2.1 AA level accessibility rules applied via static analysis
 * of HTML / JSX / TSX source code.
 *
 * This is NOT a runtime check (like axe-core in a browser) — it's a
 * heuristic-based analysis of source code looking for common
 * accessibility issues.  The AI engine will complement this with
 * deeper, context-aware analysis.
 *
 * WCAG 2.1 Level AA criteria covered (non-exhaustive):
 *  1.1.1  Non-text content (images without alt)
 *  1.3.1  Info and relationships (semantic HTML)
 *  1.4.3  Contrast (flagged for manual review)
 *  1.4.4  Resize text
 *  2.1.1  Keyboard accessible
 *  2.4.1  Bypass blocks (skip navigation)
 *  2.4.2  Page titled
 *  2.4.4  Link purpose
 *  2.4.6  Headings and labels
 *  3.1.1  Language of page
 *  3.3.2  Labels or instructions
 *  4.1.1  Parsing
 *  4.1.2  Name, Role, Value
 */
export class AccessibilityValidator {
  private wcagLevel: 'A' | 'AA' | 'AAA';

  constructor(wcagLevel: 'A' | 'AA' | 'AAA' = 'AA') {
    this.wcagLevel = wcagLevel;
  }

  validate(files: RepoFile[]): ReviewFinding[] {
    const findings: ReviewFinding[] = [];

    for (const file of files) {
      if (!this.isMarkupFile(file)) continue;

      findings.push(
        ...this.checkImagesAlt(file),
        ...this.checkFormLabels(file),
        ...this.checkHeadingOrder(file),
        ...this.checkLinkText(file),
        ...this.checkKeyboardHandlers(file),
        ...this.checkAriaAttributes(file),
        ...this.checkColorContrast(file),
        ...this.checkLanguageAttr(file),
        ...this.checkTabIndex(file),
        ...this.checkAutocomplete(file),
        ...this.checkSemanticElements(file),
      );
    }

    logger.info(`Accessibility validation (WCAG ${this.wcagLevel}): ${findings.length} findings`);
    return findings;
  }

  // ── 1.1.1  Non-text Content ────────────────────────────────

  private checkImagesAlt(file: RepoFile): ReviewFinding[] {
    const findings: ReviewFinding[] = [];

    // Check <img> without alt
    const imgRegex = /<img\b([^>]*)>/gi;
    let match: RegExpExecArray | null;
    while ((match = imgRegex.exec(file.content)) !== null) {
      const attrs = match[1];
      if (!attrs.includes('alt=') && !attrs.includes('alt =')) {
        findings.push(this.createFinding(
          file, match.index,
          'Images must have an alt attribute (WCAG 1.1.1)',
          'Add alt="descriptive text" or alt="" for decorative images',
          'wcag-1.1.1',
        ));
      }
      // Check for empty alt on non-decorative images
      if (/alt\s*=\s*["']\s*["']/i.test(attrs) && attrs.includes('role=')) {
        // OK — decorative image with explicit role
      }
    }

    // Check for background images without accessible alternatives
    const bgImageRegex = /background-image\s*:\s*url\(/gi;
    while ((match = bgImageRegex.exec(file.content)) !== null) {
      findings.push(this.createFinding(
        file, match.index,
        'Background images are not accessible to screen readers (WCAG 1.1.1). Ensure there is a text alternative if the image conveys information.',
        'Add a visually hidden text alternative or ensure the image is purely decorative',
        'wcag-1.1.1',
        'info',
      ));
    }

    // Check SVG without title or aria-label
    const svgRegex = /<svg\b([^>]*)>/gi;
    while ((match = svgRegex.exec(file.content)) !== null) {
      const attrs = match[1];
      if (
        !attrs.includes('aria-label') &&
        !attrs.includes('aria-labelledby') &&
        !attrs.includes('role="img"')
      ) {
        // Check if <title> follows within 200 chars
        const after = file.content.slice(match.index, match.index + 300);
        if (!after.includes('<title>')) {
          findings.push(this.createFinding(
            file, match.index,
            'SVG elements should have an accessible name via <title>, aria-label, or aria-labelledby (WCAG 1.1.1)',
            'Add aria-label="description" or include a <title> element inside the SVG',
            'wcag-1.1.1',
          ));
        }
      }
    }

    return findings;
  }

  // ── 3.3.2  Labels or Instructions ──────────────────────────

  private checkFormLabels(file: RepoFile): ReviewFinding[] {
    const findings: ReviewFinding[] = [];

    const inputRegex = /<(?:input|select|textarea)\b([^>]*)>/gi;
    let match: RegExpExecArray | null;

    while ((match = inputRegex.exec(file.content)) !== null) {
      const attrs = match[1];
      // Skip hidden or submit/button inputs
      if (/type\s*=\s*["'](?:hidden|submit|button|reset|image)["']/i.test(attrs)) continue;

      const hasLabel =
        attrs.includes('aria-label') ||
        attrs.includes('aria-labelledby') ||
        attrs.includes('id='); // id could be linked via <label htmlFor>

      if (!hasLabel) {
        findings.push(this.createFinding(
          file, match.index,
          'Form control lacks an accessible label (WCAG 3.3.2 / 1.3.1)',
          'Add aria-label, aria-labelledby, or associate with a <label> via htmlFor/id',
          'wcag-3.3.2',
        ));
      }
    }

    return findings;
  }

  // ── 2.4.6  Headings and Labels ─────────────────────────────

  private checkHeadingOrder(file: RepoFile): ReviewFinding[] {
    const findings: ReviewFinding[] = [];

    const headingRegex = /<h([1-6])\b/gi;
    const headingLevels: number[] = [];
    let match: RegExpExecArray | null;

    while ((match = headingRegex.exec(file.content)) !== null) {
      const level = parseInt(match[1], 10);
      headingLevels.push(level);

      if (headingLevels.length > 1) {
        const prev = headingLevels[headingLevels.length - 2];
        if (level > prev + 1) {
          findings.push(this.createFinding(
            file, match.index,
            `Heading level skipped: <h${prev}> → <h${level}>. Headings should not skip levels (WCAG 2.4.6)`,
            `Use <h${prev + 1}> instead, or restructure the heading hierarchy`,
            'wcag-2.4.6',
          ));
        }
      }
    }

    return findings;
  }

  // ── 2.4.4  Link Purpose ────────────────────────────────────

  private checkLinkText(file: RepoFile): ReviewFinding[] {
    const findings: ReviewFinding[] = [];

    // Links with generic text
    const linkRegex = /<a\b[^>]*>([^<]*)<\/a>/gi;
    const genericTexts = new Set([
      'click here', 'here', 'read more', 'more', 'link', 'learn more',
      'click', 'this', 'go', 'details',
    ]);
    let match: RegExpExecArray | null;

    while ((match = linkRegex.exec(file.content)) !== null) {
      const text = match[1].trim().toLowerCase();
      if (genericTexts.has(text)) {
        findings.push(this.createFinding(
          file, match.index,
          `Link text "${match[1].trim()}" is not descriptive (WCAG 2.4.4). Links should describe their destination.`,
          'Use descriptive link text that explains where the link goes, e.g., "View documentation"',
          'wcag-2.4.4',
        ));
      }
    }

    // Empty links
    const emptyLinkRegex = /<a\b([^>]*)>\s*<\/a>/gi;
    while ((match = emptyLinkRegex.exec(file.content)) !== null) {
      const attrs = match[1];
      if (!attrs.includes('aria-label') && !attrs.includes('aria-labelledby')) {
        findings.push(this.createFinding(
          file, match.index,
          'Empty link without accessible text (WCAG 2.4.4)',
          'Add text content, aria-label, or aria-labelledby to the link',
          'wcag-2.4.4',
          'error',
        ));
      }
    }

    return findings;
  }

  // ── 2.1.1  Keyboard ───────────────────────────────────────

  private checkKeyboardHandlers(file: RepoFile): ReviewFinding[] {
    const findings: ReviewFinding[] = [];

    // onClick without onKeyDown/onKeyUp/onKeyPress on non-interactive elements
    const onClickRegex = /<(?:div|span|p|section|article|li)\b([^>]*onClick[^>]*)>/gi;
    let match: RegExpExecArray | null;

    while ((match = onClickRegex.exec(file.content)) !== null) {
      const attrs = match[1];
      if (
        !attrs.includes('onKeyDown') &&
        !attrs.includes('onKeyUp') &&
        !attrs.includes('onKeyPress') &&
        !attrs.includes('role="button"') &&
        !attrs.includes("role='button'") &&
        !attrs.includes('tabIndex')
      ) {
        findings.push(this.createFinding(
          file, match.index,
          'Non-interactive element has onClick but no keyboard handler (WCAG 2.1.1). Users who navigate with keyboard cannot activate this element.',
          'Add onKeyDown handler and tabIndex={0}, or use a <button> element instead',
          'wcag-2.1.1',
        ));
      }
    }

    return findings;
  }

  // ── 4.1.2  Name, Role, Value ───────────────────────────────

  private checkAriaAttributes(file: RepoFile): ReviewFinding[] {
    const findings: ReviewFinding[] = [];

    // role without accessible name
    const roleRegex = /role\s*=\s*["'](\w+)["']/gi;
    let match: RegExpExecArray | null;

    const interactiveRoles = new Set([
      'button', 'link', 'tab', 'menuitem', 'checkbox', 'radio',
      'slider', 'textbox', 'combobox', 'listbox', 'dialog', 'alertdialog',
    ]);

    while ((match = roleRegex.exec(file.content)) !== null) {
      const role = match[1].toLowerCase();
      if (!interactiveRoles.has(role)) continue;

      // Check surrounding context for an accessible name
      const surrounding = file.content.slice(
        Math.max(0, match.index - 100),
        match.index + 200,
      );
      if (
        !surrounding.includes('aria-label') &&
        !surrounding.includes('aria-labelledby') &&
        !surrounding.includes('title=')
      ) {
        findings.push(this.createFinding(
          file, match.index,
          `Element with role="${role}" lacks an accessible name (WCAG 4.1.2)`,
          `Add aria-label or aria-labelledby to the element with role="${role}"`,
          'wcag-4.1.2',
        ));
      }
    }

    // Invalid ARIA attribute values
    const ariaHiddenRegex = /aria-hidden\s*=\s*["'](\w+)["']/gi;
    while ((match = ariaHiddenRegex.exec(file.content)) !== null) {
      const val = match[1].toLowerCase();
      if (val !== 'true' && val !== 'false') {
        findings.push(this.createFinding(
          file, match.index,
          `Invalid aria-hidden value "${match[1]}". Must be "true" or "false" (WCAG 4.1.1)`,
          'Set aria-hidden="true" or aria-hidden="false"',
          'wcag-4.1.1',
          'error',
        ));
      }
    }

    return findings;
  }

  // ── 1.4.3  Contrast (flagging) ─────────────────────────────

  private checkColorContrast(file: RepoFile): ReviewFinding[] {
    const findings: ReviewFinding[] = [];

    // Flag inline color styles for manual contrast verification
    const inlineColorRegex = /(?:color|background(?:-color)?)\s*:\s*(#[0-9a-fA-F]{3,8}|rgba?\([^)]+\)|hsla?\([^)]+\))/gi;
    let match: RegExpExecArray | null;

    while ((match = inlineColorRegex.exec(file.content)) !== null) {
      findings.push(this.createFinding(
        file, match.index,
        'Inline color value detected — verify contrast ratio meets WCAG 1.4.3 AA requirements (4.5:1 for normal text, 3:1 for large text)',
        'Use design system tokens and verify contrast ratio with a tool like WebAIM Contrast Checker',
        'wcag-1.4.3',
        'info',
      ));
    }

    return findings;
  }

  // ── 3.1.1  Language of Page ────────────────────────────────

  private checkLanguageAttr(file: RepoFile): ReviewFinding[] {
    const findings: ReviewFinding[] = [];

    if (file.language !== 'html') return findings;

    if (file.content.includes('<html') && !/<html[^>]+lang\s*=/i.test(file.content)) {
      findings.push(this.createFinding(
        file, 0,
        'The <html> element must have a lang attribute (WCAG 3.1.1)',
        'Add lang="en" (or appropriate language code) to the <html> element',
        'wcag-3.1.1',
        'error',
      ));
    }

    return findings;
  }

  // ── 2.4.7 / general  tabIndex ──────────────────────────────

  private checkTabIndex(file: RepoFile): ReviewFinding[] {
    const findings: ReviewFinding[] = [];

    // tabIndex > 0 is an anti-pattern
    const tabIndexRegex = /tabIndex\s*=\s*\{?\s*(\d+)\s*\}?/gi;
    let match: RegExpExecArray | null;

    while ((match = tabIndexRegex.exec(file.content)) !== null) {
      const value = parseInt(match[1], 10);
      if (value > 0) {
        findings.push(this.createFinding(
          file, match.index,
          `tabIndex={${value}} creates an unexpected tab order (WCAG 2.4.3). Positive tabIndex values are an anti-pattern.`,
          'Use tabIndex={0} to add to natural tab order, or tabIndex={-1} for programmatic focus only',
          'wcag-2.4.3',
        ));
      }
    }

    return findings;
  }

  // ── 1.3.5  Identify Input Purpose ──────────────────────────

  private checkAutocomplete(file: RepoFile): ReviewFinding[] {
    const findings: ReviewFinding[] = [];
    if (this.wcagLevel === 'A') return findings; // AA+ only

    const personalInputTypes = [
      'name', 'email', 'tel', 'address', 'postal', 'cc-number',
      'cc-name', 'cc-exp', 'password', 'username',
    ];

    const inputRegex = /<input\b([^>]*)>/gi;
    let match: RegExpExecArray | null;

    while ((match = inputRegex.exec(file.content)) !== null) {
      const attrs = match[1].toLowerCase();
      const isPersonal = personalInputTypes.some(
        (t) => attrs.includes(`type="${t}"`) || attrs.includes(`name="${t}"`) || attrs.includes(`id="${t}"`),
      );
      if (isPersonal && !attrs.includes('autocomplete')) {
        findings.push(this.createFinding(
          file, match.index,
          'Input for personal data should have an autocomplete attribute (WCAG 1.3.5)',
          'Add autocomplete="name" / "email" / "tel" etc. as appropriate',
          'wcag-1.3.5',
          'info',
        ));
      }
    }

    return findings;
  }

  // ── 1.3.1  Semantic HTML ───────────────────────────────────

  private checkSemanticElements(file: RepoFile): ReviewFinding[] {
    const findings: ReviewFinding[] = [];

    // Check for <div> / <span> acting as buttons
    const divButtonRegex = /<(?:div|span)\b[^>]*(?:onClick|on-click)[^>]*>/gi;
    let match: RegExpExecArray | null;

    while ((match = divButtonRegex.exec(file.content)) !== null) {
      const attrs = match[0];
      if (!attrs.includes('role=')) {
        findings.push(this.createFinding(
          file, match.index,
          'Non-semantic element used as interactive control without ARIA role (WCAG 1.3.1 / 4.1.2)',
          'Use a <button> element, or add role="button" with appropriate keyboard handling',
          'wcag-1.3.1',
        ));
      }
    }

    return findings;
  }

  // ── Helpers ────────────────────────────────────────────────

  private isMarkupFile(file: RepoFile): boolean {
    return [
      'html', 'typescriptreact', 'javascriptreact', 'vue', 'svelte',
    ].includes(file.language);
  }

  private createFinding(
    file: RepoFile,
    index: number,
    message: string,
    suggestion: string,
    rule: string,
    severity: ReviewFinding['severity'] = 'warning',
  ): ReviewFinding {
    const line = file.content.slice(0, index).split('\n').length;
    return {
      id: uid(),
      category: 'accessibility',
      severity,
      file: file.path,
      line,
      message,
      suggestion,
      rule,
      snippet: file.content.slice(Math.max(0, index - 60), index + 100).trim(),
    };
  }
}
