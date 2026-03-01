# Design Review Agent

AI-powered design review tool that validates code implementations against design systems, Storybook, Supernova guidelines, and WCAG AA accessibility standards.

## What it does

The agent reviews your repository and produces a detailed deviation report covering:

| Area | What is checked |
|------|----------------|
| **Design System Components** | Correct component usage, deprecated components, native HTML where a DS component exists |
| **Design Tokens** | Hardcoded colors, spacing, and values that should use design tokens |
| **Text Styles** | Typography consistency with the design system's defined text styles |
| **Storybook Alignment** | Components used in code vs. what's documented in Storybook |
| **Supernova Guidelines** | Organization-specific rules exported from Supernova |
| **WCAG AA Accessibility** | Image alt text, form labels, heading order, link text, keyboard support, ARIA, contrast, semantic HTML, and more |
| **AI Deep Review** | LLM-powered analysis that catches semantic issues the static checks miss |

## Quick Start

### 1. Install

```bash
npm install
```

### 2. Configure

Copy the sample config and edit it for your organization:

```bash
cp design-review.config.yaml my-config.yaml
cp .env.example .env
# Edit .env with your API keys
```

Or generate a fresh config:

```bash
npx ts-node src/cli.ts init
```

### 3. Run

```bash
# Using config file
npx ts-node src/cli.ts review --config my-config.yaml

# Using CLI flags
npx ts-node src/cli.ts review \
  --repo https://github.com/your-org/your-app \
  --design-system https://github.com/your-org/design-system \
  --storybook https://storybook.your-org.com \
  --guidelines ./supernova-guidelines.json \
  --output html

# Review a local directory
npx ts-node src/cli.ts review \
  --repo ./path/to/local/project \
  --provider local \
  --output markdown

# Open report in local web viewer
npx ts-node src/cli.ts view --file design-review-report.md
```

After build:

```bash
npm run build
node dist/cli.js review --config my-config.yaml
node dist/cli.js view --file design-review-report.md
```

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Design Review Agent                       │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌──────────────┐   ┌──────────────┐   ┌──────────────┐   │
│  │   GitHub      │   │ Azure DevOps │   │    Local      │   │
│  │   Provider    │   │   Provider   │   │   Provider    │   │
│  └──────┬───────┘   └──────┬───────┘   └──────┬───────┘   │
│         └──────────────────┼──────────────────┘             │
│                            ▼                                │
│                    ┌───────────────┐                        │
│                    │  Repo Context │                        │
│                    │   (files)     │                        │
│                    └───────┬───────┘                        │
│                            │                                │
│         ┌──────────────────┼──────────────────┐             │
│         ▼                  ▼                  ▼             │
│  ┌─────────────┐   ┌─────────────┐   ┌─────────────┐      │
│  │  Design Sys  │   │  Supernova  │   │    WCAG     │      │
│  │  Validator   │   │  Validator  │   │  Validator  │      │
│  └──────┬──────┘   └──────┬──────┘   └──────┬──────┘      │
│         │                  │                  │             │
│  ┌──────┴──────┐          │                  │             │
│  │  Storybook  │          │                  │             │
│  │  Validator  │          │                  │             │
│  └──────┬──────┘          │                  │             │
│         └──────────────────┼──────────────────┘             │
│                            ▼                                │
│                    ┌───────────────┐                        │
│                    │   AI Review   │ ← LLM deep analysis   │
│                    │    Engine     │                        │
│                    └───────┬───────┘                        │
│                            ▼                                │
│                    ┌───────────────┐                        │
│                    │    Report     │ → MD / HTML / JSON     │
│                    │   Generator  │                        │
│                    └───────────────┘                        │
└─────────────────────────────────────────────────────────────┘
```

## Configuration Reference

### Config file

The agent looks for config files in this order:
1. `design-review.config.json`
2. `design-review.config.yaml` / `.yml`
3. `.designreviewrc` / `.designreviewrc.json` / `.designreviewrc.yaml`

See [design-review.config.yaml](design-review.config.yaml) for a fully commented sample.

### Environment variables

| Variable | Description |
|----------|------------|
| `OPENAI_API_KEY` | OpenAI API key (required for AI review) |
| `OPENAI_MODEL` | Model name override (default: `gpt-4o`) |
| `GITHUB_TOKEN` | GitHub personal access token (for private repos) |
| `AZURE_DEVOPS_ORG_URL` | Azure DevOps organization URL |
| `AZURE_DEVOPS_TOKEN` | Azure DevOps personal access token |
| `STORYBOOK_URL` | Default Storybook instance URL |
| `LOG_LEVEL` | Logging level: `debug`, `info`, `warn`, `error` |

### CLI options

```
Usage: design-review review [options]

Options:
  -c, --config <path>          Path to config file
  -r, --repo <url>             Target repository URL or local path
  -b, --branch <branch>        Branch to review (default: "main")
  -p, --provider <provider>    github | azure-devops | local (default: "github")
  -d, --design-system <url>    Design system repo URL or local path
  -s, --storybook <url>        Storybook instance URL
  -g, --guidelines <path>      Supernova guidelines file path
  -a, --a11y-level <level>     WCAG level: A | AA | AAA (default: "AA")
  -m, --model <model>          AI model (default: "gpt-4o")
  --ai-provider <provider>     openai | azure-openai (default: "openai")
  -o, --output <format>        json | markdown | html (default: "markdown")
  -f, --file <path>            Output file path
```

## Supernova Guidelines Format

Export your Supernova guidelines as JSON with this structure:

```json
[
  {
    "id": "sn-btn-01",
    "title": "Use Button component for actions",
    "category": "components",
    "description": "All clickable actions should use the Button component.",
    "doExamples": ["<Button variant=\"primary\">Submit</Button>"],
    "dontExamples": ["<button class=\"custom-btn\">"],
    "rule": "<div[^>]*onClick"
  }
]
```

See [supernova-guidelines.sample.json](supernova-guidelines.sample.json) for more examples.

## WCAG AA Checks

The accessibility validator performs static analysis for these WCAG 2.1 Level AA criteria:

- **1.1.1** Non-text Content — images, SVGs, background images
- **1.3.1** Info and Relationships — semantic HTML
- **1.3.5** Identify Input Purpose — autocomplete attributes
- **1.4.3** Contrast — flags inline colors for verification
- **2.1.1** Keyboard — onClick without keyboard handlers
- **2.4.3** Focus Order — positive tabIndex anti-pattern
- **2.4.4** Link Purpose — generic link text
- **2.4.6** Headings and Labels — heading level hierarchy
- **3.1.1** Language of Page — html lang attribute
- **3.3.2** Labels or Instructions — form control labels
- **4.1.1** Parsing — invalid ARIA values
- **4.1.2** Name, Role, Value — ARIA roles without names

## Output Formats

### Markdown
Table of contents, score badge, grouped findings with code snippets.

### HTML
Styled dark-theme dashboard with color-coded severity badges.

### JSON
Machine-readable format for CI/CD integration.

## Repository Providers

### GitHub
Uses the GitHub REST API via `@octokit/rest`. Set `GITHUB_TOKEN` for private repos.

### Azure DevOps
Uses the Azure DevOps Node API. Set `AZURE_DEVOPS_ORG_URL` and `AZURE_DEVOPS_TOKEN`.

### Local
Reads files directly from disk. Use `--provider local --repo ./path/to/project`.

## License

MIT
