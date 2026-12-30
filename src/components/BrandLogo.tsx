import React, { useState } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';

interface BrandMarkProps {
  className?: string;
}

/**
 * Renders the crisp NullDust cyber-rabbit emblem directly from the official transparent PNG asset
 * using an exact SVG viewBox crop around the rabbit illustration (x: 42..512, y: 115..641 of 1344x756).
 */
export const RabbitIcon: React.FC<BrandMarkProps> = ({ className = 'w-8 h-8' }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-lg bg-[#8B7CFF]/15 text-[#8B7CFF] font-display text-xs font-bold ${className}`}
        aria-hidden="true"
      >
        Ø
      </span>
    );
  }

  return (
    <svg
      viewBox="42 115 470 526"
      className={`shrink-0 ${className}`}
      role="img"
      aria-label="NullDust rabbit icon"
    >
      <image
        href={SITE_CONFIG.app.logoSrc}
        width="1344"
        height="756"
        onError={() => setFailed(true)}
      />
    </svg>
  );
};

/**
 * Renders the full NullDust transparent horizontal lockup (rabbit mascot + NullDust wordmark)
 * tightly framed around its non-transparent artwork bounds.
 */
export const FullBrandLogo: React.FC<BrandMarkProps> = ({ className = 'h-20 sm:h-24 w-auto' }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="inline-flex items-center gap-3">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#8B7CFF]/20 font-display text-lg font-bold text-[#8B7CFF]">
          Ø
        </span>
        <span className="font-display text-2xl font-bold tracking-tight text-white">
          {SITE_CONFIG.app.name}
        </span>
      </div>
    );
  }

  return (
    <svg
      viewBox="42 115 1260 526"
      className={className}
      role="img"
      aria-label={`${SITE_CONFIG.app.name} official logo`}
    >
      <image
        href={SITE_CONFIG.app.logoSrc}
        width="1344"
        height="756"
        onError={() => setFailed(true)}
      />
    </svg>
  );
};
