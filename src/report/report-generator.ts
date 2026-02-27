import * as fs from 'fs';
import Handlebars from 'handlebars';
import {
  ReviewReport,
  ReviewFinding,
  ReviewSummary,
  FindingCategory,
} from '../types';
import { logger } from '../utils/logger';

/**
 * Generates human-readable reports from the review findings.
 * Supports JSON, Markdown, and HTML output.
 */
export class ReportGenerator {
  /**
   * Build the ReviewReport from raw findings.
   */
  buildReport(
    findings: ReviewFinding[],
    meta: Partial<ReviewReport>,
  ): ReviewReport {
    const summary = this.calculateSummary(findings);

    return {
      repoUrl: meta.repoUrl || '',
      branch: meta.branch || 'main',
      timestamp: new Date().toISOString(),
      summary,
      findings: this.deduplicateFindings(findings),
      metadata: {
        designSystemRepo: meta.metadata?.designSystemRepo,
        storybookUrl: meta.metadata?.storybookUrl,
        supernovaSource: meta.metadata?.supernovaSource,
        wcagLevel: meta.metadata?.wcagLevel || 'AA',
        analyzedFiles: meta.metadata?.analyzedFiles || 0,
        duration: meta.metadata?.duration || 0,
      },
    };
  }

  /**
   * Output the report to the requested format.
   */
  async generate(
    report: ReviewReport,
    format: 'json' | 'markdown' | 'html' = 'markdown',
    outputPath?: string,
  ): Promise<string> {
    let content: string;

    switch (format) {
      case 'json':
        content = JSON.stringify(report, null, 2);
        break;
      case 'html':
        content = this.renderHtml(report);
        break;
      case 'markdown':
      default:
        content = this.renderMarkdown(report);
        break;
    }

    if (outputPath) {
      fs.writeFileSync(outputPath, content, 'utf-8');
      logger.info(`Report saved to ${outputPath}`);
    }

    return content;
  }

  // ── Summary ────────────────────────────────────────────────

  private calculateSummary(findings: ReviewFinding[]): ReviewSummary {
    const errors = findings.filter((f) => f.severity === 'error').length;
    const warnings = findings.filter((f) => f.severity === 'warning').length;
    const infos = findings.filter((f) => f.severity === 'info').length;

    const byCategory = {} as Record<FindingCategory, number>;
    for (const f of findings) {
      byCategory[f.category] = (byCategory[f.category] || 0) + 1;
    }

    // Score: start at 100, subtract penalties
    const penalty = errors * 5 + warnings * 2 + infos * 0.5;
    const score = Math.max(0, Math.round(100 - penalty));

    return {
      totalFindings: findings.length,
      errors,
      warnings,
      infos,
      byCategory,
      score,
    };
  }

