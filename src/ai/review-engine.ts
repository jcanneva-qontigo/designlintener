import axios from 'axios';
import {
  AgentConfig,
  DesignSystem,
  RepoFile,
  ReviewFinding,
  FindingCategory,
  Severity,
} from '../types';
import { logger } from '../utils/logger';
import { v4Fallback as uid } from '../utils/uid';

/**
 * Regional Direct Line endpoints for Copilot Studio bots.
 * Copilot Studio bots are registered on regional Direct Line services,
 * not the global directline.botframework.com.
 */
const DIRECTLINE_REGIONS = [
  'https://europe.directline.botframework.com/v3/directline',
  'https://directline.botframework.com/v3/directline',
  'https://asia.directline.botframework.com/v3/directline',
];

/** Patterns that indicate the agent hit its usage / rate limit. */
const RATE_LIMIT_PATTERNS = [
  'usage limit',
  'currently unavailable',
  'try again later',
  'rate limit',
  'too many requests',
  'quota exceeded',
];

/** File extensions worth sending to the AI for design review. */
const REVIEWABLE_EXTENSIONS = [
  '.html',
  '.component.ts',
  '.component.tsx',
  '.scss',
  '.css',
  '.component.jsx',
  '.tsx',
  '.jsx',
];

/** Extensions to always skip (low value for design review). */
const SKIP_PATTERNS = [
  '.spec.ts', '.spec.tsx', '.test.ts', '.test.tsx', '.test.js',
  '.module.ts', '.module.js',
  '.service.ts', '.service.js',
  '.model.ts', '.interface.ts',
  '.mock.ts', '.stub.ts',
  '.d.ts',
  '.map',
  '.json',
  '.md',
  '.txt',
  '.config.ts', '.config.js',
  'environment.ts', 'environment.prod.ts',
];

/**
 * AI Review Engine — Copilot Studio via Direct Line (regional).
 *
 * Authentication flow (NO Entra ID / App Registration required):
 *  1. Exchange Direct Line secret for a short-lived token (regional endpoint)
 *  2. Start a fresh conversation per chunk (avoids multi-turn context issues)
 *  3. Send message and poll for bot reply
 *
 * Prerequisites in Copilot Studio:
 *  - Agent authentication: "No authentication"
 *  - Settings → Security → Web channel security: ON (Require secured access)
 *  - Copy Secret 1 → set as COPILOT_STUDIO_API_KEY
 */
export class AIReviewEngine {
  private directLineSecret: string;
  private agentName: string;

  /** Resolved Direct Line base URL (set during first token exchange) */
  private directLineBase: string | null = null;

  constructor(config: AgentConfig['ai']) {
    this.directLineSecret =
      config.apiKey ||
      process.env.COPILOT_STUDIO_API_KEY ||
      '';
    this.agentName = config.agentName || 'Design Review Agent';

    if (!this.directLineSecret) {
      throw new Error(
        'A Web Channel Security secret is required.\n' +
        'Set COPILOT_STUDIO_API_KEY in your .env file.\n' +
        'Find it in Copilot Studio → Settings → Security → Web channel security → Secret 1.',
      );
    }
  }

  // ── Direct Line token & conversation management ─────────────

  /**
   * Exchange the Direct Line secret for a short-lived token.
   * Tries regional endpoints (europe, global, asia) until one works.
   */
  private async getToken(): Promise<{ token: string; base: string }> {
    if (this.directLineBase) {
      // Re-use the discovered region but always get a fresh token
      const res = await axios.post(
        `${this.directLineBase}/tokens/generate`,
        {},
        {
          headers: { Authorization: `Bearer ${this.directLineSecret}` },
          timeout: 10_000,
        },
      );
      return { token: res.data.token, base: this.directLineBase };
    }

    logger.info('Exchanging Direct Line secret for token (trying regional endpoints)…');

    for (const base of DIRECTLINE_REGIONS) {
      try {
        const res = await axios.post(
          `${base}/tokens/generate`,
          {},
          {
            headers: { Authorization: `Bearer ${this.directLineSecret}` },
            timeout: 10_000,
          },
        );

        if (res.data.token) {
          this.directLineBase = base;
          logger.info(`Direct Line token acquired via ${new URL(base).hostname} ✓`);
          return { token: res.data.token, base };
        }
      } catch (err: any) {
        const status = err?.response?.status;
        logger.debug?.(`${new URL(base).hostname}: ${status || err.code || err.message}`);
      }
    }

    throw new Error(
      'Direct Line token exchange failed on ALL regional endpoints.\n' +
      'Check:\n' +
      '  1. COPILOT_STUDIO_API_KEY is Secret 1 from Settings → Security → Web channel security\n' +
      '  2. Web channel security is ON (Require secured access)\n' +
      '  3. Agent authentication is set to "No authentication"',
    );
  }

