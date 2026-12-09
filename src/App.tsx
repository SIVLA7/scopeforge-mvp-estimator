import { useMemo, useState } from 'react';
import { ArrowLeft, GitBranch, RotateCcw, ArrowDown } from 'lucide-react';
import {
  FEATURE_MODULES,
  PRESET_TEMPLATES,
  type DesignTier,
  type PlatformType,
  type PresetTemplate,
} from './data/mvpData';
import { calculateMetrics, type AgencyRegion } from './utils/prdGenerator';
import { ConfiguratorPanel } from './components/ConfiguratorPanel';
import { OutputPanel } from './components/OutputPanel';

function getInitialStateFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const defaultPreset = PRESET_TEMPLATES[0];

  const validPlatforms: PlatformType[] = ['Web SaaS', 'Mobile PWA', 'B2B2C Portal', 'AI Chrome Ext'];
  const validTiers: DesignTier[] = ['lean', 'system', 'investor'];

  const platParam = params.get('plat') as PlatformType | null;
  const tierParam = params.get('tier') as DesignTier | null;
  const regParam = params.get('reg') as AgencyRegion | null;
  const fParam = params.get('f');

  const validIds = FEATURE_MODULES.map((m) => m.id);
  const parsedFeatures = fParam
    ? fParam.split(',').filter((id) => validIds.includes(id))
    : null;

  return {
    projectName: params.get('p') ?? defaultPreset.projectName,
    tagline: params.get('t') ?? defaultPreset.tagline,
    platform: platParam && validPlatforms.includes(platParam) ? platParam : defaultPreset.platform,
    designTier: tierParam && validTiers.includes(tierParam) ? tierParam : defaultPreset.designTier,
    region: regParam === 'EU' || regParam === 'US' ? regParam : ('US' as AgencyRegion),
    selectedIds: parsedFeatures && parsedFeatures.length > 0 ? parsedFeatures : defaultPreset.selectedFeatureIds,
  };
}

export function App() {
  const initial = useMemo(() => getInitialStateFromUrl(), []);

  const [projectName, setProjectName] = useState<string>(initial.projectName);
  const [tagline, setTagline] = useState<string>(initial.tagline);
  const [platform, setPlatform] = useState<PlatformType>(initial.platform);
  const [designTier, setDesignTier] = useState<DesignTier>(initial.designTier);
  const [region, setRegion] = useState<AgencyRegion>(initial.region);
  const [selectedIds, setSelectedIds] = useState<string[]>(initial.selectedIds);

  const handleToggleFeature = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleApplyPreset = (preset: PresetTemplate) => {
    setProjectName(preset.projectName);
    setTagline(preset.tagline);
    setPlatform(preset.platform);
    setDesignTier(preset.designTier);
    setSelectedIds(preset.selectedFeatureIds);
    window.history.replaceState({}, '', window.location.pathname);
  };

  const handleReset = () => {
    setProjectName('');
    setTagline('');
    setPlatform('Web SaaS');
    setDesignTier('lean');
    setRegion('US');
    setSelectedIds(['auth-rbac', 'core-dashboard']);
    window.history.replaceState({}, '', window.location.pathname);
  };

  const selectedFeatures = useMemo(
    () => FEATURE_MODULES.filter((f) => selectedIds.includes(f.id)),
    [selectedIds]
  );

  const metrics = useMemo(
    () =>
      calculateMetrics({
        projectName,
        tagline,
        platform,
        designTier,
        selectedFeatures,
        region,
      }),
    [projectName, tagline, platform, designTier, selectedFeatures, region]
  );

  const scrollToEstimate = () => {
    const el = document.getElementById('output-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#060709] text-[#F4F5F7] pb-24 lg:pb-16">
      {/* Top Navigation Bar */}
      <header className="border-b border-white/10 bg-[#060709]/90 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-8 h-8 bg-[#FFD600] text-black flex items-center justify-center font-mono font-extrabold text-sm tracking-tighter select-none flex-shrink-0">
              <span>&gt;</span>
              <span className="animate-terminal-cursor">_</span>
            </div>
            <div className="min-w-0">
              <div className="text-sm font-extrabold tracking-tight text-white flex items-center gap-2">
                <span>ScopeForge</span>
                <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 bg-white/10 text-[#FFD600]">
                  v1.0
                </span>
              </div>
              <p className="text-[11px] text-zinc-400 hidden sm:block truncate">
                AI MVP Scope, Architecture &amp; PRD Estimator
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            <button
              type="button"
              onClick={handleReset}
              className="text-xs font-mono text-zinc-400 hover:text-white px-2.5 py-1.5 border border-white/10 hover:border-white/25 flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Reset configuration"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset</span>
            </button>

            <a
              href="https://github.com/SIVLA7?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono text-zinc-300 hover:text-[#FFD600] px-2.5 sm:px-3 py-1.5 border border-white/10 hover:border-[#FFD600]/50 flex items-center gap-1.5 transition-colors"
            >
              <GitBranch className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">GitHub</span>
            </a>

            <a
              href="https://vladsivenkov.com/projects.html"
              className="text-xs font-semibold bg-white/5 hover:bg-white/10 text-white px-2.5 sm:px-3 py-1.5 border border-white/15 flex items-center gap-1.5 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#FFD600]" />
              <span>Portfolio</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 sm:pt-10">
        <div className="max-w-3xl mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-[#FFD600] mb-3">
            <span className="w-2 h-2 bg-[#FFD600]" />
            <span>Built by Vladislav Sivenkov — AI-First Product &amp; UX Lead</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
            Turn Your Startup Idea Into a Technical PRD &amp; Sprint Estimate in 60 Seconds
          </h1>
          <p className="text-sm sm:text-base text-zinc-400 mt-3 leading-relaxed">
            Configure your core product modules below to generate a live system architecture,
            database schema, agency vs. AI-sprint budget breakdown, and an exportable Markdown PRD.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <ConfiguratorPanel
              projectName={projectName}
              setProjectName={setProjectName}
              tagline={tagline}
              setTagline={setTagline}
              platform={platform}
              setPlatform={setPlatform}
              designTier={designTier}
              setDesignTier={setDesignTier}
              selectedIds={selectedIds}
              onToggleFeature={handleToggleFeature}
              onApplyPreset={handleApplyPreset}
            />
          </div>

          <div id="output-section" className="lg:col-span-5">
            <OutputPanel
              config={{
                projectName,
                tagline,
                platform,
                designTier,
                selectedFeatures,
                region,
              }}
              metrics={metrics}
              onChangeRegion={setRegion}
            />
          </div>
        </div>
      </main>

      {/* Mobile Sticky Summary Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 bg-[#0C0D11]/95 backdrop-blur-md border-t border-[#FFD600]/40 px-4 py-3 z-50 flex items-center justify-between gap-4">
        <div>
          <div className="text-[10px] font-mono uppercase text-zinc-400">
            AI Sprint ({region} Benchmark)
          </div>
          <div className="text-base font-extrabold text-white font-mono">
            ${metrics.aiSprintCost.toLocaleString()}{' '}
            <span className="text-xs font-normal text-[#FFD600]">/ {metrics.aiSprintDays}d</span>
          </div>
        </div>

        <button
          type="button"
          onClick={scrollToEstimate}
          className="bg-[#FFD600] text-black font-extrabold text-xs uppercase tracking-wider px-4 py-2.5 flex items-center gap-1.5"
        >
          <span>View PRD</span>
          <ArrowDown className="w-3.5 h-3.5 stroke-[2.5]" />
        </button>
      </div>
    </div>
  );
}

export default App;
