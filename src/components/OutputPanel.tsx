import React, { useState } from 'react';
import {
  Copy,
  Check,
  Download,
  Share2,
  ArrowUpRight,
  Server,
  Database,
  FileCode2,
  Zap,
  CalendarRange,
} from 'lucide-react';
import type { AgencyRegion, ScopeConfig, ScopeMetrics } from '../utils/prdGenerator';
import {
  buildShareableUrl,
  buildVladContactUrl,
  generateMarkdownPRD,
} from '../utils/prdGenerator';

interface OutputPanelProps {
  config: ScopeConfig;
  metrics: ScopeMetrics;
  onChangeRegion: (region: AgencyRegion) => void;
}

export const OutputPanel: React.FC<OutputPanelProps> = ({
  config,
  metrics,
  onChangeRegion,
}) => {
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);
  const [activeTab, setActiveTab] = useState<'prd' | 'schema'>('prd');

  const markdownPRD = generateMarkdownPRD(config, metrics);
  const contactUrl = buildVladContactUrl(config, metrics);

  const handleCopyMarkdown = async () => {
    await navigator.clipboard.writeText(markdownPRD);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShareLink = async () => {
    const shareUrl = buildShareableUrl(config);
    window.history.replaceState({}, '', shareUrl);
    await navigator.clipboard.writeText(shareUrl);
    setShared(true);
    setTimeout(() => setShared(false), 2200);
  };

  const handleDownloadMarkdown = () => {
    const slug = (config.projectName || 'mvp-scope')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const blob = new Blob([markdownPRD], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${slug || 'scopeforge'}-prd.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 lg:sticky lg:top-6">
      {/* 1. ROI & Velocity Comparison Card */}
      <section className="bg-[#0C0D11] border border-[#FFD600]/40 p-5 sm:p-6 relative overflow-hidden">
        <div className="flex items-center justify-between gap-2 flex-wrap mb-4">
          <span className="text-[11px] font-extrabold tracking-[0.18em] uppercase text-[#FFD600] flex items-center gap-2">
            <Zap className="w-3.5 h-3.5" />
            Live Sprint Estimate
          </span>

          {/* US / EU Agency Benchmark Switcher */}
          <div className="inline-flex border border-white/15 bg-[#060709] p-0.5">
            {(['US', 'EU'] as AgencyRegion[]).map((reg) => {
              const isActive = config.region === reg;
              return (
                <button
                  key={reg}
                  type="button"
                  onClick={() => onChangeRegion(reg)}
                  className={`px-2.5 py-1 text-[10px] font-mono font-bold uppercase transition-all duration-300 active:scale-95 cursor-pointer ${
                    isActive
                      ? 'bg-[#FFD600] text-black shadow-[0_0_14px_rgba(255,214,0,0.45)]'
                      : 'text-zinc-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {reg} {reg === 'US' ? '$120/h' : '$85/h'}
                </button>

              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          {/* Traditional Agency */}
          <div className="bg-[#060709] border border-white/10 p-4">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono uppercase text-zinc-500">
                {config.region} Agency
              </span>
              <span className="text-[10px] font-mono text-zinc-600">
                ${metrics.agencyHourlyRate}/hr
              </span>
            </div>
            <div className="text-xl sm:text-2xl font-bold text-zinc-400 line-through decoration-zinc-600 mt-1.5 font-mono">
              ${metrics.agencyCost.toLocaleString()}
            </div>
            <div className="text-xs text-zinc-500 mt-1 font-mono">
              ~{metrics.agencyWeeks} weeks delivery
            </div>
          </div>

          {/* AI-First Lead */}
          <div className="bg-[#FFD600]/[0.07] border border-[#FFD600] p-4">
            <div className="flex items-center justify-between gap-1">
              <span className="text-[11px] font-mono uppercase text-[#FFD600] font-bold">
                AI-First Sprint
              </span>
              <span className="text-[10px] font-mono bg-[#FFD600] text-black px-1.5 py-0.5 font-extrabold">
                -{metrics.savingsPercent}%
              </span>
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-white mt-1 font-mono">
              ${metrics.aiSprintCost.toLocaleString()}
            </div>
            <div className="text-xs text-[#FFD600] mt-1 font-mono font-semibold">
              {metrics.aiSprintDays} days to live launch
            </div>
          </div>
        </div>

        {/* Direct Conversion CTA */}
        <a
          href={contactUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-vlad-accent mt-5 w-full font-extrabold text-xs uppercase tracking-[0.14em] py-3.5 px-5 flex items-center justify-center gap-2"
        >
          <span>Build This MVP With Vlad</span>
          <ArrowUpRight className="btn-arrow-diag w-4 h-4 stroke-[2.5]" />
        </a>
      </section>




      {/* 2. Live System Stack Graph */}
      <section className="bg-[#0C0D11] border border-white/10 p-6">
        <div className="flex items-center justify-between mb-4">
          <span className="text-[11px] font-extrabold tracking-[0.18em] uppercase text-[#FFD600] flex items-center gap-2">
            <Server className="w-3.5 h-3.5" />
            Recommended Architecture Stack
          </span>
          <span className="text-[11px] font-mono text-zinc-500">
            {metrics.stackNodes.length} layers
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {metrics.stackNodes.map((node, idx) => (
            <React.Fragment key={node}>
              <div className="bg-[#060709] border border-white/15 px-3 py-1.5 text-xs font-mono text-zinc-200 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#FFD600]" />
                {node}
              </div>
              {idx < metrics.stackNodes.length - 1 && (
                <span className="text-zinc-600 font-mono text-xs">→</span>
              )}
            </React.Fragment>
          ))}
        </div>
      </section>

                {/* 3. Live PRD & Database Schema Terminal */}
      <section className="bg-[#0C0D11] border border-white/10">
        {/* Terminal Header & Tabs */}
        <div className="border-b border-white/10 px-4 py-3 flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setActiveTab('prd')}
              className={`px-3 py-1.5 text-xs font-mono font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                activeTab === 'prd'
                  ? 'bg-[#FFD600] text-black'
                  : 'text-zinc-400 hover:text-white bg-white/5'
              }`}
            >
              <FileCode2 className="w-3.5 h-3.5" />
              PRD.md
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('schema')}
              className={`px-3 py-1.5 text-xs font-mono font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                activeTab === 'schema'
                  ? 'bg-[#FFD600] text-black'
                  : 'text-zinc-400 hover:text-white bg-white/5'
              }`}
            >
              <Database className="w-3.5 h-3.5" />
              DB &amp; API ({metrics.dbTables.length})
            </button>
          </div>

                    <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={handleShareLink}
              className="px-2.5 py-1.5 text-xs font-mono border border-white/15 bg-[#060709] hover:border-[#FFD600] text-zinc-200 flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Copy shareable link with this configuration"
            >
              {shared ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#FFD600]" />
                  <span className="text-[#FFD600]">Link Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Share</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleCopyMarkdown}
              className="px-2.5 py-1.5 text-xs font-mono border border-white/15 bg-[#060709] hover:border-[#FFD600] text-zinc-200 flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#FFD600]" />
                  <span className="text-[#FFD600]">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleDownloadMarkdown}
              className="px-2.5 py-1.5 text-xs font-mono border border-white/15 bg-[#060709] hover:border-[#FFD600] text-zinc-200 flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Download PRD as Markdown file"
            >
              <Download className="w-3.5 h-3.5" />
              <span>.MD</span>
            </button>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'prd' ? (
          <div className="p-4 max-h-[380px] overflow-y-auto bg-[#060709]/80">
            <pre className="text-xs text-zinc-300 whitespace-pre-wrap leading-relaxed font-mono">
              {markdownPRD}
            </pre>
          </div>
        ) : (
          <div className="p-5 space-y-5 bg-[#060709]/80">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 mb-2.5">
                Core Database Tables
              </div>
              <div className="flex flex-wrap gap-2">
                {metrics.dbTables.map((table) => (
                  <span
                    key={table}
                    className="px-2.5 py-1 text-xs font-mono bg-[#0C0D11] border border-white/10 text-[#FFD600]"
                  >
                    {table}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 mb-2.5">
                Generated REST / Edge Endpoints
              </div>
              <div className="space-y-1.5">
                {metrics.apiEndpoints.map((ep) => (
                  <div
                    key={ep}
                    className="px-3 py-1.5 text-xs font-mono bg-[#0C0D11] border border-white/5 text-zinc-300"
                  >
                    {ep}
                  </div>
                ))}
                
              </div>
            </div>
          </div>
        )}
      </section>
    
          {/* 4. Visual Sprint Delivery Roadmap */}
      <section className="bg-[#0C0D11] border border-white/10 p-6">
        <div className="flex items-center justify-between mb-4">
          <span className="text-[11px] font-extrabold tracking-[0.18em] uppercase text-[#FFD600] flex items-center gap-2">
            <CalendarRange className="w-3.5 h-3.5" />
            Sprint Delivery Roadmap
          </span>
          <span className="text-[11px] font-mono text-zinc-400">
            {metrics.aiSprintDays} Days Total
          </span>
        </div>

        <div className="space-y-3">
          {[
            {
              phase: '01. Discovery & UX Flows',
              days: 'Days 1–2',
              width: '25%',
              desc: 'Architecture, user journeys & schema',
            },
            {
              phase: '02. UI System & Core Build',
              days: `Days 3–${Math.max(4, Math.floor(metrics.aiSprintDays * 0.65))}`,
              width: '45%',
              desc: 'Figma tokens + React/TS frontend',
            },
            {
              phase: '03. Integrations, QA & Launch',
              days: `Days ${Math.max(5, Math.floor(metrics.aiSprintDays * 0.65) + 1)}–${metrics.aiSprintDays}`,
              width: '30%',
              desc: 'API wiring, SEO & production deploy',
            },
          ].map((step, i) => (
            <div key={step.phase} className="bg-[#060709] border border-white/10 p-3">
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-bold text-white">{step.phase}</span>
                <span className="font-mono text-[#FFD600] font-semibold">{step.days}</span>
              </div>
              <div className="w-full h-1.5 bg-white/5 overflow-hidden mb-1.5">
                <div
                  className="h-full bg-[#FFD600] transition-all duration-500"
                  style={{
                    width: step.width,
                    marginLeft: i === 1 ? '25%' : i === 2 ? '70%' : '0%',
                  }}
                />
              </div>
              <p className="text-[11px] text-zinc-500">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
