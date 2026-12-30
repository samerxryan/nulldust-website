import React from 'react';
import { SITE_CONFIG } from '../config/siteConfig';

export const PillarsSection: React.FC = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-white/[0.07] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Top split: Core value proposition */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs text-[#A599FF]">What is NullDust?</p>
            <h2
              id="about-heading"
              className="mt-2.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance"
            >
              Native Rust speed without Electron bloat or background nagging.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base leading-relaxed text-[#B4B6C2]">
              {SITE_CONFIG.app.positioning}
            </p>
          </div>
        </div>

        {/* Core statement callout (clean hairline border, no thick left stripe) */}
        <div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#12141B]/80 p-6 sm:p-8">
          <p className="max-w-4xl text-base sm:text-lg leading-relaxed text-[#E4E4E7]">
            {SITE_CONFIG.app.coreMessage}
          </p>
          <p className="mt-3 font-mono text-xs text-[#8E92A4]">
            {SITE_CONFIG.app.platformsSummary}
          </p>
        </div>

        {/* Four Pillars grid separated by hairline borders */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SITE_CONFIG.pillars.map((pillar) => (
            <article
              key={pillar.number}
              className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#12141B]/60 p-6 transition-colors duration-150 hover:border-white/15"
            >
              <div>
                <span className="font-mono text-xs font-medium text-[#A599FF] tabular-nums">
                  {pillar.number}.
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold tracking-tight text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                  {pillar.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
