export type PlatformType = 'Web SaaS' | 'Mobile PWA' | 'B2B2C Portal' | 'AI Chrome Ext';
export type DesignTier = 'lean' | 'system' | 'investor';

export interface FeatureModule {
  id: string;
  category: 'Core' | 'AI & Data' | 'Monetization' | 'Growth';
  name: string;
  description: string;
  agencyHours: number;
  aiSprintDays: number;
  priceImpact: number;
  stackNode: string;
  dbTables: string[];
  apiEndpoints: string[];
}

export interface PresetTemplate {
  id: string;
  badge: string;
  title: string;
  projectName: string;
  tagline: string;
  platform: PlatformType;
  designTier: DesignTier;
  selectedFeatureIds: string[];
}

export const FEATURE_MODULES: FeatureModule[] = [
  {
    id: 'auth-rbac',
    category: 'Core',
    name: 'Auth, OAuth & Role-Based Access',
    description: 'Magic links, Google OAuth, multi-tenant workspaces & user permissions.',
    agencyHours: 36,
    aiSprintDays: 1,
    priceImpact: 150,
    stackNode: 'Supabase Auth / Clerk',
    dbTables: ['users', 'workspaces', 'memberships'],
    apiEndpoints: ['POST /api/auth/session', 'GET /api/workspace/members']
  },
  {
    id: 'core-dashboard',
    category: 'Core',
    name: 'Interactive User Workspace & CRUD',
    description: 'Main operational dashboard, filtering, state sync & data tables.',
    agencyHours: 54,
    aiSprintDays: 2,
    priceImpact: 250,
    stackNode: 'React 19 + TypeScript',
    dbTables: ['projects', 'items', 'activity_logs'],
    apiEndpoints: ['GET /api/items', 'POST /api/items', 'PATCH /api/items/:id']
  },
  {
    id: 'admin-ops',
    category: 'Core',
    name: 'Admin Console & Moderation',
    description: 'Internal control panel for user management, metrics & feature flags.',
    agencyHours: 32,
    aiSprintDays: 1,
    priceImpact: 150,
    stackNode: 'Admin RBAC Module',
    dbTables: ['audit_logs', 'system_flags'],
    apiEndpoints: ['GET /api/admin/stats', 'POST /api/admin/flags']
  },
  {
    id: 'ai-llm-rag',
    category: 'AI & Data',
    name: 'AI Agent / LLM & RAG Pipeline',
    description: 'Streaming AI responses, prompt orchestration & vector document search.',
    agencyHours: 64,
    aiSprintDays: 2,
    priceImpact: 350,
    stackNode: 'OpenAI / Claude + Vector DB',
    dbTables: ['ai_threads', 'messages', 'document_embeddings'],
    apiEndpoints: ['POST /api/ai/stream', 'POST /api/ai/ingest']
  },
  {
    id: 'realtime-analytics',
    category: 'AI & Data',
    name: 'Telemetry & Live Analytics Charts',
    description: 'Interactive KPI visualization, usage cohorts & CSV/JSON export.',
    agencyHours: 40,
    aiSprintDays: 1.5,
    priceImpact: 200,
    stackNode: 'Analytics Engine',
    dbTables: ['events_stream', 'daily_rollups'],
    apiEndpoints: ['GET /api/analytics/overview', 'GET /api/analytics/export']
  },
  {
    id: 'stripe-billing',
    category: 'Monetization',
    name: 'Stripe Subscriptions & Webhooks',
    description: 'Tiered SaaS plans, customer portal, trial logic & webhook sync.',
    agencyHours: 44,
    aiSprintDays: 1.5,
    priceImpact: 200,
    stackNode: 'Stripe Billing',
    dbTables: ['subscriptions', 'invoices', 'plan_limits'],
    apiEndpoints: ['POST /api/billing/checkout', 'POST /api/webhooks/stripe']
  },
  {
    id: 'i18n-seo',
    category: 'Growth',
    name: 'Multi-Language (i18n) & SEO Engine',
    description: 'Localized routing, dynamic OG tags, JSON-LD & sitemap generation.',
    agencyHours: 24,
    aiSprintDays: 1,
    priceImpact: 150,
    stackNode: 'Edge SEO & i18n',
    dbTables: ['translations'],
    apiEndpoints: ['GET /sitemap.xml', 'GET /api/og-image']
  }
];

export const PRESET_TEMPLATES: PresetTemplate[] = [
  {
    id: 'ai-saas',
    badge: 'Trending',
    title: 'AI SaaS Copilot',
    projectName: 'ClauseFlow AI',
    tagline: 'Automated legal contract review & risk scoring assistant for B2B teams.',
    platform: 'Web SaaS',
    designTier: 'system',
    selectedFeatureIds: ['auth-rbac', 'core-dashboard', 'ai-llm-rag', 'stripe-billing']
  },
  {
    id: 'healthtech',
    badge: 'B2B2C',
    title: 'Telemedicine Portal',
    projectName: 'PulseCare Triage',
    tagline: 'Patient AI symptom screener synced with a clinician diagnostic workspace.',
    platform: 'B2B2C Portal',
    designTier: 'investor',
    selectedFeatureIds: ['auth-rbac', 'core-dashboard', 'ai-llm-rag', 'admin-ops']
  },
  {
    id: 'fintech',
    badge: 'Data-Heavy',
    title: 'FinOps AI Monitor',
    projectName: 'TokenBurn IO',
    tagline: 'Real-time LLM token cost tracking & anomaly alerts for engineering orgs.',
    platform: 'Web SaaS',
    designTier: 'system',
    selectedFeatureIds: ['auth-rbac', 'realtime-analytics', 'stripe-billing', 'admin-ops']
  }
];
