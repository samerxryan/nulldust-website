import React from 'react';
import { Lock, Milestone } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

export const TechAndRoadmapSection: React.FC = () => {
  const { techStack, roadmap } = SITE_CONFIG;

  return (
    <section
      id="architecture"
      aria-labelledby="architecture-heading"
      className="border-b border-white/[0.07] py-16 sm:py-24 canvas-grid"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Under the Hood Header */}
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-[#A599FF]">Under the Hood</p>
          <h2
            id="architecture-heading"
            className="mt-2.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance"
          >
            Engineered with Rust, Tauri v2 and strict security boundaries.
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#A1A1AA]">
            Desktop cleaners touch sensitive directories. NullDust is architected around narrow
            permissions, non-destructive defaults and local OS encryption.
          </p>
        </div>

        {/* 4-column Tech Stack Spec Row */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {techStack.specs.map((spec) => (
            <div
              key={spec.layer}
              className="rounded-2xl border border-white/[0.08] bg-[#11131A]/90 p-6"
            >
              <p className="font-mono text-xs text-[#8E92A4]">{spec.layer}</p>
              <h3 className="mt-2 font-display text-base font-semibold text-white">
                {spec.value}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                {spec.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Split: Safety & Privacy Guarantees + Upcoming Roadmap */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Safety & Privacy Architecture */}
          <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-white/10 bg-[#12141D] p-6 sm:p-8">
            <div>
              <div className="flex items-center gap-2.5 text-white">
                <Lock className="h-4 w-4 text-[#A599FF] shrink-0" aria-hidden="true" />
                <h3 className="font-display text-lg font-semibold">
                  Safety & Privacy Highlights
                </h3>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {techStack.safetyHighlights.map((item) => (
                  <div key={item.title}>
                    <h4 className="text-sm font-semibold text-white">{item.title}</h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-8 border-t border-white/[0.07] pt-4 text-xs text-[#7E8296]">
              {techStack.assetNote}
            </p>
          </div>

          {/* Roadmap */}
          <div className="lg:col-span-5 rounded-2xl border border-white/[0.08] bg-[#11131A] p-6 sm:p-8">
            <div className="flex items-center gap-2.5 text-white">
              <Milestone className="h-4 w-4 text-[#A599FF] shrink-0" aria-hidden="true" />
              <h3 className="font-display text-lg font-semibold">Roadmap</h3>
            </div>

            <ol className="mt-6 space-y-5">
              {roadmap.map((item, idx) => (
                <li
                  key={item.title}
                  className={idx > 0 ? 'border-t border-white/[0.06] pt-4' : ''}
                >
                  <p className="font-mono text-xs text-[#A599FF] tabular-nums">
                    0{idx + 1} · {item.phase}
                  </p>
                  <h4 className="mt-1 text-sm font-semibold text-white">{item.title}</h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#9CA3AF]">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};
