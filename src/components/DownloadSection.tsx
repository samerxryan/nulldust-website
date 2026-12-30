import React, { useState } from 'react';
import { ArrowDownToLine, Check, Copy, Info, Terminal } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

export const DownloadSection: React.FC = () => {
  const [copiedField, setCopiedField] = useState<'hash' | 'cmd' | null>(null);
  const { installer } = SITE_CONFIG;

  const copyToClipboard = async (text: string, field: 'hash' | 'cmd') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((current) => (current === field ? null : current));
      }, 2000);
    } catch {
      // Fallback for restricted clipboard permissions
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.className = 'sr-only fixed opacity-0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((current) => (current === field ? null : current));
      }, 2000);
    }
  };

  return (
    <section
      id="download"
      aria-labelledby="download-heading"
      className="border-b border-white/[0.07] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-[#A599FF]">Direct Download</p>
          <h2
            id="download-heading"
            className="mt-2.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance"
          >
            Get NullDust v{installer.version} for Windows.
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#A1A1AA]">
            Lightweight {installer.size} NSIS setup for Windows 10 and Windows 11 (x64). No bundled
            adware, no account registration and no background telemetry agents.
          </p>
        </div>

        {/* Main 2-column split: Installer Card & Verification + Release Notes */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Direct Installer Action & Build Metadata */}
          <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-white/12 bg-[#13151E] p-6 sm:p-8">
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/[0.08] pb-5">
                <div>
                  <h3 className="font-display text-xl font-semibold text-white">
                    Windows Desktop Installer
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[#9CA3AF]">
                    {installer.platform} · Per-user NSIS setup
                  </p>
                </div>
                <span className="font-mono text-sm font-semibold text-[#B8B0FF] tabular-nums">
                  {installer.size}
                </span>
              </div>

              {/* Primary Direct .exe Download CTA */}
              <div className="mt-6">
                <a
                  href={installer.downloadUrl}
                  download={installer.fileName}
                  className="inline-flex min-h-[52px] w-full sm:w-auto items-center justify-center gap-3 rounded-xl bg-[#8B7CFF] px-7 py-3.5 text-sm sm:text-base font-semibold text-[#0B0C10] transition-all duration-150 hover:bg-[#9E91FF] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B7CFF] whitespace-nowrap shrink-0"
                >
                  <ArrowDownToLine className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>{installer.ctaLabel}</span>
                </a>
              </div>

              {/* Structured Release Specification Table */}
              <dl className="mt-7 divide-y divide-white/[0.07] text-sm">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 py-3">
                  <dt className="text-[#8E92A4]">Installer file</dt>
                  <dd className="font-mono text-xs sm:text-sm text-white select-all">
                    {installer.fileName}
                  </dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 py-3">
                  <dt className="text-[#8E92A4]">Version</dt>
                  <dd className="font-mono text-xs sm:text-sm text-white tabular-nums">
                    {installer.version}
                  </dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 py-3">
                  <dt className="text-[#8E92A4]">Platform</dt>
                  <dd className="font-mono text-xs sm:text-sm text-white">
                    {installer.platform}
                  </dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 py-3">
                  <dt className="text-[#8E92A4]">Size</dt>
                  <dd className="font-mono text-xs sm:text-sm text-white tabular-nums">
                    {installer.size}
                  </dd>
                </div>
                <div className="py-3">
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-[#8E92A4]">SHA-256 checksum</dt>
                    <button
                      type="button"
                      onClick={() => copyToClipboard(installer.sha256, 'hash')}
                      className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-xs text-[#B8B0FF] transition-colors duration-150 hover:bg-white/5 hover:text-white focus-visible:outline-2 focus-visible:outline-[#8B7CFF] whitespace-nowrap shrink-0"
                    >
                      {copiedField === 'hash' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                          <span>Copied hash</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy SHA-256</span>
                        </>
                      )}
                    </button>
                  </div>
                  <dd className="mt-1.5 break-all font-mono text-xs leading-relaxed text-[#D4D4D8] select-all">
                    {installer.sha256}
                  </dd>
                </div>
              </dl>
            </div>

            {/* PowerShell Checksum Verification Block */}
            <div className="mt-6 border-t border-white/[0.08] pt-5">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 font-mono text-xs text-[#A1A1AA]">
                  <Terminal className="h-3.5 w-3.5 text-[#A599FF]" aria-hidden="true" />
                  <span>Verify in Windows PowerShell</span>
                </span>
                <button
                  type="button"
                  onClick={() => copyToClipboard(installer.verifyCommand, 'cmd')}
                  className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-xs text-[#B8B0FF] transition-colors duration-150 hover:bg-white/5 hover:text-white focus-visible:outline-2 focus-visible:outline-[#8B7CFF] whitespace-nowrap shrink-0"
                >
                  {copiedField === 'cmd' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      <span>Copied command</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy command</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="mt-2.5 overflow-x-auto rounded-xl bg-[#0B0C10] px-4 py-3 font-mono text-xs text-[#E4E4E7]">
                <code>{installer.verifyCommand}</code>
              </pre>
            </div>
          </div>

          {/* Right: Installation & Platform Transparency Notes */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#11131A] p-6 sm:p-8">
            <div>
              <div className="flex items-center gap-2 text-white">
                <Info className="h-4 w-4 text-[#A599FF] shrink-0" aria-hidden="true" />
                <h3 className="font-display text-base font-semibold">
                  Installation & Platform Notes
                </h3>
              </div>

              <div className="mt-6 space-y-6">
                {installer.notes.map((note) => (
                  <div key={note.title}>
                    <h4 className="text-sm font-semibold text-white">{note.title}</h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">
                      {note.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 border-t border-white/[0.08] pt-5">
              <p className="font-mono text-xs font-medium text-white">macOS Availability</p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#9CA3AF]">
                {installer.macStatus}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