  /**
   * Start a FRESH conversation — returns an isolated session with its own token,
   * conversationId, and watermark. Each chunk gets its own conversation so the
   * bot always sees a clean first-turn prompt.
   */
  private async startFreshConversation(): Promise<{
    token: string;
    conversationId: string;
    base: string;
  }> {
    const { token, base } = await this.getToken();

    const res = await axios.post(
      `${base}/conversations`,
      {},
      { headers: { Authorization: `Bearer ${token}` } },
    );

    const conversationId = res.data.conversationId;
    const convToken = res.data.token || token;

    if (!conversationId) {
      throw new Error('Direct Line conversation start returned no conversationId.');
    }
    logger.debug?.(`New conversation: ${conversationId}`);
    return { token: convToken, conversationId, base };
  }

  /**
   * Send a message in the given conversation and wait for the bot's reply.
   * Returns `{ text, isRateLimited }` so the caller can detect quota errors.
   */
  private async sendMessage(
    text: string,
    conv: { token: string; conversationId: string; base: string },
  ): Promise<{ text: string; isRateLimited: boolean }> {
    const baseUrl = `${conv.base}/conversations/${conv.conversationId}`;

    // Send the user message
    await axios.post(
      `${baseUrl}/activities`,
      {
        type: 'message',
        from: { id: 'design-review-agent' },
        text,
      },
      { headers: { Authorization: `Bearer ${conv.token}` } },
    );

    // Poll for the bot's reply (up to 120 seconds — agent may need time for big prompts)
    let watermark: string | undefined;
    const maxRetries = 60;
    for (let attempt = 0; attempt < maxRetries; attempt++) {
      await new Promise((r) => setTimeout(r, 2_000));

      const params = watermark ? `?watermark=${watermark}` : '';
      const pollRes = await axios.get(`${baseUrl}/activities${params}`, {
        headers: { Authorization: `Bearer ${conv.token}` },
      });

      watermark = pollRes.data.watermark;
      const activities: any[] = pollRes.data.activities || [];

      const botReplies = activities.filter(
        (a: any) => a.type === 'message' && a.from?.id !== 'design-review-agent',
      );

      if (botReplies.length > 0) {
        const reply = botReplies.map((r: any) => r.text || '').filter(Boolean).join('\n');
        const isRateLimited = this.isRateLimitResponse(reply);
        return { text: reply, isRateLimited };
      }
    }

    logger.warn('Timed out waiting for bot response (120s)');
    return { text: '', isRateLimited: false };
  }

  /**
   * Check if a bot response indicates a usage / rate limit.
   */
  private isRateLimitResponse(text: string): boolean {
    const lower = text.toLowerCase();
    return RATE_LIMIT_PATTERNS.some((p) => lower.includes(p));
  }

  // ── Public API ────────────────────────────────────────────

