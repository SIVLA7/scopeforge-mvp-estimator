import React from 'react';
import { Sparkles, Layers, Cpu, Check } from 'lucide-react';
import {
  FEATURE_MODULES,
  PRESET_TEMPLATES,
  type DesignTier,
  type PlatformType,
  type PresetTemplate,
} from '../data/mvpData';

const PLATFORMS: PlatformType[] = ['Web SaaS', 'Mobile PWA', 'B2B2C Portal', 'AI Chrome Ext'];

const TIERS: { id: DesignTier; label: string; desc: string }[] = [
  { id: 'lean', label: 'Lean MVP', desc: 'Clean functional UI for rapid validation' },
  { id: 'system', label: 'Design System', desc: 'Custom tokens, components & responsive states' },
  { id: 'investor', label: 'Investor Demo', desc: 'High-polish animations & interactive flows' },
];

interface ConfiguratorPanelProps {
  projectName: string;
  setProjectName: (val: string) => void;
  tagline: string;
  setTagline: (val: string) => void;
  platform: PlatformType;
  setPlatform: (val: PlatformType) => void;
  designTier: DesignTier;
  setDesignTier: (val: DesignTier) => void;
  selectedIds: string[];
  onToggleFeature: (id: string) => void;
  onApplyPreset: (preset: PresetTemplate) => void;
}

export const ConfiguratorPanel: React.FC<ConfiguratorPanelProps> = ({
  projectName,
  setProjectName,
  tagline,
  setTagline,
  platform,
  setPlatform,
  designTier,
  setDesignTier,
  selectedIds,
  onToggleFeature,
  onApplyPreset,
}) => {
  const categories = ['Core', 'AI & Data', 'Monetization', 'Growth'] as const;

  return (
    <div className="space-y-8">
      {/* 1. Quick Presets */}
      <section className="bg-[#0C0D11] border border-white/10 p-6">
        <div className="flex items-center justify-between mb-4">
          <span className="text-[11px] font-extrabold tracking-[0.18em] uppercase text-[#FFD600] flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5" />
            01 / Quick Startup Presets
          </span>
          <span className="text-xs text-zinc-500 font-mono">1-Click Load</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {PRESET_TEMPLATES.map((preset) => {
            const isCurrent = projectName === preset.projectName;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => onApplyPreset(preset)}
                className={`text-left p-3.5 border transition-all cursor-pointer ${
                  isCurrent
                    ? 'border-[#FFD600] bg-[#FFD600]/10'
                    : 'border-white/10 bg-[#060709] hover:border-white/25'
                }`}
              >
                <span className="inline-block text-[10px] font-mono uppercase tracking-wider px-1.5 py-0.5 bg-white/5 text-[#FFD600] mb-2">
                  {preset.badge}
                </span>
                <div className="text-sm font-bold text-white leading-snug">{preset.title}</div>
                <div className="text-xs text-zinc-400 mt-1 truncate">{preset.projectName}</div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. Product Identity & Platform */}
      <section className="bg-[#0C0D11] border border-white/10 p-6 space-y-5">
        <span className="text-[11px] font-extrabold tracking-[0.18em] uppercase text-[#FFD600] flex items-center gap-2">
          <Layers className="w-3.5 h-3.5" />
          02 / Product Scope &amp; Fidelity
        </span>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
              Project / Startup Name
            </label>
            <input
              type="text"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              placeholder="e.g. NexusAI"
              className="w-full bg-[#060709] border border-white/10 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#FFD600] transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
              Target Platform
            </label>
            <div className="grid grid-cols-2 gap-2">
              {PLATFORMS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setPlatform(item)}
                  className={`px-3 py-2 text-xs font-semibold border transition-all cursor-pointer ${
                    platform === item
                      ? 'border-[#FFD600] bg-[#FFD600] text-black'
                      : 'border-white/10 bg-[#060709] text-zinc-300 hover:border-white/30'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
            Core Value Proposition (1-Liner)
          </label>
          <input
            type="text"
            value={tagline}
            onChange={(e) => setTagline(e.target.value)}
            placeholder="What problem does your MVP solve?"
            className="w-full bg-[#060709] border border-white/10 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#FFD600] transition-colors"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
            UX / UI Design Fidelity
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {TIERS.map((tier) => {
              const active = designTier === tier.id;
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setDesignTier(tier.id)}
                  className={`p-3.5 text-left border transition-all cursor-pointer ${
                    active
                      ? 'border-[#FFD600] bg-[#FFD600]/10'
                      : 'border-white/10 bg-[#060709] hover:border-white/25'
                  }`}
                >
                  <div className="text-xs font-bold text-white flex items-center justify-between">
                    <span>{tier.label}</span>
                    {active && <span className="w-2.5 h-2.5 bg-[#FFD600] inline-block animate-spin-square" />}
                  </div>
                  <p className="text-[11px] text-zinc-400 mt-1.5 leading-relaxed">{tier.desc}</p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Feature Modules Matrix */}
      <section className="bg-[#0C0D11] border border-white/10 p-6">
        <div className="flex items-center justify-between mb-5">
          <span className="text-[11px] font-extrabold tracking-[0.18em] uppercase text-[#FFD600] flex items-center gap-2">
            <Cpu className="w-3.5 h-3.5" />
            03 / Functional Architecture Modules
          </span>
          <span className="text-xs font-mono text-zinc-400">
            {selectedIds.length} / {FEATURE_MODULES.length} active
          </span>
        </div>

        <div className="space-y-6">
          {categories.map((cat) => {
            const items = FEATURE_MODULES.filter((f) => f.category === cat);
            return (
              <div key={cat}>
                <h4 className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 mb-3 border-b border-white/5 pb-1.5">
                  {cat}
                </h4>
                <div className="grid grid-cols-1 gap-2.5">
                  {items.map((feature) => {
                    const isSelected = selectedIds.includes(feature.id);
                    return (
                      <button
                        key={feature.id}
                        type="button"
                        onClick={() => onToggleFeature(feature.id)}
                        className={`w-full text-left p-4 border transition-all flex items-start justify-between gap-4 cursor-pointer ${
                          isSelected
                            ? 'border-[#FFD600]/70 bg-[#FFD600]/[0.06]'
                            : 'border-white/10 bg-[#060709] hover:border-white/25'
                        }`}
                      >
                        <div className="flex items-start gap-3.5">
                          <div
                            className={`mt-0.5 w-5 h-5 flex items-center justify-center border flex-shrink-0 transition-colors ${
                              isSelected
                                ? 'bg-[#FFD600] border-[#FFD600] text-black'
                                : 'border-white/25 bg-transparent'
                            }`}
                          >
                            {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </div>
                          <div>
                            <div className="text-sm font-bold text-white">{feature.name}</div>
                            <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                              {feature.description}
                            </p>
                          </div>
                        </div>

                        <div className="text-right flex-shrink-0 font-mono">
                          <div className="text-xs font-bold text-[#FFD600]">+${feature.priceImpact}</div>
                          <div className="text-[11px] text-zinc-500 mt-0.5">
                            +{feature.aiSprintDays}d
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