  private deduplicateFindings(findings: ReviewFinding[]): ReviewFinding[] {
    const seen = new Set<string>();
    return findings.filter((f) => {
      const key = `${f.file}:${f.line}:${f.message}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  // ── Markdown renderer ──────────────────────────────────────

  private renderMarkdown(report: ReviewReport): string {
    const { summary, findings, metadata } = report;
    const lines: string[] = [];

    lines.push(`# Design Review Report`);
    lines.push('');
    lines.push(`**Repository:** ${report.repoUrl}`);
    lines.push(`**Branch:** ${report.branch}`);
    lines.push(`**Date:** ${report.timestamp}`);
    lines.push(`**Files analyzed:** ${metadata.analyzedFiles}`);
    lines.push(`**Duration:** ${(metadata.duration / 1000).toFixed(1)}s`);
    lines.push('');

    // Score badge
    const scoreEmoji = summary.score >= 80 ? '🟢' : summary.score >= 50 ? '🟡' : '🔴';
    lines.push(`## Alignment Score: ${scoreEmoji} ${summary.score}/100`);
    lines.push('');

    // Summary table
    lines.push('| Metric | Count |');
    lines.push('|--------|-------|');
    lines.push(`| **Errors** | ${summary.errors} |`);
    lines.push(`| **Warnings** | ${summary.warnings} |`);
    lines.push(`| **Info** | ${summary.infos} |`);
    lines.push(`| **Total** | ${summary.totalFindings} |`);
    lines.push('');

    // By category
    lines.push('### Findings by Category');
    lines.push('');
    lines.push('| Category | Count |');
    lines.push('|----------|-------|');
    for (const [cat, count] of Object.entries(summary.byCategory).sort((a, b) => b[1] - a[1])) {
      lines.push(`| ${cat} | ${count} |`);
    }
    lines.push('');

    // Group findings by severity
    const grouped: Record<string, ReviewFinding[]> = {
      error: findings.filter((f) => f.severity === 'error'),
      warning: findings.filter((f) => f.severity === 'warning'),
      info: findings.filter((f) => f.severity === 'info'),
    };

    for (const [sev, items] of Object.entries(grouped)) {
      if (items.length === 0) continue;
      const icon = sev === 'error' ? '🔴' : sev === 'warning' ? '🟡' : 'ℹ️';
      lines.push(`## ${icon} ${sev.charAt(0).toUpperCase() + sev.slice(1)}s (${items.length})`);
      lines.push('');

      for (const f of items) {
        const location = f.line ? `${f.file}:${f.line}` : f.file;
        lines.push(`### ${f.category}${f.rule ? ` — ${f.rule}` : ''}`);
        lines.push(`**File:** \`${location}\``);
        if (f.component) lines.push(`**Component:** \`${f.component}\``);
        lines.push(`**Issue:** ${f.message}`);
        if (f.suggestion) lines.push(`**Suggestion:** ${f.suggestion}`);
        if (f.snippet) {
          lines.push('```');
          lines.push(f.snippet);
          lines.push('```');
        }
        lines.push('');
      }
    }

    return lines.join('\n');
  }

  // ── HTML renderer ──────────────────────────────────────────

  private renderHtml(report: ReviewReport): string {
    const template = Handlebars.compile(HTML_TEMPLATE);
    return template({
      ...report,
      scoreClass:
        report.summary.score >= 80
          ? 'good'
          : report.summary.score >= 50
            ? 'moderate'
            : 'poor',
      categoryEntries: Object.entries(report.summary.byCategory).sort(
        (a, b) => (b[1] as number) - (a[1] as number),
      ),
      errors: report.findings.filter((f) => f.severity === 'error'),
      warnings: report.findings.filter((f) => f.severity === 'warning'),
      infos: report.findings.filter((f) => f.severity === 'info'),
      durationSec: (report.metadata.duration / 1000).toFixed(1),
    });
  }
}

// ── HTML template ──────────────────────────────────────────

const HTML_TEMPLATE = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Design Review Report</title>
  <style>
    :root { --bg: #0d1117; --fg: #c9d1d9; --card: #161b22; --border: #30363d; --green: #3fb950; --yellow: #d29922; --red: #f85149; --blue: #58a6ff; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; background: var(--bg); color: var(--fg); padding: 2rem; line-height: 1.6; }
    h1 { color: var(--blue); margin-bottom: .5rem; }
    .meta { color: #8b949e; margin-bottom: 2rem; }
    .score { font-size: 3rem; font-weight: bold; margin: 1rem 0; }
    .score.good { color: var(--green); }
    .score.moderate { color: var(--yellow); }
    .score.poor { color: var(--red); }
    .summary-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 1rem; margin: 1.5rem 0; }
    .stat-card { background: var(--card); border: 1px solid var(--border); border-radius: 8px; padding: 1rem; text-align: center; }
    .stat-card .value { font-size: 2rem; font-weight: bold; }
    .stat-card .label { font-size: .85rem; color: #8b949e; }
    .finding { background: var(--card); border: 1px solid var(--border); border-radius: 8px; padding: 1rem; margin-bottom: .75rem; }
    .finding .header { display: flex; gap: .5rem; align-items: center; margin-bottom: .5rem; }
    .badge { padding: 2px 8px; border-radius: 12px; font-size: .75rem; font-weight: 600; }
    .badge.error { background: var(--red); color: #fff; }
    .badge.warning { background: var(--yellow); color: #000; }
    .badge.info { background: var(--blue); color: #fff; }
    .finding .file { color: var(--blue); font-family: monospace; font-size: .85rem; }
    .finding .message { margin: .5rem 0; }
    .finding .suggestion { color: var(--green); font-style: italic; }
    pre { background: #0d1117; border: 1px solid var(--border); border-radius: 4px; padding: .75rem; overflow-x: auto; font-size: .85rem; margin-top: .5rem; }
    section { margin-bottom: 2rem; }
    table { width: 100%; border-collapse: collapse; margin: 1rem 0; }
    th, td { text-align: left; padding: .5rem; border-bottom: 1px solid var(--border); }
    th { color: var(--blue); }
  </style>
</head>
<body>
  <h1>Design Review Report</h1>
  <div class="meta">
    <p><strong>Repository:</strong> {{repoUrl}} &nbsp;|&nbsp; <strong>Branch:</strong> {{branch}}</p>
    <p><strong>Date:</strong> {{timestamp}} &nbsp;|&nbsp; <strong>Files:</strong> {{metadata.analyzedFiles}} &nbsp;|&nbsp; <strong>Duration:</strong> {{durationSec}}s</p>
  </div>

  <div class="score {{scoreClass}}">{{summary.score}} / 100</div>

  <div class="summary-grid">
    <div class="stat-card"><div class="value" style="color:var(--red)">{{summary.errors}}</div><div class="label">Errors</div></div>
    <div class="stat-card"><div class="value" style="color:var(--yellow)">{{summary.warnings}}</div><div class="label">Warnings</div></div>
    <div class="stat-card"><div class="value" style="color:var(--blue)">{{summary.infos}}</div><div class="label">Info</div></div>
    <div class="stat-card"><div class="value">{{summary.totalFindings}}</div><div class="label">Total</div></div>
  </div>

  <section>
    <h2>Findings by Category</h2>
    <table>
      <tr><th>Category</th><th>Count</th></tr>
      {{#each categoryEntries}}
      <tr><td>{{this.[0]}}</td><td>{{this.[1]}}</td></tr>
      {{/each}}
    </table>
  </section>

  {{#if errors.length}}
  <section>
    <h2>🔴 Errors ({{errors.length}})</h2>
    {{#each errors}}
    <div class="finding">
      <div class="header"><span class="badge error">ERROR</span><span class="file">{{file}}{{#if line}}:{{line}}{{/if}}</span></div>
      <div class="message">{{message}}</div>
      {{#if suggestion}}<div class="suggestion">💡 {{suggestion}}</div>{{/if}}
      {{#if snippet}}<pre>{{snippet}}</pre>{{/if}}
    </div>
    {{/each}}
  </section>
  {{/if}}

  {{#if warnings.length}}
  <section>
    <h2>🟡 Warnings ({{warnings.length}})</h2>
    {{#each warnings}}
    <div class="finding">
      <div class="header"><span class="badge warning">WARNING</span><span class="file">{{file}}{{#if line}}:{{line}}{{/if}}</span></div>
      <div class="message">{{message}}</div>
      {{#if suggestion}}<div class="suggestion">💡 {{suggestion}}</div>{{/if}}
      {{#if snippet}}<pre>{{snippet}}</pre>{{/if}}
    </div>
    {{/each}}
  </section>
  {{/if}}

  {{#if infos.length}}
  <section>
    <h2>ℹ️ Info ({{infos.length}})</h2>
    {{#each infos}}
    <div class="finding">
      <div class="header"><span class="badge info">INFO</span><span class="file">{{file}}{{#if line}}:{{line}}{{/if}}</span></div>
      <div class="message">{{message}}</div>
      {{#if suggestion}}<div class="suggestion">💡 {{suggestion}}</div>{{/if}}
    </div>
    {{/each}}
  </section>
  {{/if}}

</body>
</html>`;