  /**
   * Run the AI-powered review across a set of files.
   *
   * Strategy:
   *  1. Filter to only design-reviewable files (.html, .component.ts, .scss, …)
   *  2. Prioritise & chunk them (larger chunks, fewer API calls)
   *  3. Send each chunk in a FRESH conversation (clean first-turn prompt)
   *  4. Detect rate limit responses and stop early to conserve quota
   *  5. Wait between chunks to be kind to the Copilot Studio rate limit
   */
  async review(files: RepoFile[], designSystem: DesignSystem): Promise<ReviewFinding[]> {
    logger.info(`Starting AI-powered review via Direct Line (${this.agentName})…`);

    const allFindings: ReviewFinding[] = [];

    // Step 1: Filter to reviewable files only
    const reviewable = this.filterReviewableFiles(files);
    logger.info(`Filtered ${files.length} total files → ${reviewable.length} reviewable files`);

    if (reviewable.length === 0) {
      logger.warn('No reviewable files found (HTML, component TS, SCSS, CSS). Skipping AI review.');
      return [];
    }

    // Step 2: Prioritise & chunk (larger chunks = fewer API calls)
    const prioritised = this.prioritiseFiles(reviewable);
    const chunks = this.chunkFiles(prioritised, 12_000);

    // Cap at 8 chunks to stay within reasonable Copilot Studio quota
    const maxChunks = 8;
    const reviewChunks = chunks.slice(0, maxChunks);
    logger.info(
      `Split ${prioritised.length} files into ${chunks.length} chunks — reviewing ${reviewChunks.length}` +
      (chunks.length > maxChunks ? ` (capped from ${chunks.length})` : ''),
    );

    // Verify connectivity with a token exchange before looping
    try {
      await this.getToken();
    } catch (err: any) {
      logger.error(`Direct Line authentication failed: ${err.message}`);
      return [];
    }

    // Build the DS context once (shared across all chunks)
    const dsContext = this.buildDesignSystemContext(designSystem);

    let consecutiveFailures = 0;

    for (let i = 0; i < reviewChunks.length; i++) {
      const chunkFiles = reviewChunks[i];
      logger.info(
        `AI reviewing chunk ${i + 1}/${reviewChunks.length} ` +
        `(${chunkFiles.length} files: ${chunkFiles.map((f) => f.path.split('/').pop()).join(', ')})…`,
      );

      const result = await this.reviewChunk(chunkFiles, dsContext);

      if (result.rateLimited) {
        logger.warn(
          `⚠ Agent rate-limited on chunk ${i + 1}. ` +
          `Stopping AI review to conserve quota. ` +
          `Got ${allFindings.length} AI findings so far.`,
        );
        break;
      }

      if (result.findings.length === 0) {
        consecutiveFailures++;
        if (consecutiveFailures >= 3) {
          logger.warn(
            `3 consecutive chunks returned no findings — stopping AI review. ` +
            `Got ${allFindings.length} AI findings so far.`,
          );
          break;
        }
      } else {
        consecutiveFailures = 0;
        allFindings.push(...result.findings);
      }

      // Pause between chunks to avoid rate-limiting (skip after last chunk)
      if (i < reviewChunks.length - 1) {
        const delaySec = 5;
        logger.debug?.(`Waiting ${delaySec}s before next chunk…`);
        await new Promise((r) => setTimeout(r, delaySec * 1_000));
      }
    }

    logger.info(`AI review complete: ${allFindings.length} findings from ${this.agentName}`);
    return allFindings;
  }

  // ── File filtering & prioritisation ───────────────────────

  /**
   * Filter to only files worth sending for AI design review.
   */
  private filterReviewableFiles(files: RepoFile[]): RepoFile[] {
    return files.filter((f) => {
      const p = f.path.toLowerCase();

      // Skip files matching exclusion patterns
      if (SKIP_PATTERNS.some((pat) => p.includes(pat))) return false;

      // Include files matching reviewable extensions
      if (REVIEWABLE_EXTENSIONS.some((ext) => p.endsWith(ext))) return true;

      // Also include .ts files that look like components (but not already caught)
      if (p.endsWith('.ts') && p.includes('component')) return true;

      return false;
    });
  }

  /**
   * Sort files so templates & component files come first (most valuable
   * to review), styles after.
   */
  private prioritiseFiles(files: RepoFile[]): RepoFile[] {
    const score = (f: RepoFile): number => {
      const p = f.path.toLowerCase();
      if (p.endsWith('.html')) return 0;                       // templates — highest value
      if (p.includes('.component.ts')) return 1;               // component TS
      if (p.endsWith('.scss') || p.endsWith('.css')) return 2;  // styles
      if (p.endsWith('.tsx') || p.endsWith('.jsx')) return 1;   // React components
      return 5;
    };
    return [...files].sort((a, b) => score(a) - score(b));
  }

  // ── Private ────────────────────────────────────────────────

