import * as fs from 'fs';
import * as path from 'path';
import { createServer, Server } from 'http';

type SupportedFormat = 'json' | 'markdown' | 'html';

export interface ViewerPayload {
  format: SupportedFormat;
  content: string;
  fileName: string;
  filePath: string;
}

export interface ViewerHandle {
  url: string;
  close: () => Promise<void>;
}

export async function startReportViewer(reportFile: string, port = 4173): Promise<ViewerHandle> {
  const resolvedPath = path.resolve(reportFile);
  return startReportViewerWithPayloadProvider(() => readReportPayload(resolvedPath), port, () => {
    return `Could not read report at ${resolvedPath}`;
  });
}

export async function startReportViewerFromPayload(payload: ViewerPayload, port = 4173): Promise<ViewerHandle> {
  return startReportViewerWithPayloadProvider(() => payload, port, () => 'Could not read in-memory report payload');
}

export async function startReportViewerWithImportAction(
  importRepository: () => Promise<ViewerPayload>,
  port = 4173,
): Promise<ViewerHandle> {
  let latestPayload: ViewerPayload | null = null;

  return startReportViewerWithPayloadProvider(
    () => {
      if (!latestPayload) {
        throw new Error('Report has not been generated yet');
      }
      return latestPayload;
    },
    port,
    () => 'Report has not been generated yet',
    importRepository,
    (payload) => {
      latestPayload = payload;
    },
  );
}

async function startReportViewerWithPayloadProvider(
  getPayload: () => ViewerPayload,
  port: number,
  getErrorPrefix: () => string,
  importRepository?: () => Promise<ViewerPayload>,
  setPayload?: (payload: ViewerPayload) => void,
): Promise<ViewerHandle> {
  const scFrameworkDist = path.resolve(process.cwd(), 'node_modules', '@sc-framework', 'components', 'dist', 'esm');
  const scopedRegistryPolyfill = path.resolve(
    process.cwd(),
    'node_modules',
    '@webcomponents',
    'scoped-custom-element-registry',
    'scoped-custom-element-registry.min.js',
  );
  const server = createServer((req, res) => {
    const requestUrl = req.url || '/';

    if (requestUrl.startsWith('/vendor/sc/')) {
      const relativePath = decodeURIComponent(requestUrl.slice('/vendor/sc/'.length)).replace(/^\/+/, '');
      const candidatePath = path.resolve(scFrameworkDist, relativePath);

      if (!candidatePath.startsWith(scFrameworkDist) || !fs.existsSync(candidatePath) || !fs.statSync(candidatePath).isFile()) {
        res.statusCode = 404;
        res.setHeader('Content-Type', 'text/plain; charset=utf-8');
        res.end('Not found');
        return;
      }

      res.statusCode = 200;
      res.setHeader('Content-Type', getContentType(candidatePath));
      res.end(fs.readFileSync(candidatePath));
      return;
    }

    if (requestUrl === '/vendor/scoped-custom-element-registry.min.js') {
      if (!fs.existsSync(scopedRegistryPolyfill)) {
        res.statusCode = 404;
        res.setHeader('Content-Type', 'text/plain; charset=utf-8');
        res.end('Not found');
        return;
      }

      res.statusCode = 200;
      res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
      res.end(fs.readFileSync(scopedRegistryPolyfill));
      return;
    }

    if (requestUrl === '/api/report') {
      try {
        const payload = getPayload();
        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.end(JSON.stringify(payload));
      } catch (error: any) {
        res.statusCode = 404;
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.end(
          JSON.stringify({
            error: getErrorPrefix(),
            detail: error?.message || 'Unknown error',
            canImportRepository: Boolean(importRepository),
          }),
        );
      }
      return;
    }

    if (requestUrl === '/api/import-repository' && req.method === 'POST') {
      if (!importRepository) {
        res.statusCode = 404;
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.end(JSON.stringify({ error: 'Import repository is not available in this mode.' }));
        return;
      }

      importRepository()
        .then((payload) => {
          if (setPayload) {
            setPayload(payload);
          }
          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(JSON.stringify({ ok: true }));
        })
        .catch((error: any) => {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(
            JSON.stringify({
              error: 'Could not import repository.',
              detail: error?.message || 'Unknown error',
            }),
          );
        });
      return;
    }

    if (requestUrl === '/' || requestUrl.startsWith('/?')) {
      res.statusCode = 200;
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.end(VIEWER_HTML);
      return;
    }

    res.statusCode = 404;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.end('Not found');
  });

  await new Promise<void>((resolve, reject) => {
    server.once('error', reject);
    server.listen(port, '127.0.0.1', () => {
      server.off('error', reject);
      resolve();
    });
  });

  return {
    url: `http://127.0.0.1:${port}`,
    close: () => closeServer(server),
  };
}

function readReportPayload(filePath: string): ViewerPayload {
  if (!fs.existsSync(filePath)) {
    throw new Error('File does not exist');
  }

  const fileName = path.basename(filePath);
  const content = fs.readFileSync(filePath, 'utf-8');
  const ext = path.extname(fileName).toLowerCase();

  let format: SupportedFormat = 'markdown';
  if (ext === '.json') format = 'json';
  if (ext === '.html' || ext === '.htm') format = 'html';

  return {
    format,
    content,
    fileName,
    filePath,
  };
}

function closeServer(server: Server): Promise<void> {
  return new Promise((resolve, reject) => {
    server.close((error) => {
      if (error) reject(error);
      else resolve();
    });
  });
}

function getContentType(filePath: string): string {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === '.js' || ext === '.mjs') return 'application/javascript; charset=utf-8';
  if (ext === '.css') return 'text/css; charset=utf-8';
  if (ext === '.json') return 'application/json; charset=utf-8';
  if (ext === '.map') return 'application/json; charset=utf-8';
  if (ext === '.svg') return 'image/svg+xml';
  if (ext === '.woff') return 'font/woff';
  if (ext === '.woff2') return 'font/woff2';
  return 'application/octet-stream';
}

