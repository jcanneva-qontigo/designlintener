import OpenAI from 'openai';
import {
  AgentConfig,
  DesignSystem,
  SupernovaGuidelinesSet,
  RepoFile,
  ReviewFinding,
  FindingCategory,
  Severity,
} from '../types';
import { logger } from '../utils/logger';
import { v4Fallback as uid } from '../utils/uid';

/**
 * The AI Review Engine sends curated context (design system data,
 * guideline summaries, and target code) to an LLM and asks it to
 * perform a deep review for design-system alignment, guideline
 * adherence, and accessibility compliance.
 *
 * This complements the deterministic validators with semantic,
 * context-aware analysis that only an LLM can do (e.g. "this
 * component looks like a card but doesn't use the Card component").
 */
export class AIReviewEngine {
  private client: OpenAI;
  private model: string;

  constructor(config: AgentConfig['ai']) {
    // GitHub Models endpoint — uses a GitHub PAT as the API key
    const token = config.apiKey || process.env.GITHUB_TOKEN;
    if (!token) {
      throw new Error(
        'A GitHub token is required for the AI review. ' +
        'Set GITHUB_TOKEN in your .env or pass ai.apiKey in config.',
      );
    }
    this.client = new OpenAI({
      apiKey: token,
      baseURL: 'https://models.inference.ai.azure.com',
    });
    this.model = config.model || process.env.OPENAI_MODEL || 'gpt-4o';
  }

  /**
   * Run the AI-powered review across a set of files.
   *
   * Because the GitHub Models free tier enforces an 8 000 input-token limit
   * per request, we:
   *  1. Prioritise component / template files over plain TS services.
   *  2. Cap the total number of chunks so the review finishes in ≤ 10 min.
   *  3. Budget ~4 000 chars of code per chunk.
   */
  async review(
    files: RepoFile[],
    designSystem: DesignSystem,
    guidelines: SupernovaGuidelinesSet | null,
  ): Promise<ReviewFinding[]> {
    logger.info('Starting AI-powered review…');

    const allFindings: ReviewFinding[] = [];

    // Prioritise files most likely to have design-system / a11y issues
    const prioritised = this.prioritiseFiles(files);

    // Chunk small enough so system prompt + code < 8 000 tokens
    const chunks = this.chunkFiles(prioritised, 4_000);

    // Cap at 50 chunks (~4 min at ~5s each) to keep runtime reasonable
    const maxChunks = 50;
    const reviewChunks = chunks.slice(0, maxChunks);
    logger.info(
      `Split ${prioritised.length} files into ${chunks.length} chunks — reviewing ${reviewChunks.length}` +
      (chunks.length > maxChunks ? ` (capped from ${chunks.length})` : ''),
    );

    for (let i = 0; i < reviewChunks.length; i++) {
      logger.info(`AI reviewing chunk ${i + 1}/${reviewChunks.length} (${reviewChunks[i].length} files)…`);
      const findings = await this.reviewChunk(reviewChunks[i], designSystem, guidelines);
      allFindings.push(...findings);

      // Small delay between requests to be gentle on rate limits
      if (i < reviewChunks.length - 1) {
        await new Promise((r) => setTimeout(r, 500));
      }
    }

    logger.info(`AI review complete: ${allFindings.length} findings`);
    return allFindings;
  }

  /**
   * Sort files so templates & component files come first (most valuable
   * to review), services / models last.
   */
  private prioritiseFiles(files: RepoFile[]): RepoFile[] {
    const score = (f: RepoFile): number => {
      const p = f.path.toLowerCase();
      if (p.endsWith('.html')) return 0;                      // templates — highest value
      if (p.includes('.component.')) return 1;                // component TS
      if (p.endsWith('.scss') || p.endsWith('.css')) return 2; // styles
      if (p.includes('directive')) return 3;
      if (p.includes('pipe')) return 4;
      if (p.includes('.module.')) return 8;                   // module files — low value
      if (p.includes('.service.')) return 6;
      if (p.includes('.model') || p.includes('.interface')) return 7;
      return 5;
    };
    return [...files].sort((a, b) => score(a) - score(b));
  }

