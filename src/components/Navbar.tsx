import React, { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { RabbitIcon } from './BrandLogo';

const NAV_ITEMS = [
  { label: 'Features', href: '#features' },
  { label: 'Screenshots', href: '#screenshots' },
  { label: 'Download', href: '#download' },
  { label: 'Under the Hood', href: '#architecture' },
  { label: 'Developer', href: '#developer' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-white/[0.08] bg-[#0B0C10]/85 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6">
        {/* Zone 1: Single clean brand lockup */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 font-display text-base font-semibold tracking-tight text-white transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8B7CFF] whitespace-nowrap shrink-0"
        >
          <RabbitIcon className="h-7 w-7" />
          <span>{SITE_CONFIG.app.name}</span>
        </a>

        {/* Zone 2: 5 single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#A1A1AA]"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 transition-colors duration-150 hover:text-white after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-[#8B7CFF] after:transition-transform after:duration-150 hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8B7CFF] whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action (direct .exe download) + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={SITE_CONFIG.installer.downloadUrl}
            download={SITE_CONFIG.installer.fileName}
            className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-[#8B7CFF] px-4 py-2 text-xs font-semibold text-[#0B0C10] transition-all duration-150 hover:bg-[#9D90FF] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B7CFF] whitespace-nowrap shrink-0"
          >
            <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{SITE_CONFIG.installer.shortCtaLabel}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-[#D4D4D8] transition-colors duration-150 hover:bg-white/5 hover:text-white focus-visible:outline-2 focus-visible:outline-[#8B7CFF] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile collapsible navigation drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-panel"
          className="border-b border-white/10 bg-[#0F1117] px-4 py-4 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#D4D4D8] transition-colors duration-150 hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-3 pt-3 border-t border-white/10">
              <a
                href={SITE_CONFIG.installer.downloadUrl}
                download={SITE_CONFIG.installer.fileName}
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#8B7CFF] px-4 py-2.5 text-sm font-semibold text-[#0B0C10] transition-colors duration-150 hover:bg-[#9D90FF]"
              >
                <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{SITE_CONFIG.installer.ctaLabel}</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