const VIEWER_HTML = String.raw`<!doctype html>
<html lang="en" class="simcorponedark standard">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>One Audit</title>
  <link rel="stylesheet" href="/vendor/sc/styles/index.css" />
  <link
    rel="stylesheet"
    href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
  />
  <style>

    .shell {
      max-width: 1240px;
      margin: 0 auto;
      padding: 48px 74px;
    }

    .main-content { 
      display: grid;
      gap: 32px;
    }

    .topbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 32px;
    }

    .title-wrap h1 {
      margin: 0;
      font-size: 26px;
      line-height: 1.2;
      font-weight: 700;
      letter-spacing: -0.01em;
      color: hsla(182, 59%, 40%, 1);
    }

    .title-wrap p {
      margin-top: 12px;
      font-size: 14px;
    }

    .content-area {
      padding: 20px;
    }

    .grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(120px, 1fr));
      gap: 12px;
      margin-bottom: 18px;
    }

    .card {
      border: 1px solid #e4e8f1;
      border-radius: 14px;
      background: #f8fafc;
      padding: 12px 14px;
    }

    .card .label {
      font-size: 12px;
      margin-bottom: 6px;
    }

    .card .value {
      font-size: 24px;
      font-weight: 700;
      line-height: 1.1;
      letter-spacing: -0.02em;
    }

    .panel {
      border-radius: var(--radius-default);
      overflow: hidden;
      background: var(--surface-raised);
    }

    .panel-head {
      padding: 12px 14px;
      background: #f8fafc;
      font-size: 13px;
      font-weight: 600;
    }

    .finding {
      padding: 14px;
      border-bottom: 1px solid #e4e8f1;
    }

    .finding:last-child { border-bottom: 0; }

    .finding-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 8px;
    }

    .finding-title {
      font-weight: 600;
      font-size: 14px;
      color: #fafafa;
    }

    .finding-location {
      font-size: 12px;
      margin-bottom: 6px;
    }

    .finding-message {
      color: #1f2937;
      font-size: 14px;
      line-height: 1.45;
    }

    .finding-suggestion {
      margin-top: 8px;
      color: #334155;
      font-size: 13px;
      background: #f8fafc;
      border: 1px dashed #d8dee9;
      border-radius: 10px;
      padding: 10px;
    }

    .finding-note {
      margin-top: 8px;
      color: #334155;
      font-size: 13px;
      background: #f8fafc;
      border: 1px dashed #d8dee9;
      border-radius: 10px;
      padding: 10px;
      line-height: 1.45;
      word-break: break-word;
    }

    .accordion {
      gap: 16px;
      display: grid;
    }

    .accordion-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      font-weight: 600;
      font-size: 14px;
      width: 100vw;
    }

    .acc-counts {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
      justify-content: flex-end;
    }

    .acc-summary-right {
      display: flex;
      align-items: center;
      gap: 8px;
      text-decoration-line: none !important;
    }

    .severity-filter {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }

    .category-filter {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      margin-top: 12px;
    }

    .severity-filter-btn {
      border-radius: 999px;
      display: inline-flex;
    }

    .accordion-body {
      padding: 0;
    }

    .empty-state {
      padding: 14px;
      font-size: 13px;
    }

    .summary-panel {
      padding: 16px;
    }

    .summary-title {
      margin: 0;
      font-size: 18px;
      font-weight: 700;
      color: #fafafa;
    }

    .summary-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 6px;
    }

    .summary-subtitle {
      margin: 6px 0 14px;
      font-size: 13px;
      line-height: 1.45;
    }

    .summary-metrics {
      display: grid;
      grid-template-columns: repeat(3, minmax(120px, 1fr));
      gap: 16px;
    }

    .summary-metric {
      border: 1px solid;
      border-radius: 6px;
      padding: 16px;
    }

    .summary-metric.info {
      border-color: #7a95eb33;
      background: #7a95eb1a;
    }

    .summary-metric.warning {
      border-color: #ECCB0933;
      background: #ECCB091A;
    }

    .summary-metric.error {
      border-color: #fb6a6a33;
      background: #fb6a6a1a;
    }

    .summary-metric-label {
      margin: 0 0 8px;
      font-size: 15px;
      font-weight: 600;
      color: #111;
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }

    .summary-metric-value {
      margin: 0;
      font-size: 24px;
      line-height: 36px;
      font-weight: 600;
    }

    .summary-metric.info .summary-metric-value {
      color: var(--color-info-30);
    }

    .summary-metric.warning .summary-metric-value {
      color: var(--color-warning-30);
    }
    
    .summary-metric.error .summary-metric-value {
      color: var(--color-negative-30);
    }

    .import-wrap {
      display: grid;
      place-items: center;
      min-height: 320px;
      justify-content: center;
    }

    .import-card {
      border-radius: 8px;
      border: 1px solid #6A6A6A;
      background: #FFF;
      padding: 24px;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 24px;
      align-self: stretch;
      grid-row: 1 / span 1;
      grid-column: 2 / span 1;
      justify-self: stretch;
      max-width: 400px;
    }

    .import-title {
      margin: 0;
      font-size: 16px;
      color: #111;
      font-weight: 600;
    }

    .import-subtitle {
      margin: 0;
      font-size: 15px;
      color: #6A6A6A;
      font-weight: 500;
    }

    .import-info {
      color: #111;
      font-size: 15px;
      font-weight: 500;
      margin-top: 12px;
      margin-bottom: 16px;
    }

    .import-actions {
      display: flex;
      flex-direction: column;
    }

    .import-status {
      margin: 0;
      font-size: 13px;
      color: #334155;
    }

    iframe {
      width: 100%;
      min-height: 76vh;
      border: 1px solid #e4e8f1;
      border-radius: 14px;
      background: #fff;
    }

    .error-box {
      border: 1px solid #fecaca;
      background: #fef2f2;
      color: #991b1b;
      border-radius: 12px;
      padding: 12px;
    }

    @media (max-width: 980px) {
      .grid { grid-template-columns: repeat(2, minmax(120px, 1fr)); }
      .topbar { flex-direction: column; align-items: flex-start; }
    }

    @media (max-width: 640px) {
      .grid { grid-template-columns: 1fr; }
      .summary-metrics { grid-template-columns: 1fr; }
      .summary-head { align-items: flex-start; flex-direction: column; }
    }

    @media print {
      
      .main-content { 
        gap: 16px;
      }

      .shell {
        max-width: none;
        padding: 0;
      }

      .export-button {
        display: none;
      }

      .severity-filter {
        display: none;
      }
      
      .category-filter { 
        display: none;
      }
      
      @page {
        @top-left-corner { content: " "; }
        @bottom-right-corner { content: counter(page); }
      }
    }
  </style>
</head>
<body>
  <div class="shell">
    <div class="topbar">
      <div class="title-wrap">
        <h1>Code Comparison Results</h1>
        <p>AI analysis comparing your coded implementation against the Figma design specification. Results are organized by design system categories to help identify inconsistencies and improvements.</p>
      </div>
    </div>

    <main role="main">
      <div id="content" class="main-content"></div>
    </main>
  </div>

  <script src="/vendor/scoped-custom-element-registry.min.js"></script>
  <script type="module">
    import { Accordion } from '/vendor/sc/components/content/accordion/index.js';
    import { Button } from '/vendor/sc/components/buttons/button/index.js';
    import { Pill } from '/vendor/sc/components/content/pill/index.js';
    import { Icon } from '/vendor/sc/components/content/icon/index.js';
    import { TextInput } from '/vendor/sc/components/forms/basic/text-input/index.js';

    function registerScComponent(componentClass) {
      const tags = Array.isArray(componentClass.tag) ? componentClass.tag : [componentClass.tag];
      tags.filter(Boolean).forEach((tag) => {
        if (!customElements.get(tag)) {
          customElements.define(tag, componentClass);
        }
      });
    }

    [Accordion, Button, Pill, Icon, TextInput].forEach(registerScComponent);
  </script>

  <script>
    const contentEl = document.getElementById('content');
    const titleWrapEl = document.querySelector('.title-wrap');
    const importState = {
      repositoryUrl: '',
    };

    function escapeHtml(value) {
      return String(value || '')
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;');
    }

    function renderJson(content) {
      let report;
      try {
        report = JSON.parse(content);
      } catch {
        contentEl.innerHTML = '<div class="error-box">Invalid JSON report format.</div>';
        return;
      }

      const summary = report.summary || {};
      const findings = Array.isArray(report.findings) ? report.findings : [];

      const score = Number(summary.score || 0);
      const scoreClass = score >= 80 ? 'v-success' : score >= 50 ? 'v-warning' : 'v-danger';

      const findingsHtml = findings.length
        ? findings.map((finding) => {
            const severity = String(finding.severity || 'info');
            const location = finding.line ? (finding.file + ':' + finding.line) : (finding.file || 'Unknown location');

            return ''
              + '<article class="finding">'
              + '  <div class="finding-top">'
              + '    <div class="finding-title">' + escapeHtml(finding.category || 'General') + '</div>'
              + '    <span class="tag ' + escapeHtml(severity) + '">' + escapeHtml(severity) + '</span>'
              + '  </div>'
              + '  <div class="finding-location">' + escapeHtml(location) + '</div>'
              + '  <div class="finding-message">' + escapeHtml(finding.message || '') + '</div>'
              + (finding.suggestion
                ? '<div class="finding-suggestion">Suggestion: ' + escapeHtml(finding.suggestion) + '</div>'
                : '')
              + '</article>';
          }).join('')
        : '<article class="finding"><div class="finding-message">No findings in this report.</div></article>';

      contentEl.innerHTML = ''
        + '<section class="grid">'
        + '  <div class="card"><div class="label">Score</div><div class="value ' + scoreClass + '">' + score + '/100</div></div>'
        + '  <div class="card"><div class="label">Errors</div><div class="value v-danger">' + Number(summary.errors || 0) + '</div></div>'
        + '  <div class="card"><div class="label">Warnings</div><div class="value v-warning">' + Number(summary.warnings || 0) + '</div></div>'
        + '  <div class="card"><div class="label">Total Findings</div><div class="value">' + Number(summary.totalFindings || findings.length) + '</div></div>'
        + '</section>'
        + '<section class="panel">'
        + '  <div class="panel-head">Findings</div>'
        + findingsHtml
        + '</section>';
    }

    function renderMarkdown(content) {
      const parsedReport = parseDesignReviewMarkdown(content);

      if (parsedReport) {
        renderParsedMarkdownReport(parsedReport);
        return;
      }

      const html = markdownToHtml(content);
      contentEl.innerHTML = '<section class="markdown markdown-doc">' + html + '</section>';
    }

    function setHeaderMode(mode) {
      if (!titleWrapEl) return;

      if (mode === 'import') {
        titleWrapEl.innerHTML = ''
          + '<div style="display: flex; flex-direction: column; align-items: center; text-align: center;">'
          +   ' <svg xmlns="http://www.w3.org/2000/svg" width="78" height="78" viewBox="0 0 78 78" fill="none">'
          +     '<path d="M64.3822 66.8248L64.6373 67.418C61.3135 70.3922 57.538 72.7153 53.2915 74.3632C48.6945 76.1742 43.783 77.0799 38.5592 77.0801C33.3346 77.0801 28.3857 76.1744 23.7184 74.3632C19.3444 72.6401 15.4501 70.1831 12.0218 67.0098L12.1111 66.8248H64.3822Z" fill="white"/>'
          +     '<path d="M38.5353 19.0003L43.0415 29.5809L51.3173 48.127H25.3355L33.7146 29.4775L38.3242 19.0003H38.5353Z" fill="#48B8BC"/>'
          +     '<path d="M51.2762 0C51.9172 0.214283 52.5525 0.446813 53.1831 0.695162C57.8501 2.4366 61.9648 5.01172 65.5174 8.42485C69.1397 11.8382 71.9604 15.9851 73.9806 20.8612C76.0703 25.7372 77.1119 31.2756 77.112 37.475C77.112 42.033 76.5326 46.2442 75.3773 50.1091L51.2762 0Z" fill="white"/>'
          +     '<path d="M1.65818 50.0453C0.553708 46.1981 0 42.0077 0 37.475C0.000105524 31.2756 1.00932 25.7372 3.02938 20.8612C5.11919 15.9851 7.93985 11.8382 11.4925 8.42485C15.1147 5.01169 19.2294 2.43661 23.8268 0.695162C24.4018 0.472094 24.9792 0.259361 25.5616 0.0637763L1.65818 50.0453Z" fill="white"/>'
          +   '</svg>'
          +   '<h1 style="margin: 12px 0 32px 0; color: #fff; font-size: 48px; font-weight: 400; line-height: 48px; text-align: center;">ONE AUDIT</h1>'
          +   '<p style="font-size: 24px; color: rgba(230, 244, 245, 1); margin-top: 0; line-height: 40px; text-align: center;">A smart design assistant built to elevate consistency, quality, and speed across your UI workflows. ONE Audit empowers teams to iterate faster, catch issues early, and maintain design excellence at scale—freeing designers to focus on creativity rather than policing pixels. </p>'
          + '</div>';
        
          return;
      }

      titleWrapEl.innerHTML = ''
        + '<h1>Code Comparison Results</h1>'
        + '<p>AI analysis comparing your coded implementation against the Figma design specification. Results are organized by design system categories to help identify inconsistencies and improvements.</p>';
    }

    function renderImportRepositoryCard(message, isError) {
      setHeaderMode('import');

      const statusHtml = message
        ? '<p class="import-status" style="color: ' + (isError ? '#991b1b' : '#334155') + ';">' + escapeHtml(message) + '</p>'
        : '';

      contentEl.innerHTML = ''
        + '<section class="import-wrap">'
        + '  <div class="import-card">'
        + '    <div style="display: flex; align-items: center; gap: 12px;">'
        + '     <span style="display: flex; align-items: center; justify-content: center; width: 40px; height: 40px; border-radius: 4px; background: rgba(72, 184, 188, 0.10);">'
        + '       <sc-icon size="icon-xl" style="color: #48B8BC"><span>conversion_path</span></sc-icon>'
        + '     </span>'
        + '     <div style="display: flex; flex-direction: column;">'
        + '       <h2 class="import-title">Import from Repository</h2>'
        + '       <h4 class="import-subtitle">Connect your code repository</h4>'
        + '     </div>'
        + '    </div>'
        + '    <div class="import-actions">'
        + '      <p class="import-info">Paste a link to your repository to import and analyze your existing codebase.</p>'
        + '      <sc-text-input style="background: #FAFAFA; border: 1px solid #FAFAFA; --textfield-normal-color-default: #6A6A6A; --textfield-color: #111;" icon="link_2" placeholder="https://github.com/username/repository" id="url"></sc-text-input>'
        + '      <sc-button style="width: 100%; color: #111; margin-top: 12px; font-size: 14px; height: 36px; padding: 8px 16px;" id="import-repository-btn" variant="primary"><span>Import Repository</span></sc-button>'
        + '    </div>'
        + statusHtml
        + '  </div>'
        + '</section>';

      const importButton = document.getElementById('import-repository-btn');
      if (importButton) {
        importButton.addEventListener('click', function() {
          triggerImportRepository(importButton);
        });
      }

      const urlInput = document.getElementById('url');
      if (urlInput) {
        if (importState.repositoryUrl) {
          urlInput.value = importState.repositoryUrl;
        }

        const syncRepositoryUrl = function(event) {
          const eventValue = event && event.detail && typeof event.detail.value !== 'undefined'
            ? event.detail.value
            : urlInput.value;
          importState.repositoryUrl = String(eventValue || '');
          urlInput.value = importState.repositoryUrl;
        };

        urlInput.addEventListener('input', syncRepositoryUrl);
        urlInput.addEventListener('change', syncRepositoryUrl);
      }
    }

    async function triggerImportRepository(buttonEl) {
      const urlInput = document.getElementById('url');
      if (urlInput) {
        importState.repositoryUrl = String(urlInput.value || '');
      }

      if (buttonEl) {
        buttonEl.setAttribute('busy', '');
        buttonEl.setAttribute('disabled', '');
      }

      try {
        await new Promise(function(resolve) {
          setTimeout(resolve, 5000);
        });

        const res = await fetch('/api/import-repository', { method: 'POST' });
        const data = await res.json();

        if (!res.ok) {
          if (buttonEl) {
            buttonEl.removeAttribute('busy');
            buttonEl.removeAttribute('disabled');
          }
          renderImportRepositoryCard(data.detail || data.error || 'Could not import repository.', true);
          return;
        }

        await loadReport();
      } catch (error) {
        if (buttonEl) {
          buttonEl.removeAttribute('busy');
          buttonEl.removeAttribute('disabled');
        }
        renderImportRepositoryCard(String(error), true);
      }
    }

    function parseIntSafe(value) {
      const match = String(value || '').match(/-?\d+/);
      return match ? Number(match[0]) : 0;
    }

    function escapeRegex(value) {
      const specialCharsPattern = new RegExp('[\\\\^$.*+?()\\[\\]{}|]', 'g');
      return String(value || '').replace(specialCharsPattern, '\\$&');
    }

    function getValueFromLabeledLine(content, label) {
      const regex = new RegExp('\\*\\*' + escapeRegex(label) + ':\\*\\*\\s*(.+)', 'i');
      const match = content.match(regex);
      return match ? String(match[1]).trim() : '';
    }

    function getTableValue(content, label) {
      const regex = new RegExp('\\|\\s*\\*\\*' + escapeRegex(label) + '\\*\\*\\s*\\|\\s*(\\d+)\\s*\\|', 'i');
      const match = content.match(regex);
      return match ? Number(match[1]) : 0;
    }

    function parseDesignReviewMarkdown(content) {
      const source = String(content || '');
      if (!/^#\s+Design Review Report/m.test(source)) return null;

      const scoreMatch = source.match(/^##\s+Alignment Score:\s+([^\s]+)\s+(\d+)\/100\s*$/m);
      const score = scoreMatch ? Number(scoreMatch[2]) : 0;
      const scoreEmoji = scoreMatch ? scoreMatch[1] : '';

      const lines = source.replaceAll(String.fromCharCode(13), '').split('\n');
      const categoryRows = [];
      const sections = [];

      let inCategoryTable = false;
      let currentSection = null;
      let currentFinding = null;
      let inSnippet = false;
      let snippetLines = [];
      let findingOrder = 0;
      const fence = String.fromCharCode(96).repeat(3);

      const pushFinding = function() {
        if (!currentFinding || !currentSection) return;
        currentSection.findings.push(currentFinding);
        currentFinding = null;
      };

      const pushSection = function() {
        if (!currentSection) return;
        pushFinding();
        sections.push(currentSection);
        currentSection = null;
      };

      for (let index = 0; index < lines.length; index += 1) {
        const line = lines[index];
        const trimmed = line.trim();

        if (trimmed === '### Findings by Category') {
          inCategoryTable = false;
          continue;
        }

        if (/^\|\s*Category\s*\|\s*Count\s*\|\s*$/i.test(trimmed)) {
          inCategoryTable = true;
          continue;
        }

        if (inCategoryTable && /^\|[-\s:|]+\|\s*$/.test(trimmed)) {
          continue;
        }

        if (inCategoryTable && /^\|/.test(trimmed)) {
          const cells = trimmed
            .replace(/^\|/, '')
            .replace(/\|$/, '')
            .split('|')
            .map(function(cell) { return cell.trim(); });

          if (cells.length >= 2) {
            categoryRows.push({
              category: cells[0],
              count: parseIntSafe(cells[1]),
            });
          }
          continue;
        }

        if (inCategoryTable && trimmed.length === 0) {
          inCategoryTable = false;
        }

        const sectionMatch = trimmed.match(/^##\s+([^\s]+)\s+([A-Za-z]+)\s*\((\d+)\)\s*$/);
        if (sectionMatch) {
          pushSection();

          const rawLabel = sectionMatch[2];
          const severity = rawLabel.toLowerCase().replace(/s$/, '');
          const label = severity.charAt(0).toUpperCase() + severity.slice(1);

          currentSection = {
            severity: severity,
            label: label,
            icon: sectionMatch[1],
            count: Number(sectionMatch[3]),
            findings: [],
          };

          inSnippet = false;
          snippetLines = [];
          continue;
        }

        if (!currentSection) {
          continue;
        }

        if (trimmed.startsWith(fence)) {
          if (!inSnippet) {
            inSnippet = true;
            snippetLines = [];
          } else {
            inSnippet = false;
            if (currentFinding) {
              currentFinding.snippet = snippetLines.join('\n').trim();
            }
            snippetLines = [];
          }
          continue;
        }

        if (inSnippet) {
          snippetLines.push(line);
          continue;
        }

        const findingHeaderMatch = trimmed.match(/^###\s+(.+)$/);
        if (findingHeaderMatch) {
          pushFinding();

          const fullHeader = findingHeaderMatch[1].trim();
          const splitHeader = fullHeader.split(' — ');

          currentFinding = {
            order: findingOrder,
            title: fullHeader,
            category: splitHeader[0] || fullHeader,
            rule: splitHeader.length > 1 ? splitHeader.slice(1).join(' — ') : '',
            file: '',
            component: '',
            issue: '',
            suggestion: '',
            snippet: '',
          };
          findingOrder += 1;
          continue;
        }

        if (!currentFinding) {
          continue;
        }

        const fileMatch = trimmed.match(/^\*\*File:\*\*\s+(.+)$/i);
        if (fileMatch) {
          currentFinding.file = fileMatch[1].replaceAll(String.fromCharCode(96), '').trim();
          continue;
        }

        const componentMatch = trimmed.match(/^\*\*Component:\*\*\s+(.+)$/i);
        if (componentMatch) {
          currentFinding.component = componentMatch[1].replaceAll(String.fromCharCode(96), '').trim();
          continue;
        }

        const issueMatch = trimmed.match(/^\*\*Issue:\*\*\s+(.+)$/i);
        if (issueMatch) {
          currentFinding.issue = issueMatch[1].trim();
          continue;
        }

        const suggestionMatch = trimmed.match(/^\*\*Suggestion:\*\*\s+(.+)$/i);
        if (suggestionMatch) {
          currentFinding.suggestion = suggestionMatch[1].trim();
          continue;
        }

        if (trimmed.length && currentFinding.issue) {
          currentFinding.issue += ' ' + trimmed;
        }
      }

      pushSection();

      if (!sections.length) return null;

      const repository = getValueFromLabeledLine(source, 'Repository');
      const branch = getValueFromLabeledLine(source, 'Branch');
      const date = getValueFromLabeledLine(source, 'Date');
      const filesAnalyzed = getValueFromLabeledLine(source, 'Files analyzed');
      const duration = getValueFromLabeledLine(source, 'Duration');

      return {
        repository: repository,
        branch: branch,
        date: date,
        filesAnalyzed: filesAnalyzed,
        duration: duration,
        score: score,
        scoreEmoji: scoreEmoji,
        metrics: {
          errors: getTableValue(source, 'Errors'),
          warnings: getTableValue(source, 'Warnings'),
          info: getTableValue(source, 'Info'),
          total: getTableValue(source, 'Total'),
        },
        categories: categoryRows,
        sections: sections,
      };
    }

    const CATEGORY_ORDER = [
      { key: 'accessibility', label: 'Accessibility' },
      { key: 'design-token', label: 'Design Tokens' },
      { key: 'text-style', label: 'Typography' },
      { key: 'component-usage', label: 'Component usage' },
      { key: 'color', label: 'Colors' },
      { key: 'spacing', label: 'Spacing' },
    ];

    function normalizeCategoryKey(value) {
      const raw = String(value || '')
        .trim()
        .toLowerCase()
        .replace(/[_\s]+/g, '-')
        .replace(/-+/g, '-');

      if (raw === 'typography' || raw === 'text-style') return 'text-style';
      if (raw === 'design-token' || raw === 'design-tokens') return 'design-token';
      if (raw === 'component-usage' || raw === 'component-usages' || raw === 'components') return 'component-usage';
      if (raw === 'color' || raw === 'colors') return 'color';
      if (raw === 'spacing') return 'spacing';
      if (raw === 'accessibility') return 'accessibility';
      return raw;
    }

    function buildFindingsByCategory(sections) {
      const grouped = new Map();

      CATEGORY_ORDER.forEach(function(item) {
        grouped.set(item.key, []);
      });

      (sections || []).forEach(function(section) {
        const findings = Array.isArray(section.findings) ? section.findings : [];
        findings.forEach(function(finding) {
          const key = normalizeCategoryKey(finding.category || '');
          if (!grouped.has(key)) return;

          grouped.get(key).push({
            finding: finding,
            severity: section.severity,
            severityLabel: section.label,
          });
        });
      });

      return grouped;
    }

    function severityToIconVariant(severity) {
      const normalized = String(severity || '').toLowerCase();
      if (normalized === 'error') return 'cancel';
      if (normalized === 'warning') return 'warning';
      return 'info';
    }

    function severityToIconColor(severity) {
      const normalized = String(severity || '').toLowerCase();
      if (normalized === 'error') return 'var(--text-negative)';
      if (normalized === 'warning') return 'var(--text-warning)';
      return 'var(--text-info)';
    }

    function formatFindingTitle(finding, includeCategory) {
      const category = String(finding.category || '').trim();
      const rule = String(finding.rule || '').trim();
      const rawTitle = String(finding.title || '').trim();

      if (includeCategory) {
        if (rule) return category ? (category + ' — ' + rule) : rule;
        return category || rawTitle || 'Finding';
      }

      if (rule) return rule;

      if (rawTitle && category) {
        const prefix = category + ' — ';
        if (rawTitle.toLowerCase().startsWith(prefix.toLowerCase())) {
          return rawTitle.slice(prefix.length).trim() || 'Finding';
        }
      }

      if (rawTitle && rawTitle !== category) return rawTitle;
      return 'Finding';
    }

    function renderFindingCards(entries, includeCategoryInTitle) {
      if (!entries.length) {
        return '<div class="empty-state">No findings in this section.</div>';
      }

      return entries.map(function(entry) {
        const finding = entry.finding;
        const location = finding.file || 'Unknown location';
        const sectionTitle = formatFindingTitle(finding, includeCategoryInTitle);

        return ''
          + '<article class="finding">'
          + '  <div class="finding-top">'
          + '    <div class="finding-title">' + escapeHtml(sectionTitle) + '</div>'
          + '    <sc-icon style="color: ' + severityToIconColor(entry.severity) + ';" icon="' + severityToIconVariant(entry.severity) + '"></sc-icon>'
          + '  </div>'
          + '  <div class="finding-note">Location: ' + escapeHtml(location) + '</div>'
          + (finding.component
            ? '<div class="finding-note">Component: ' + escapeHtml(finding.component) + '</div>'
            : '')
          + '<div class="finding-note">Issue: ' + escapeHtml(finding.issue || '') + '</div>'
          + (finding.suggestion
            ? '<div class="finding-suggestion">Suggestion: ' + escapeHtml(finding.suggestion) + '</div>'
            : '')
          + '</article>';
      }).join('');
    }

    function renderParsedMarkdownReport(report) {
      const activeSeverityFilter = String(window.__viewerSeverityFilter || 'all').toLowerCase();
      const activeCategoryFilter = String(window.__viewerCategoryFilter || 'all').toLowerCase();

      const findingsByCategory = buildFindingsByCategory(report.sections || []);

      const applySeverityFilter = function(items) {
        if (activeSeverityFilter === 'all') return items;
        return items.filter(function(entry) {
          return String(entry.severity || '').toLowerCase() === activeSeverityFilter;
        });
      };

      const visibleCategories = CATEGORY_ORDER.filter(function(category) {
        return activeCategoryFilter === 'all' || category.key === activeCategoryFilter;
      });

      const filteredSummary = visibleCategories.reduce(function(acc, category) {
        const items = findingsByCategory.get(category.key) || [];
        const filteredItems = applySeverityFilter(items);

        filteredItems.forEach(function(entry) {
          const severity = String(entry.severity || '').toLowerCase();
          if (severity === 'error') acc.error += 1;
          else if (severity === 'warning') acc.warning += 1;
          else acc.info += 1;
          acc.total += 1;
        });

        return acc;
      }, { info: 0, warning: 0, error: 0, total: 0 });

      const visibleCategoryCount = visibleCategories.length;

      const categoryAccordionHtml = visibleCategories.map(function(category, index) {
        const items = findingsByCategory.get(category.key) || [];

        const filteredItems = applySeverityFilter(items);

        const severityCounts = filteredItems.reduce(function(acc, entry) {
          const severity = String(entry.severity || '').toLowerCase();
          if (severity === 'error') acc.error += 1;
          else if (severity === 'warning') acc.warning += 1;
          else acc.info += 1;
          return acc;
        }, { info: 0, warning: 0, error: 0 });

        const itemsHtml = filteredItems.length
          ? renderFindingCards(filteredItems, false)
          : '<div class="empty-state">No findings in this category.</div>';

        const severityBadges = [];
        if (severityCounts.info > 0) {
          const infoLabel = 'Info';
          severityBadges.push('<sc-pill style="height: 24px;" variant="info"><sc-icon slot="leading">info</sc-icon><span slot="label" style="font-size: 12px; font-weight: 600; line-height: 3;">' + severityCounts.info + ' ' + infoLabel + '</span></sc-pill>');
        }
        if (severityCounts.warning > 0) {
          const warningLabel = severityCounts.warning === 1 ? 'Warning' : 'Warnings';
          severityBadges.push('<sc-pill style="height: 24px;" variant="warning"><sc-icon slot="leading">warning</sc-icon><span slot="label" style="font-size: 12px; font-weight: 600; line-height: 3;">' + severityCounts.warning + ' ' + warningLabel + '</span></sc-pill>');
        }
        if (severityCounts.error > 0) {
          const errorLabel = 'Failed';
          severityBadges.push('<sc-pill style="height: 24px;" variant="error"><sc-icon slot="leading">cancel</sc-icon><span slot="label" style="font-size: 12px; font-weight: 600; line-height: 3;">' + severityCounts.error + ' ' + errorLabel + '</span></sc-pill>');
        }

        return ''
          + '<sc-accordion style="background: #293138; border-radius: 4px; --components-min-height: 48px">'
          + '  <div slot="label" class="accordion-item">'
          + '    <span>' + escapeHtml(category.label) + '</span>'
          + '    <span class="acc-summary-right">'
          + '      <span class="acc-counts">' + severityBadges.join('') + '</span>'
          + '    </span>'
          + '  </div>'
          + '  <div class="accordion-body">'
          + itemsHtml
          + '  </div>'
          + '</sc-accordion>'
          + '<style>'
          +   '@scope {'
          +    '::part(label) {'
          +      'display: flex;'
          +      'justify-content: space-between;'
          +      'align-items: center;'
          +      'width: 100%;'
          +    '}'
          +  '}'
          + '</style>';
          }).join('');

      const filterButtonsHtml = ''
        + '<div class="severity-filter">'
        + '  <sc-button class="severity-filter-btn' + (activeSeverityFilter === 'all' ? ' active' : '') + '" data-severity-filter="all" variant="secondary">All</sc-button>'
        + '  <sc-button class="severity-filter-btn' + (activeSeverityFilter === 'info' ? ' active' : '') + '" data-severity-filter="info" variant="secondary">Info</sc-button>'
        + '  <sc-button class="severity-filter-btn' + (activeSeverityFilter === 'warning' ? ' active' : '') + '" data-severity-filter="warning" variant="secondary">Warnings</sc-button>'
        + '  <sc-button class="severity-filter-btn' + (activeSeverityFilter === 'error' ? ' active' : '') + '" data-severity-filter="error" variant="secondary">Failed</sc-button>'
        + '</div>';

      const categoryFilterButtonsHtml = ''
        + '<div class="category-filter">'
        + '  <sc-button class="severity-filter-btn' + (activeCategoryFilter === 'all' ? ' active' : '') + '" data-category-filter="all" variant="secondary">All Categories</sc-button>'
        + CATEGORY_ORDER.map(function(category) {
            const isActive = activeCategoryFilter === category.key;
            return '<sc-button class="severity-filter-btn' + (isActive ? ' active' : '') + '" data-category-filter="' + category.key + '" variant="secondary">' + escapeHtml(category.label) + '</sc-button>';
          }).join('')
        + '</div>';

      const summaryMetricsHtml = ''
        + '<div class="summary-metrics">'
        + '  <div class="summary-metric info">'
        + '    <p class="summary-metric-label"><sc-icon style="color: var(--color-info-30);" size="icon-lg"><span>info</span></sc-icon>Info</p>'
        + '    <p class="summary-metric-value">' + filteredSummary.info + '</p>'
        + '  </div>'
        + '  <div class="summary-metric warning">'
        + '    <p class="summary-metric-label"><sc-icon style="color: var(--color-warning-30);" size="icon-lg"><span>warning</span></sc-icon>Warnings</p>'
        + '    <p class="summary-metric-value">' + filteredSummary.warning + '</p>'
        + '  </div>'
        + '  <div class="summary-metric error">'
        + '    <p class="summary-metric-label"><sc-icon style="color: var(--color-negative-30);" size="icon-lg"><span>cancel</span></sc-icon>Failed</p>'
        + '    <p class="summary-metric-value">' + filteredSummary.error + '</p>'
        + '  </div>'
        + '</div>';

      contentEl.innerHTML = ''
        + '<section class="panel">'
        + '  <div class="summary-panel">'
        + '    <div class="summary-head">'
        + '      <h2 class="summary-title">Summary</h2>'
        + '      <sc-button class="export-button" id="export-results-btn"><sc-icon>download</sc-icon><span>Export Results</span></sc-button>'
        + '    </div>'
        + '    <p class="summary-subtitle">Overall analysis of ' + filteredSummary.total + ' findings points across ' + visibleCategoryCount + ' categories</p>'
        + summaryMetricsHtml
        + '  </div>'
        + '</section>'
        + '<section>'
        + filterButtonsHtml
        + categoryFilterButtonsHtml
        + '</section>'
        + '  <div class="accordion">'
        + (categoryAccordionHtml || '<div class="empty-state">No categories match the current filter.</div>')
        + '  </div>';

      const exportButton = document.getElementById('export-results-btn');
      if (exportButton) {
        exportButton.addEventListener('click', exportResultsPdf);
      }

      const filterButtons = Array.from(document.querySelectorAll('[data-severity-filter]'));
      filterButtons.forEach(function(button) {
        button.addEventListener('click', function() {
          const nextFilter = String(button.getAttribute('data-severity-filter') || 'all').toLowerCase();
          window.__viewerSeverityFilter = nextFilter;
          renderParsedMarkdownReport(report);
        });
      });

      const categoryFilterButtons = Array.from(document.querySelectorAll('[data-category-filter]'));
      categoryFilterButtons.forEach(function(button) {
        button.addEventListener('click', function() {
          const nextFilter = String(button.getAttribute('data-category-filter') || 'all').toLowerCase();
          window.__viewerCategoryFilter = nextFilter;
          renderParsedMarkdownReport(report);
        });
      });

    }

    function exportResultsPdf() {
      const accordions = Array.from(document.querySelectorAll('sc-accordion'));
      const previousStates = accordions.map(function(item) {
        return item.hasAttribute('is-open');
      });

      accordions.forEach(function(item) {
        item.setAttribute('is-open', '');
      });

      const restoreAccordions = function() {
        accordions.forEach(function(item, index) {
          if (previousStates[index]) item.setAttribute('is-open', '');
          else item.removeAttribute('is-open');
        });
      };

      const onAfterPrint = function() {
        window.removeEventListener('afterprint', onAfterPrint);
        restoreAccordions();
      };

      window.addEventListener('afterprint', onAfterPrint);

      setTimeout(function() {
        window.print();
        setTimeout(function() {
          restoreAccordions();
        }, 1200);
      }, 30);
    }

    function formatInlineMarkdown(text) {
      if (!text) return '';

      const tick = String.fromCharCode(96);

      return escapeHtml(text)
        .replace(new RegExp(tick + '([^' + tick + ']+)' + tick, 'g'), '<code>$1</code>')
        .replace(/\\*\\*([^*]+)\\*\\*/g, '<strong>$1</strong>');
    }

    function tableCells(line) {
      return line
        .trim()
        .replace(/^\\|/, '')
        .replace(/\\|$/, '')
        .split('|')
        .map(function(cell) { return cell.trim(); });
    }

    function isTableDivider(line) {
      const cells = tableCells(line);
      if (!cells.length) return false;
      return cells.every(function(cell) {
        return /^:?-{3,}:?$/.test(cell);
      });
    }

    function renderTable(lines, startIndex) {
      const headerCells = tableCells(lines[startIndex]);
      const bodyRows = [];

      let index = startIndex + 2;
      while (index < lines.length && /^\\|.*\\|\\s*$/.test(lines[index])) {
        bodyRows.push(tableCells(lines[index]));
        index += 1;
      }

      const maxColumns = Math.max(
        headerCells.length,
        ...bodyRows.map(function(row) { return row.length; }),
      );

      const normalize = function(row) {
        const next = row.slice(0);
        while (next.length < maxColumns) next.push('');
        return next;
      };

      const head = '<thead><tr>'
        + normalize(headerCells)
            .map(function(cell) { return '<th>' + formatInlineMarkdown(cell) + '</th>'; })
            .join('')
        + '</tr></thead>';

      const body = bodyRows.length
        ? '<tbody>'
          + bodyRows.map(function(row) {
              return '<tr>'
                + normalize(row)
                    .map(function(cell) { return '<td>' + formatInlineMarkdown(cell) + '</td>'; })
                    .join('')
                + '</tr>';
            }).join('')
          + '</tbody>'
        : '';

      return {
        html: '<table>' + head + body + '</table>',
        nextIndex: index,
      };
    }

    function markdownToHtml(content) {
      const lines = String(content || '').replaceAll(String.fromCharCode(13), '').split('\\n');
      const html = [];
      const fence = String.fromCharCode(96).repeat(3);

      let index = 0;
      let inCode = false;
      const codeLines = [];

      while (index < lines.length) {
        const line = lines[index];
        const trimmed = line.trim();

        if (trimmed.startsWith(fence)) {
          if (!inCode) {
            inCode = true;
            codeLines.length = 0;
          } else {
            html.push('<pre><code>' + escapeHtml(codeLines.join('\\n')) + '</code></pre>');
            inCode = false;
          }
          index += 1;
          continue;
        }

        if (inCode) {
          codeLines.push(line);
          index += 1;
          continue;
        }

        if (trimmed.length === 0) {
          index += 1;
          continue;
        }

        if (/^\\|.*\\|\\s*$/.test(line) && index + 1 < lines.length && isTableDivider(lines[index + 1])) {
          const rendered = renderTable(lines, index);
          html.push(rendered.html);
          index = rendered.nextIndex;
          continue;
        }

        const headingMatch = line.match(/^(#{1,3})\\s+(.+)$/);
        if (headingMatch) {
          const level = headingMatch[1].length;
          html.push('<h' + level + '>' + formatInlineMarkdown(headingMatch[2].trim()) + '</h' + level + '>');
          index += 1;
          continue;
        }

        html.push('<p>' + formatInlineMarkdown(trimmed) + '</p>');
        index += 1;
      }

      if (inCode) {
        html.push('<pre><code>' + escapeHtml(codeLines.join('\\n')) + '</code></pre>');
      }

      return html.join('');
    }

    async function loadReport() {
      try {
        const res = await fetch('/api/report');
        const data = await res.json();

        if (!res.ok) {
          if (data && data.canImportRepository) {
            renderImportRepositoryCard('', false);
            return;
          }
          contentEl.innerHTML = '<div class="error-box">' + escapeHtml(data.error || 'Unknown error') + '</div>';
          return;
        }

        setHeaderMode('report');

        if (data.format === 'html') {
          const encoded = encodeURIComponent(data.content);
          contentEl.innerHTML = '<iframe src="data:text/html;charset=utf-8,' + encoded + '"></iframe>';
          return;
        }

        if (data.format === 'json') {
          renderJson(data.content);
          return;
        }

        renderMarkdown(data.content);
      } catch (error) {
        contentEl.innerHTML = '<div class="error-box">' + escapeHtml(String(error)) + '</div>';
      }
    }

    loadReport();
  </script>
</body>
</html>`;