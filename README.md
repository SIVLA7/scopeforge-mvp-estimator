# >_ ScopeForge — AI MVP Scope, Architecture & PRD Estimator

**Turn a rough startup idea into a structured technical PRD, system architecture stack, database schema, and realistic sprint estimate in 60 seconds.**

**[🚀 Launch Live Demo](https://github.com/SIVLA7)** &nbsp;•&nbsp; **[🌐 Author Portfolio](https://vladsivenkov.com)** &nbsp;•&nbsp; **[⚡ Built with React 19 + TypeScript]**


---

## 🎯 Product Context & Problem
Early-stage founders often spend weeks in back-and-forth discovery calls just to understand what modules their MVP needs, how long development will take, and what database/API structure lies underneath.

**ScopeForge** bridges product discovery and technical scoping in real time:
- **1-Click Startup Presets:** Load realistic product blueprints (*AI SaaS Copilot*, *Telemedicine Portal*, *FinOps AI Monitor*) or configure custom modules from scratch.
- **US vs. EU Agency Benchmark:** Dynamically compare traditional agency timelines & budgets (`$120/hr` US vs. `$85/hr` EU) against an AI-First Product & UX Lead sprint.
- **Live Architecture & Schema Generator:** Automatically maps selected features into a recommended tech stack graph, core database tables, and REST/Edge endpoints.
- **Instant Markdown PRD & Shareable URLs:** Export a clean `.md` Product Requirements Document, copy it for Cursor/Claude/Notion, or generate a shareable URL preserving the exact configuration state.

---

## 🛠 Tech Stack & Architecture
- **Core:** React 19, TypeScript (`strict` mode), Vite
- **Styling:** Tailwind CSS v4 with custom architectural dark theme (`#060709` / `#0C0D11` / `#FFD600`) & `JetBrains Mono`
- **Icons:** Lucide React
- **State & Persistence:** Deterministic calculation engine (`src/utils/prdGenerator.ts`) + URL query state serialization (`?p=...&plat=...&tier=...&reg=...&f=...`)

```text
src/
├── components/
│   ├── ConfiguratorPanel.tsx   # Presets, fidelity tiers & functional module matrix
│   └── OutputPanel.tsx         # US/EU ROI cards, stack graph, PRD terminal & roadmap
├── data/
│   └── mvpData.ts              # Feature weights, DB tables, API endpoints & presets
├── utils/
│   └── prdGenerator.ts         # Cost/timeline engine, Markdown compiler & URL serializer
├── App.tsx                     # Workspace layout, URL hydration & mobile sticky bar
└── index.css                   # Custom animations, scrollbars & micro-interactions
```

---

## 🚀 Local Development

```bash
# Install dependencies
npm install

# Run local dev server
npm run dev

# Build production bundle
npm run build
```

---

## 👤 Author
**Vladislav Sivenkov** — AI-First Product & UX Lead | IT Project Manager  
- Website: [vladsivenkov.com](https://vladsivenkov.com)  
- Telegram: [@sivla7](https://t.me/@sivla7)
