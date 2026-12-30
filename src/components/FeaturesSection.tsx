import React, { useState } from 'react';
import {
  AlertTriangle,
  AppWindow,
  CheckCircle2,
  CircleDot,
  Copy,
  Eye,
  FileSearch,
  Gauge,
  MessageSquare,
  ScanSearch,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import { FeatureCategory, FeatureItem, SITE_CONFIG } from '../config/siteConfig';

const FILTER_TABS: { id: FeatureCategory; label: string }[] = [
  { id: 'all', label: 'All 10 Modules' },
  { id: 'cleaning', label: 'Cleaning & Disk' },
  { id: 'system', label: 'Protection & Speed' },
  { id: 'personalization', label: 'Assistant & Appearance' },
];

const renderFeatureIcon = (iconName: FeatureItem['iconName']) => {
  const iconClass = 'h-5 w-5 text-[#A599FF] shrink-0';
  switch (iconName) {
    case 'scan':
      return <ScanSearch className={iconClass} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={iconClass} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={iconClass} aria-hidden="true" />;
    case 'gauge':
      return <Gauge className={iconClass} aria-hidden="true" />;
    case 'grid':
      return <AppWindow className={iconClass} aria-hidden="true" />;
    case 'bubbles':
      return <CircleDot className={iconClass} aria-hidden="true" />;
    case 'fileSearch':
      return <FileSearch className={iconClass} aria-hidden="true" />;
    case 'copy':
      return <Copy className={iconClass} aria-hidden="true" />;
    case 'messageSquare':
      return <MessageSquare className={iconClass} aria-hidden="true" />;
    case 'sliders':
      return <SlidersHorizontal className={iconClass} aria-hidden="true" />;
  }
};

const renderSafetyIcon = (label: string) => {
  if (label === 'Safe') {
    return <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" aria-hidden="true" />;
  }
  if (label === 'Review') {
    return <Eye className="h-3.5 w-3.5 text-amber-300 shrink-0" aria-hidden="true" />;
  }
  return <AlertTriangle className="h-3.5 w-3.5 text-rose-400 shrink-0" aria-hidden="true" />;
};

export const FeaturesSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<FeatureCategory>('all');

  const visibleFeatures =
    activeCategory === 'all'
      ? SITE_CONFIG.features
      : SITE_CONFIG.features.filter((f) => f.category === activeCategory);

  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="border-b border-white/[0.07] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#A599FF]">Capabilities</p>
            <h2
              id="features-heading"
              className="mt-2.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance"
            >
              Ten focused tools for reclaiming storage and keeping your OS lean.
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#A1A1AA]">
              Every module surfaces real system paths, byte sizes and risk classifications so you
              know what is happening before a single byte is removed.
            </p>
          </div>

          {/* Interactive segmented filter control */}
          <div
            role="group"
            aria-label="Filter features by category"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#12141B] p-1 self-start"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCategory(tab.id)}
                  aria-pressed={isSelected}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#8B7CFF] ${
                    isSelected
                      ? 'bg-[#8B7CFF] text-[#0B0C10] font-semibold'
                      : 'text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6">
          {visibleFeatures.map((feature) => {
            // Give prominent spans to marquee tools when viewing all modules
            const spanClass =
              activeCategory !== 'all'
                ? 'lg:col-span-3'
                : feature.id === 'cleanup' || feature.id === 'smart-scan'
                  ? 'lg:col-span-3'
                  : feature.spotlight
                    ? 'lg:col-span-2'
                    : 'lg:col-span-3';

            return (
              <article
                key={feature.id}
                className={`${spanClass} flex flex-col justify-between rounded-2xl border p-6 transition-colors duration-150 ${
                  feature.spotlight
                    ? 'border-white/12 bg-[#14161F] hover:border-[#8B7CFF]/40'
                    : 'border-white/[0.07] bg-[#11131A]/80 hover:border-white/15'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#8B7CFF]/12">
                      {renderFeatureIcon(feature.iconName)}
                    </div>
                    <span className="font-mono text-xs text-[#71758A] tabular-nums">
                      {feature.number} {feature.spotlight ? '· Core Module' : '· Utility'}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-semibold tracking-tight text-white">
                    {feature.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#A7AAB8]">
                    {feature.description}
                  </p>
                </div>

                {/* Explicit Safety Classification breakdown for Cleanup (icon + text, no nested bordered card) */}
                {feature.safetyNotes && (
                  <div className="mt-5 border-t border-white/[0.07] pt-4 space-y-2">
                    <p className="font-mono text-xs text-[#8E92A4]">
                      Safety labels shown before removal:
                    </p>
                    <ul className="space-y-1.5 text-xs text-[#D4D4D8]">
                      {feature.safetyNotes.map((note) => (
                        <li key={note.label} className="flex items-start gap-2">
                          <span className="mt-0.5">{renderSafetyIcon(note.label)}</span>
                          <span>
                            <strong className="font-semibold text-white">{note.label}:</strong>{' '}
                            <span className="text-[#A1A1AA]">{note.detail}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