  /**
   * Review a single chunk of files in a FRESH conversation.
   * Returns findings and whether the agent was rate-limited.
   */
  private async reviewChunk(
    files: RepoFile[],
    dsContext: string,
  ): Promise<{ findings: ReviewFinding[]; rateLimited: boolean }> {
    const prompt = this.buildPrompt(files, dsContext);
    logger.debug?.(`Prompt length: ${prompt.length} chars`);

    let conv: { token: string; conversationId: string; base: string };
    try {
      conv = await this.startFreshConversation();
    } catch (err: any) {
      logger.error(`Failed to start conversation for chunk: ${err.message}`);
      return { findings: [], rateLimited: false };
    }

    try {
      const reply = await this.sendMessage(prompt, conv);

      if (reply.isRateLimited) {
        logger.warn(`Agent response indicates rate limit: "${reply.text.slice(0, 100)}"`);
        return { findings: [], rateLimited: true };
      }

      if (!reply.text) {
        logger.warn('Empty response from agent');
        return { findings: [], rateLimited: false };
      }

      // Log a preview of the response for debugging
      const preview = reply.text.slice(0, 200).replace(/\n/g, ' ');
      logger.debug?.(`Agent response preview: ${preview}…`);

      const findings = this.parseAIResponse(reply.text);
      logger.info(`  → ${findings.length} findings from this chunk`);
      return { findings, rateLimited: false };
    } catch (err: any) {
      logger.error(`AI review chunk failed: ${err.message}`);
      return { findings: [], rateLimited: false };
    }
  }

  /**
   * Build a compact summary of the design system for the prompt.
   * Kept deliberately short to leave room for file content.
   */
  private buildDesignSystemContext(ds: DesignSystem): string {
    // Token type counts
    const tokenTypeCounts: Record<string, number> = {};
    for (const t of ds.tokens) {
      tokenTypeCounts[t.type] = (tokenTypeCounts[t.type] || 0) + 1;
    }
    const tokenOverview = Object.entries(tokenTypeCounts)
      .map(([type, count]) => `${type}: ${count}`)
      .join(', ');

    // Token sample: pick the most useful ones (color, spacing, typography)
    const importantTypes = ['color', 'spacing', 'typography', 'sizing', 'shadow'];
    const sampledTokens: string[] = [];
    for (const type of importantTypes) {
      const tokensOfType = ds.tokens.filter((t) => t.type === type);
      const sample = tokensOfType.slice(0, 5).map(
        (t) => `${t.cssVariable || t.name}: ${t.value}`,
      );
      sampledTokens.push(...sample);
    }
    const tokenSample = sampledTokens.slice(0, 20).join('; ');

    // Component names: just the tag names, max 50
    const componentNames = ds.components
      .filter((c) => c.tagName)
      .slice(0, 50)
      .map((c) => {
        const tag = `<${c.tagName}>`;
        return c.deprecated ? `${tag} [DEPRECATED]` : tag;
      });
    const componentList = componentNames.join(', ');
    const moreCount = Math.max(0, ds.components.length - 50);

    // Text styles: max 10
    const textStyleSample = ds.textStyles.slice(0, 10).map(
      (s) => `${s.cssClass || s.name}: ${s.fontSize}/${s.fontWeight}`,
    ).join('; ');

    let ctx = `DESIGN SYSTEM (${ds.name}):\n`;
    ctx += `Tokens (${ds.tokens.length} total — ${tokenOverview}):\n`;
    ctx += `  Sample: ${tokenSample || 'none'}\n`;
    ctx += `Components (${ds.components.length} total):\n`;
    ctx += `  ${componentList}${moreCount > 0 ? ` …and ${moreCount} more` : ''}\n`;
    if (ds.textStyles.length > 0) {
      ctx += `Text Styles (${ds.textStyles.length} total):\n`;
      ctx += `  Sample: ${textStyleSample}\n`;
    }
    return ctx;
  }

  /**
   * Build the review prompt. Includes design system context (tokens,
   * components) since the agent doesn't have direct DS repo access.
   * The agent already has Storybook, Supernova, and a11y knowledge.
   */
  private buildPrompt(files: RepoFile[], dsContext: string): string {
    let prompt =
      'Review the following code files for design system compliance, ' +
      'accessibility (WCAG 2.1 AA), and guideline adherence. ' +
      'Use your knowledge of the Storybook components, Supernova guidelines, and accessibility rules.\n\n' +
      'Here is the design system reference (tokens, components, and text styles) — use this to validate the code:\n\n' +
      dsContext + '\n' +
      'Return your findings as JSON in this exact format:\n' +
      '{"findings":[{"category":"accessibility"|"design-tokens"|"typography"|"iconography"|"surfaces"|"layout"|"colors",' +
      '"severity":"error"|"warning"|"info","file":"<path>","line":<n|null>,' +
      '"message":"<issue>","suggestion":"<fix>","rule":"<WCAG or guideline ID if applicable>"}]}\n\n' +
      'Be precise. Only report real issues. Prioritise actionable findings.\n\n';

    // Include file content — cap each file at 3,000 chars to keep prompt reasonable
    for (const file of files) {
      prompt += `--- ${file.path} ---\n`;
      prompt += file.content.slice(0, 3_000);
      prompt += '\n\n';
    }

    prompt += '---\nReturn JSON findings only.';
    return prompt;
  }

