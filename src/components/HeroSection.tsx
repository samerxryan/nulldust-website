import React, { useState } from 'react';
import { ArrowDownToLine, Images, Layers } from 'lucide-react';
import { CanvasMode, SITE_CONFIG } from '../config/siteConfig';
import { FullBrandLogo } from './BrandLogo';

interface HeroSectionProps {
  canvasMode: CanvasMode;
  onCanvasModeChange: (mode: CanvasMode) => void;
}

const CANVAS_OPTIONS: { id: CanvasMode; label: string }[] = [
  { id: 'mist', label: 'Mist' },
  { id: 'grid', label: 'Grid' },
  { id: 'dots', label: 'Dots' },
  { id: 'grain', label: 'Grain' },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  canvasMode,
  onCanvasModeChange,
}) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const heroScreenshot = SITE_CONFIG.screenshots[0];

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/[0.07] pt-10 pb-16 sm:pt-14 sm:pb-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Centered proposition header */}
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <div className="mb-5">
            <FullBrandLogo className="h-20 sm:h-24 md:h-28 w-auto" />
          </div>

          {/* Unboxed technical metadata line (Zero-Pill discipline) */}
          <div
            aria-label="Release specifications"
            className="mb-5 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 font-mono text-xs tracking-wide text-[#A1A1AA]"
          >
            {SITE_CONFIG.app.heroSpecs.map((spec, index) => (
              <React.Fragment key={spec}>
                <span>{spec}</span>
                {index < SITE_CONFIG.app.heroSpecs.length - 1 && (
                  <span aria-hidden="true" className="text-white/25">
                    ·
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>

          <h1 className="font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-bold leading-[1.12] tracking-tight text-white text-balance">
            {SITE_CONFIG.app.tagline}
          </h1>

          <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#B4B6C2] tracking-[0.01em]">
            {SITE_CONFIG.app.subtitle}
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full sm:w-auto">
            <a
              href={SITE_CONFIG.installer.downloadUrl}
              download={SITE_CONFIG.installer.fileName}
              className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl bg-[#8B7CFF] px-6 py-3 text-sm sm:text-base font-semibold text-[#0B0C10] transition-all duration-150 hover:bg-[#9E91FF] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B7CFF] whitespace-nowrap shrink-0"
            >
              <ArrowDownToLine className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{SITE_CONFIG.installer.ctaLabel}</span>
            </a>

            <a
              href="#screenshots"
              className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-white/12 bg-[#13151C] px-5 py-3 text-sm sm:text-base font-medium text-[#E4E4E7] transition-colors duration-150 hover:border-white/25 hover:bg-[#191C25] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B7CFF] whitespace-nowrap shrink-0"
            >
              <Images className="h-4 w-4 text-[#A1A1AA] shrink-0" aria-hidden="true" />
              <span>View screenshots</span>
            </a>
          </div>

          {/* Quiet installer technical note */}
          <p className="mt-3.5 font-mono text-xs text-[#8E92A4] tabular-nums">
            <span>{SITE_CONFIG.installer.fileName}</span>
            <span aria-hidden="true" className="mx-2 text-white/20">
              ·
            </span>
            <span>{SITE_CONFIG.installer.size}</span>
            <span aria-hidden="true" className="mx-2 text-white/20">
              ·
            </span>
            <span>{SITE_CONFIG.installer.platform}</span>
            <span aria-hidden="true" className="mx-2 text-white/20">
              ·
            </span>
            <a
              href="#features"
              className="text-[#B8B0FF] underline-offset-4 hover:underline"
            >
              See all 10 features
            </a>
          </p>
        </div>

        {/* Hero Desktop App Preview Showcase */}
        <div className="mt-12 sm:mt-14">
          {/* Interactive Canvas Texture Switcher — inspired by NullDust's own Appearance settings */}
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3 px-1">
            <span className="text-xs text-[#8E92A4]">
              Live preview — NullDust v{SITE_CONFIG.app.version} Smart Scan on Windows
            </span>
            <div className="flex items-center gap-2">
              <span className="hidden sm:inline-flex items-center gap-1.5 text-xs text-[#8E92A4]">
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Canvas background:</span>
              </span>
              <div
                role="group"
                aria-label="Preview NullDust canvas background style"
                className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-[#12141B] p-1"
              >
                {CANVAS_OPTIONS.map((opt) => {
                  const active = canvasMode === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onCanvasModeChange(opt.id)}
                      aria-pressed={active}
                      className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#8B7CFF] ${
                        active
                          ? 'bg-[#8B7CFF]/20 text-white'
                          : 'text-[#9CA3AF] hover:text-white'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Authentic App Screenshot Frame */}
          <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#11131A]">
            {!heroImgFailed ? (
              <img
                src={heroScreenshot.src}
                alt={heroScreenshot.alt}
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="block w-full h-auto object-cover"
              />
            ) : (
              <div className="flex aspect-[16/10] w-full flex-col items-center justify-center bg-[#13151C] p-8 text-center">
                <p className="font-display text-lg font-semibold text-white">
                  {heroScreenshot.title}
                </p>
                <p className="mt-2 max-w-md text-sm text-[#9CA3AF]">
                  {heroScreenshot.caption}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
