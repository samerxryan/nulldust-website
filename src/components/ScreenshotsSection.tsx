import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

export const ScreenshotsSection: React.FC = () => {
  const screenshots = SITE_CONFIG.screenshots;
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});

  const current = screenshots[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? screenshots.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === screenshots.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev === 0 ? screenshots.length - 1 : prev - 1));
      }
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === screenshots.length - 1 ? 0 : prev + 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen, screenshots.length]);

  const markFailed = (id: string) => {
    setFailedIds((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="screenshots"
      aria-labelledby="screenshots-heading"
      className="border-b border-white/[0.07] py-16 sm:py-24 canvas-dots"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#A599FF]">Inside the App</p>
            <h2
              id="screenshots-heading"
              className="mt-2.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance"
            >
              Real captures from NullDust v{SITE_CONFIG.app.version}.
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#A1A1AA]">
              Explore the native desktop interface — from the one-click Smart Scan overview to
              interactive disk bubbles and safety-labeled cleanup lists.
            </p>
          </div>

          {/* Interactive screen switcher tabs */}
          <div
            role="tablist"
            aria-label="NullDust application screens"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#12141B] p-1 self-start"
          >
            {screenshots.map((shot, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={shot.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`screenshot-panel-${shot.id}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#8B7CFF] ${
                    selected
                      ? 'bg-[#8B7CFF] text-[#0B0C10] font-semibold'
                      : 'text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  {shot.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Showcase Frame */}
        <div
          id={`screenshot-panel-${current.id}`}
          role="tabpanel"
          className="mt-8"
        >
          <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#101218]">
            {/* Subtle top toolbar with screen label & zoom button */}
            <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#141720] px-4 py-2.5">
              <span className="font-mono text-xs text-[#9CA3AF] truncate">
                {current.windowLabel}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous screenshot"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#A1A1AA] transition-colors duration-150 hover:bg-white/8 hover:text-white focus-visible:outline-2 focus-visible:outline-[#8B7CFF]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next screenshot"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#A1A1AA] transition-colors duration-150 hover:bg-white/8 hover:text-white focus-visible:outline-2 focus-visible:outline-[#8B7CFF]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label={`Inspect ${current.title} screenshot in full resolution`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-[#D4D4D8] transition-colors duration-150 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-[#8B7CFF] whitespace-nowrap shrink-0"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Full size</span>
                </button>
              </div>
            </div>

            {/* Real Screenshot Image */}
            {!failedIds[current.id] ? (
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label={`Enlarge ${current.title} screenshot`}
                className="group relative block w-full cursor-zoom-in text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#8B7CFF]"
              >
                <img
                  src={current.src}
                  alt={current.alt}
                  referrerPolicy="no-referrer"
                  onError={() => markFailed(current.id)}
                  className="block w-full h-auto"
                />
              </button>
            ) : (
              <div className="flex aspect-[16/10] w-full flex-col items-center justify-center bg-[#13151C] p-8 text-center">
                <p className="font-mono text-xs text-[#A599FF]">Screenshot Placeholder</p>
                <p className="mt-2 font-display text-lg font-semibold text-white">
                  {current.title}
                </p>
                <p className="mt-2 max-w-md text-sm text-[#9CA3AF]">{current.caption}</p>
              </div>
            )}
          </div>

          {/* Caption for active screenshot */}
          <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between px-1">
            <div>
              <h3 className="font-display text-base font-semibold text-white">
                {current.title}
              </h3>
              <p className="mt-1 max-w-3xl text-sm leading-relaxed text-[#B4B6C2]">
                {current.caption}
              </p>
            </div>
            <span className="font-mono text-xs text-[#71758A] tabular-nums shrink-0">
              {activeIndex + 1} / {screenshots.length}
            </span>
          </div>
        </div>

        {/* 4-Screen Thumbnail Gallery Strip */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {screenshots.map((shot, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <button
                key={shot.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`group flex flex-col overflow-hidden rounded-xl border text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#8B7CFF] ${
                  isCurrent
                    ? 'border-[#8B7CFF] bg-[#161923]'
                    : 'border-white/[0.08] bg-[#11131A] hover:border-white/20'
                }`}
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#0D0F14]">
                  {!failedIds[shot.id] ? (
                    <img
                      src={shot.src}
                      alt={shot.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() => markFailed(shot.id)}
                      className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center p-4 text-center text-xs text-[#9CA3AF]">
                      {shot.title}
                    </div>
                  )}
                </div>
                <div className="p-3.5">
                  <p className="font-display text-xs font-semibold text-white">
                    {shot.title}
                  </p>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#9CA3AF]">
                    {shot.caption}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Full-Resolution Lightbox Modal (triggered strictly on user click) */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${current.title} full-resolution preview`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-8 backdrop-blur-sm"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-6xl overflow-hidden rounded-2xl border border-white/15 bg-[#101218]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-[#151821] px-4 py-3">
              <div>
                <p className="font-display text-sm font-semibold text-white">
                  {current.title}
                </p>
                <p className="text-xs text-[#A1A1AA]">{current.caption}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close full-resolution preview"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-[#D4D4D8] transition-colors duration-150 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-[#8B7CFF] shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-[80vh] overflow-auto bg-[#0B0C10] p-2 sm:p-4">
              <img
                src={current.src}
                alt={current.alt}
                referrerPolicy="no-referrer"
                className="mx-auto block max-h-[75vh] w-auto rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