  private parseAIResponse(content: string): ReviewFinding[] {
    // Check for non-JSON / error responses first
    if (this.isRateLimitResponse(content)) {
      logger.warn(`Agent returned rate-limit message instead of findings`);
      return [];
    }

    try {
      // The agent may wrap JSON in markdown code fences — strip them
      let cleaned = content.trim();
      if (cleaned.startsWith('```')) {
        cleaned = cleaned.replace(/^```(?:json)?\s*\n?/, '').replace(/\n?```\s*$/, '');
      }

      // Sometimes the agent adds text before/after the JSON — try to extract it
      const jsonMatch = cleaned.match(/\{[\s\S]*"findings"[\s\S]*\}/);
      if (jsonMatch) {
        cleaned = jsonMatch[0];
      }

      const data = JSON.parse(cleaned);
      const raw = data.findings || data.issues || [];

      return raw.map((f: any) => ({
        id: uid(),
        category: this.normalizeCategory(f.category),
        severity: this.normalizeSeverity(f.severity),
        file: f.file || 'unknown',
        line: f.line || undefined,
        component: f.component || undefined,
        message: f.message || 'AI-detected issue',
        suggestion: f.suggestion || undefined,
        rule: f.rule || undefined,
        snippet: f.snippet || undefined,
      }));
    } catch (err) {
      logger.warn(`Failed to parse AI response as JSON — attempting line-by-line extraction`);
      logger.debug?.(`Raw response (first 500 chars): ${content.slice(0, 500)}`);
      return this.parseUnstructuredResponse(content);
    }
  }

  /**
   * Fallback parser: if the agent returns a natural-language response
   * instead of strict JSON, try to extract findings from it.
   */
  private parseUnstructuredResponse(content: string): ReviewFinding[] {
    const findings: ReviewFinding[] = [];
    const lines = content.split('\n');

    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;

      // Look for lines that mention files or issues
      const fileMatch = trimmed.match(/(?:in|file:?\s*)([^\s:]+\.\w{1,5})/i);
      if (fileMatch || trimmed.toLowerCase().includes('error') ||
          trimmed.toLowerCase().includes('warning') ||
          trimmed.toLowerCase().includes('issue')) {
        findings.push({
          id: uid(),
          category: 'surfaces',
          severity: trimmed.toLowerCase().includes('error') ? 'error' :
                   trimmed.toLowerCase().includes('warning') ? 'warning' : 'info',
          file: fileMatch?.[1] || 'unknown',
          message: trimmed.replace(/^[-*•]\s*/, ''),
        });
      }
    }

    if (findings.length > 0) {
      logger.info(`Extracted ${findings.length} findings from unstructured response`);
    }
    return findings;
  }

  private normalizeCategory(cat: string): FindingCategory {
    const valid: FindingCategory[] = [
      'accessibility', 'design-tokens', 'typography', 'iconography',
      'surfaces', 'layout', 'colors',
    ];
    if (valid.includes(cat as FindingCategory)) return cat as FindingCategory;

    const mapping: Record<string, FindingCategory> = {
      'component-usage': 'surfaces',
      'design-token': 'design-tokens',
      'text-style': 'typography',
      'spacing': 'layout',
      'color': 'colors',
      'supernova-guideline': 'surfaces',
      'general': 'surfaces',
    };
    return mapping[cat] || 'surfaces';
  }

  private normalizeSeverity(sev: string): Severity {
    if (['error', 'warning', 'info'].includes(sev)) return sev as Severity;
    return 'warning';
  }

  private chunkFiles(files: RepoFile[], maxChars: number): RepoFile[][] {
    const chunks: RepoFile[][] = [];
    let current: RepoFile[] = [];
    let currentSize = 0;

    for (const file of files) {
      const fileSize = Math.min(file.content.length, 3_000); // match the per-file cap in buildPrompt
      if (currentSize + fileSize > maxChars && current.length > 0) {
        chunks.push(current);
        current = [];
        currentSize = 0;
      }
      current.push(file);
      currentSize += fileSize;
    }

    if (current.length > 0) chunks.push(current);
    return chunks;
  }
}
