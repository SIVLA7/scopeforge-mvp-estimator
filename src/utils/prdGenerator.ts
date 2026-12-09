import type { DesignTier, FeatureModule, PlatformType } from '../data/mvpData';

export type AgencyRegion = 'US' | 'EU';

export interface ScopeConfig {
  projectName: string;
  tagline: string;
  platform: PlatformType;
  designTier: DesignTier;
  selectedFeatures: FeatureModule[];
  region: AgencyRegion;
}

export interface ScopeMetrics {
  agencyCost: number;
  agencyWeeks: number;
  agencyHourlyRate: number;
  aiSprintCost: number;
  aiSprintDays: number;
  savingsPercent: number;
  dbTables: string[];
  apiEndpoints: string[];
  stackNodes: string[];
}

export function calculateMetrics(config: ScopeConfig): ScopeMetrics {
  const baseAgencyHours = 60;
  const featuresAgencyHours = config.selectedFeatures.reduce((sum, f) => sum + f.agencyHours, 0);
  const designMultiplier = config.designTier === 'investor' ? 1.35 : config.designTier === 'system' ? 1.15 : 1.0;

  const totalAgencyHours = Math.round((baseAgencyHours + featuresAgencyHours) * designMultiplier);
  const agencyHourlyRate = config.region === 'US' ? 120 : 85;
  const agencyCost = Math.round((totalAgencyHours * agencyHourlyRate) / 500) * 500;
  const agencyWeeks = Math.max(4, Math.ceil(totalAgencyHours / 35));

  const baseAiPrice = config.designTier === 'lean' ? 450 : config.designTier === 'system' ? 1200 : 1800;
  const featuresAiPrice = config.selectedFeatures.reduce((sum, f) => sum + f.priceImpact, 0);
  const aiSprintCost = baseAiPrice + featuresAiPrice;

  const rawDays = (config.designTier === 'lean' ? 3 : 5) +
    config.selectedFeatures.reduce((sum, f) => sum + f.aiSprintDays, 0);
  const aiSprintDays = Math.min(21, Math.max(5, Math.ceil(rawDays)));

  const savingsPercent = Math.round(((agencyCost - aiSprintCost) / agencyCost) * 100);

  const dbTables = Array.from(
    new Set(['users', ...config.selectedFeatures.flatMap((f) => f.dbTables)])
  );
  const apiEndpoints = Array.from(
    new Set(['GET /api/health', ...config.selectedFeatures.flatMap((f) => f.apiEndpoints)])
  );
  const stackNodes = Array.from(
    new Set([
      config.platform === 'Mobile PWA' ? 'React PWA + Vite' : 'React 19 + TypeScript',
      'Tailwind Design System',
      ...config.selectedFeatures.map((f) => f.stackNode),
      'Vercel / Edge CDN',
    ])
  );

  return {
    agencyCost,
    agencyWeeks,
    agencyHourlyRate,
    aiSprintCost,
    aiSprintDays,
    savingsPercent,
    dbTables,
    apiEndpoints,
    stackNodes,
  };
}

export function generateMarkdownPRD(config: ScopeConfig, metrics: ScopeMetrics): string {
  const title = config.projectName.trim() || 'Untitled AI Product';
  const desc = config.tagline.trim() || 'High-converting digital product built with an AI-first workflow.';
  const tierLabel =
    config.designTier === 'lean'
      ? 'Lean Functional MVP'
      : config.designTier === 'system'
      ? 'Scalable UI Design System'
      : 'Investor-Ready Interactive Prototype';

  const featuresList =
    config.selectedFeatures.length > 0
      ? config.selectedFeatures.map((f) => `- **${f.name}** (${f.category}): ${f.description}`).join('\n')
      : '- **Core Landing & Waitlist Flow**: Conversion-focused architecture and lead capture.';

  return `# Product Requirements Document (PRD): ${title}

> **Generated via ScopeForge** — AI-First Product Architecture & Sprint Estimator by [Vladislav Sivenkov](https://vladsivenkov.com)

## 1. Executive Summary
- **Product Name:** ${title}
- **Value Proposition:** ${desc}
- **Target Platform:** ${config.platform}
- **UX/UI Fidelity:** ${tierLabel}

## 2. Delivery & Budget Comparison (${config.region} Benchmark)

| Metric | Traditional ${config.region} Agency ($${metrics.agencyHourlyRate}/hr) | AI-First Lead Sprint |
| :--- | :--- | :--- |
| **Estimated Cost** | $${metrics.agencyCost.toLocaleString()} | **$${metrics.aiSprintCost.toLocaleString()}** |
| **Time to Launch** | ${metrics.agencyWeeks} Weeks | **${metrics.aiSprintDays} Days** |
| **Efficiency Gain** | Baseline | **~${metrics.savingsPercent}% Cost Savings** |

## 3. Prioritized MVP Scope (P0)
${featuresList}

## 4. Technical Architecture & Data Schema
- **Recommended Stack:** ${metrics.stackNodes.join(' → ')}
- **Core Database Entities:** \`${metrics.dbTables.join('`, `')}\`
- **Primary API Endpoints:**
${metrics.apiEndpoints.map((ep) => `  - \`${ep}\``).join('\n')}

## 5. Execution Roadmap (${metrics.aiSprintDays}-Day Sprint)
1. **Days 1–2 (Discovery & UX Flows):** Information architecture, user journeys, and core data modeling.
2. **Days 3–${Math.max(4, Math.floor(metrics.aiSprintDays * 0.6))} (UI System & AI-Assisted Build):** Component library in Figma + production React/TypeScript frontend.
3. **Days ${Math.max(5, Math.floor(metrics.aiSprintDays * 0.6) + 1)}–${metrics.aiSprintDays} (Integration, QA & Launch):** API/Auth wiring, mobile responsiveness, SEO setup, and live deployment.
`;
}

export function buildVladContactUrl(config: ScopeConfig, metrics: ScopeMetrics): string {
  const title = config.projectName.trim() || 'New MVP Project';
  const featureNames = config.selectedFeatures.map((f) => f.name).join(', ') || 'Core Landing / MVP';
  const summary = `${title} (${config.platform}) | Est: $${metrics.aiSprintCost} / ${metrics.aiSprintDays}d | Modules: ${featureNames}`;

  const url = new URL('https://vladsivenkov.com');
  url.searchParams.set('topic', 'ai-mvp');
  url.searchParams.set('addons', summary);
  return url.toString();
}

export function buildShareableUrl(config: ScopeConfig): string {
  const url = new URL(window.location.href.split('?')[0]);
  if (config.projectName.trim()) url.searchParams.set('p', config.projectName.trim());
  if (config.tagline.trim()) url.searchParams.set('t', config.tagline.trim());
  url.searchParams.set('plat', config.platform);
  url.searchParams.set('tier', config.designTier);
  url.searchParams.set('reg', config.region);
  if (config.selectedFeatures.length > 0) {
    url.searchParams.set('f', config.selectedFeatures.map((f) => f.id).join(','));
  }
  return url.toString();
}