  // ── Private ────────────────────────────────────────────────

  private async reviewChunk(
    files: RepoFile[],
    designSystem: DesignSystem,
    guidelines: SupernovaGuidelinesSet | null,
  ): Promise<ReviewFinding[]> {
    const systemPrompt = this.buildSystemPrompt(designSystem, guidelines);
    const userPrompt = this.buildUserPrompt(files);

    try {
      const response = await this.client.chat.completions.create({
        model: this.model,
        temperature: 0.1,
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
      });

      const content = response.choices[0]?.message?.content;
      if (!content) return [];

      return this.parseAIResponse(content);
    } catch (err) {
      logger.error(`AI review failed: ${err}`);
      return [];
    }
  }

  private buildSystemPrompt(
    designSystem: DesignSystem,
    guidelines: SupernovaGuidelinesSet | null,
  ): string {
    // Keep system prompt compact to fit within the 8k token limit.
    // Only send names / summaries, not full details.

    // Token type counts
    const tokenTypeCounts: Record<string, number> = {};
    for (const t of designSystem.tokens) {
      tokenTypeCounts[t.type] = (tokenTypeCounts[t.type] || 0) + 1;
    }
    const tokenOverview = Object.entries(tokenTypeCounts)
      .map(([type, count]) => `${type}: ${count}`)
      .join(', ');

    // A small sample of tokens (max 20)
    const tokenSample = designSystem.tokens.slice(0, 20).map(
      (t) => `${t.cssVariable || t.name}: ${t.value}`,
    ).join('; ');

    // Component names only (compact list)
    const componentNames = designSystem.components.map((c) => {
      const tag = c.tagName ? `<${c.tagName}>` : c.name;
      return c.deprecated ? `${tag} [DEPRECATED]` : tag;
    });
    const componentList = componentNames.slice(0, 80).join(', ');
    const moreCount = Math.max(0, componentNames.length - 80);

    // Guideline titles only
    const guidelineTitles = guidelines?.guidelines.slice(0, 15).map(
      (g) => `${g.id}: ${g.title}`,
    ).join('; ') || 'None loaded';

    return `You are a design-system reviewer and accessibility auditor. Review code for:
1. Design System compliance (components, tokens, text styles)
2. Supernova guidelines
3. WCAG 2.1 AA accessibility

DESIGN SYSTEM TOKENS (${designSystem.tokens.length} total — ${tokenOverview}):
Sample: ${tokenSample || 'none'}

COMPONENTS (${designSystem.components.length} total):
${componentList}${moreCount > 0 ? ` …and ${moreCount} more` : ''}

GUIDELINES: ${guidelineTitles}

Return JSON: {"findings":[{"category":"component-usage"|"design-token"|"text-style"|"spacing"|"color"|"accessibility"|"general","severity":"error"|"warning"|"info","file":"<path>","line":<n|null>,"message":"<issue>","suggestion":"<fix>","rule":"<WCAG or guideline ID if applicable>"}]}
Be precise. Only report real issues. Prioritise actionable findings.`;
  }

  private buildUserPrompt(files: RepoFile[]): string {
    let prompt = 'Review these files:\n\n';

    for (const file of files) {
      prompt += `--- ${file.path} ---\n`;
      prompt += file.content.slice(0, 3_000); // Truncate to fit token budget
      prompt += '\n\n';
    }

    prompt += '---\nReturn JSON findings.';
    return prompt;
  }

  private parseAIResponse(content: string): ReviewFinding[] {
    try {
      const data = JSON.parse(content);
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
      logger.warn(`Failed to parse AI response: ${err}`);
      return [];
    }
  }

  private normalizeCategory(cat: string): FindingCategory {
    const valid: FindingCategory[] = [
      'component-usage', 'design-token', 'text-style', 'spacing',
      'color', 'typography', 'iconography', 'layout',
      'supernova-guideline', 'accessibility', 'general',
    ];
    return valid.includes(cat as FindingCategory) ? (cat as FindingCategory) : 'general';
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
      const fileSize = file.content.length;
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
