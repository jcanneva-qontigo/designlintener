// ─────────────────────────────────────────────────────────────
// Core domain types for the Design Review Agent
// ─────────────────────────────────────────────────────────────

/** Severity of a found deviation */
export type Severity = 'error' | 'warning' | 'info';

/** Category of review finding */
export type FindingCategory =
  | 'accessibility'
  | 'design-tokens'
  | 'typography'
  | 'iconography'
  | 'surfaces'
  | 'layout'
  | 'colors';

/** A single deviation / finding produced by any validator */
export interface ReviewFinding {
  id: string;
  category: FindingCategory;
  severity: Severity;
  file: string;
  line?: number;
  column?: number;
  component?: string;
  message: string;
  suggestion?: string;
  rule?: string;
  /** Raw snippet of the offending code */
  snippet?: string;
}

/** Aggregated review report */
export interface ReviewReport {
  repoUrl: string;
  branch: string;
  timestamp: string;
  summary: ReviewSummary;
  findings: ReviewFinding[];
  metadata: ReportMetadata;
}

export interface ReviewSummary {
  totalFindings: number;
  errors: number;
  warnings: number;
  infos: number;
  byCategory: Record<FindingCategory, number>;
  score: number; // 0-100 alignment score
}

export interface ReportMetadata {
  designSystemRepo?: string;
  storybookUrl?: string;
  supernovaSource?: string;
  wcagLevel: 'A' | 'AA' | 'AAA';
  analyzedFiles: number;
  duration: number; // ms
}

// ─────────────────────────────────────────────────────────────
// Design System types
// ─────────────────────────────────────────────────────────────

export interface DesignToken {
  name: string;
  value: string;
  type: 'color' | 'spacing' | 'font-size' | 'font-weight' | 'line-height' | 'border-radius' | 'shadow' | 'opacity' | 'z-index' | 'other';
  description?: string;
  cssVariable?: string;
  aliases?: string[];
}

export interface DesignComponent {
  name: string;
  /** Custom element tag name (e.g. 'sim-button') for web components */
  tagName?: string;
  importPath: string;
  /** Valid props / variants */
  props?: Record<string, ComponentProp> | string[];
  /** Deprecated – should not be used */
  deprecated?: boolean;
  replacedBy?: string;
  description?: string;
}

export interface ComponentProp {
  name: string;
  type: string;
  required?: boolean;
  defaultValue?: string;
  allowedValues?: string[];
}

export interface TextStyle {
  name: string;
  fontFamily: string;
  fontSize: string;
  fontWeight: string;
  lineHeight: string;
  letterSpacing?: string;
  cssClass?: string;
}

export interface DesignSystem {
  name: string;
  version?: string;
  tokens: DesignToken[];
  components: DesignComponent[];
  textStyles: TextStyle[];
}

// ─────────────────────────────────────────────────────────────
// Supernova guideline types
// ─────────────────────────────────────────────────────────────

export interface SupernovaGuideline {
  id: string;
  title: string;
  category: string;
  description: string;
  doExamples?: string[];
  dontExamples?: string[];
  /** Machine-checkable rule expression (optional) */
  rule?: string;
}

export interface SupernovaGuidelinesSet {
  source: string; // file path or URL
  guidelines: SupernovaGuideline[];
}

// ─────────────────────────────────────────────────────────────
// Repository & file context
// ─────────────────────────────────────────────────────────────

export interface RepoFile {
  path: string;
  content: string;
  language: string;
  size: number;
}

export interface RepoContext {
  provider: 'github' | 'azure-devops' | 'local';
  repoUrl: string;
  branch: string;
  files: RepoFile[];
}

// ─────────────────────────────────────────────────────────────
// Storybook types
// ─────────────────────────────────────────────────────────────

export interface StorybookComponent {
  id: string;
  name: string;
  /** The component import path in the storybook stories */
  importPath?: string;
  args?: Record<string, unknown>;
  argTypes?: Record<string, unknown>;
}

export interface StorybookManifest {
  url: string;
  stories: StorybookComponent[];
}

// ─────────────────────────────────────────────────────────────
// Configuration
// ─────────────────────────────────────────────────────────────

export interface AgentConfig {
  /** Target repository to review */
  targetRepo: {
    url: string;
    branch?: string;
    provider: 'github' | 'azure-devops' | 'local';
    /** Glob patterns to include */
    include?: string[];
    /** Glob patterns to exclude */
    exclude?: string[];
  };

  /** Design system source repository or local path */
  designSystem: {
    repoUrl?: string;
    localPath?: string;
    branch?: string;
    /** Glob patterns for token files */
    tokenFiles?: string[];
    /** Glob patterns for component files */
    componentFiles?: string[];
  };

  /** Storybook instance */
  storybook?: {
    url: string;
  };

  /** Supernova guidelines */
  supernova?: {
    /** Path to exported guidelines JSON/YAML */
    guidelinesFile?: string;
    /** Or direct API endpoint */
    apiUrl?: string;
    apiToken?: string;
  };

  /** Accessibility validation config */
  accessibility: {
    level: 'A' | 'AA' | 'AAA';
    /** Extra rules to enable/disable */
    rules?: Record<string, boolean>;
  };

  /** AI provider config — uses Copilot Studio agent via Direct Line API */
  ai: {
    /** Copilot Studio token endpoint or Direct Line endpoint URL */
    endpoint?: string;
    /** Direct Line secret / API key (or set COPILOT_STUDIO_API_KEY env var) */
    apiKey?: string;
    /** Friendly name for the agent (logging only) */
    agentName?: string;
    /** Entra ID (Azure AD) tenant ID for OAuth authentication */
    tenantId?: string;
    /** Entra ID application (client) ID */
    clientId?: string;
    /** Entra ID client secret */
    clientSecret?: string;
  };

  /** Output config */
  output?: {
    format: 'json' | 'markdown' | 'html';
    file?: string;
  };
}
