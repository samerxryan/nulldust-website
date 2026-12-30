import React, { useState } from 'react';
import { ArrowUpRight, Mail } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

export const DeveloperSection: React.FC = () => {
  const [photoFailed, setPhotoFailed] = useState(false);
  const { developer } = SITE_CONFIG;

  return (
    <section
      id="developer"
      aria-labelledby="developer-heading"
      className="border-b border-white/[0.07] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="rounded-2xl border border-white/10 bg-[#12141C] p-6 sm:p-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center">
            {/* Developer Portrait */}
            <div className="md:col-span-4 lg:col-span-3">
              <div className="mx-auto max-w-[240px] md:max-w-none overflow-hidden rounded-2xl border border-white/12 bg-[#171A24] aspect-[4/5]">
                {!photoFailed ? (
                  <img
                    src={developer.photoSrc}
                    alt={`${developer.name} — ${developer.role}`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setPhotoFailed(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#191C28] to-[#101219] p-6 text-center">
                    <span className="font-display text-3xl font-bold text-[#A599FF]">
                      SN
                    </span>
                    <span className="mt-2 text-xs text-[#9CA3AF]">{developer.name}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Developer Bio & Social Links */}
            <div className="md:col-span-8 lg:col-span-9">
              <p className="font-mono text-xs text-[#A599FF]">About the Developer</p>
              <h2
                id="developer-heading"
                className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white"
              >
                {developer.name}
              </h2>
              <p className="mt-1.5 font-mono text-xs sm:text-sm text-[#B4B6C2]">
                {developer.role}
              </p>

              <p className="mt-5 max-w-3xl text-sm sm:text-base leading-relaxed text-[#D4D4D8]">
                {developer.bio}
              </p>

              {/* Contact & Profile Links */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={developer.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={developer.links.github}
                  aria-label={`Open ${developer.name} on GitHub (${developer.links.github})`}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-[#171A24] px-4 py-2.5 text-xs sm:text-sm font-medium text-white transition-colors duration-150 hover:border-white/25 hover:bg-[#1E2230] focus-visible:outline-2 focus-visible:outline-[#8B7CFF] whitespace-nowrap shrink-0"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#A1A1AA]" aria-hidden="true" />
                </a>

                <a
                  href={developer.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={developer.links.linkedin}
                  aria-label={`Open ${developer.name} on LinkedIn (${developer.links.linkedin})`}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-[#171A24] px-4 py-2.5 text-xs sm:text-sm font-medium text-white transition-colors duration-150 hover:border-white/25 hover:bg-[#1E2230] focus-visible:outline-2 focus-visible:outline-[#8B7CFF] whitespace-nowrap shrink-0"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#A1A1AA]" aria-hidden="true" />
                </a>

                <a
                  href={developer.links.email}
                  title={developer.links.email.replace('mailto:', '')}
                  aria-label={`Send email to ${developer.links.email.replace('mailto:', '')}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-[#171A24] px-4 py-2.5 text-xs sm:text-sm font-medium text-white transition-colors duration-150 hover:border-white/25 hover:bg-[#1E2230] focus-visible:outline-2 focus-visible:outline-[#8B7CFF] whitespace-nowrap shrink-0"
                >
                  <Mail className="h-3.5 w-3.5 text-[#A599FF]" aria-hidden="true" />
                  <span>Email</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
