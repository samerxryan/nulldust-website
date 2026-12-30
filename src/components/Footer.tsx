import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { RabbitIcon } from './BrandLogo';

const FOOTER_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Screenshots', href: '#screenshots' },
  { label: 'Download', href: '#download' },
  { label: 'Developer', href: '#developer' },
];

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#090A0E] py-12">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          {/* Brand & Tagline */}
          <div>
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 font-display text-base font-semibold tracking-tight text-white focus-visible:outline-2 focus-visible:outline-[#8B7CFF]"
            >
              <RabbitIcon className="h-7 w-7" />
              <span>{SITE_CONFIG.app.name}</span>
            </a>
            <p className="mt-2 text-sm text-[#9CA3AF]">{SITE_CONFIG.app.tagline}</p>
          </div>

          {/* Quick Navigation & GitHub Link */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#A1A1AA]"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-[#8B7CFF] whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
            <a
              href={SITE_CONFIG.app.githubRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#D4D4D8] transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-[#8B7CFF] whitespace-nowrap shrink-0"
            >
              <span>GitHub Repository</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-white/[0.07] pt-6 text-xs text-[#71758A] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {SITE_CONFIG.developer.name}. Built for {SITE_CONFIG.app.name} v
            {SITE_CONFIG.app.version}.
          </p>
          <p className="font-mono">{SITE_CONFIG.app.licenseNote}</p>
        </div>
      </div>
    </footer>
  );
};
