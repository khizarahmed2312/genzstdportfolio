import React from 'react';
import { BRAND } from '../data/agencyData';

/**
 * Exact 4-point concave sparkle star matching the floating acid-lime accent
 * in the updated GenZ Studio logo mark.
 */
export function SparkleIcon({ className = 'w-5 h-5', color = 'currentColor' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 1.5C12.7 8.4 15.6 11.3 22.5 12C15.6 12.7 12.7 15.6 12 22.5C11.3 15.6 8.4 12.7 1.5 12C8.4 11.3 11.3 8.4 12 1.5Z"
        fill={color}
      />
    </svg>
  );
}

/**
 * Clean Facebook vector icon matching Lucide stroke/size rhythm.
 */
export function FacebookIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M13.5 21v-8.2h2.75l.42-3.2H13.5V7.55c0-.93.26-1.56 1.59-1.56h1.7V3.13A22.7 22.7 0 0 0 14.32 3c-2.45 0-4.12 1.49-4.12 4.23v2.37H7.45v3.2h2.75V21h3.3Z" />
    </svg>
  );
}

/**
 * Signature section eyebrow echoing the updated Obsidian + Violet/Pink + Acid Lime palette.
 */
export function BrandEyebrow({ primary, accent, dark = false }) {
  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] ${
        dark
          ? 'border-white/15 bg-[#1A1338] text-white'
          : 'border-[#120D2B]/12 bg-white text-[#120D2B] shadow-sm'
      }`}
    >
      <SparkleIcon
        className={`h-3.5 w-3.5 shrink-0 ${dark ? 'text-[#C8FF3C]' : 'text-[#7E3DF0]'}`}
      />
      <span>{primary}</span>
      {accent && (
        <span className={dark ? 'text-[#C8FF3C]' : 'text-[#ED3D9C]'}>{accent}</span>
      )}
    </div>
  );
}

/**
 * Displays the authentic transparent GenZ Studio Z icon mark without cropping
 * its floating acid-lime sparkle star.
 */
export function GenZLogoMark({ size = 'md', className = '' }) {
  const sizeMap = {
    xs: 'w-9 h-9',
    nav: 'w-10 h-10 sm:w-11 sm:h-11',
    sm: 'w-12 h-12',
    md: 'w-16 h-16',
    lg: 'w-24 h-24',
    xl: 'w-40 h-40 sm:w-48 sm:h-48',
    hero: 'w-48 h-48 sm:w-60 sm:h-60',
  };

  return (
    <img
      src={BRAND.logoSrc}
      alt="GenZ Studio Logo Mark"
      className={`object-contain select-none pointer-events-none shrink-0 ${sizeMap[size] || sizeMap.md} ${className}`}
    />
  );
}

/**
 * Full horizontal logo lockup: uses the supplied transparent wordmark image
 * on light surfaces, and pairs the exact Z icon mark with crisp white typography
 * on dark obsidian surfaces.
 */
export function GenZWordmark({ dark = false, className = '' }) {
  if (!dark) {
    return (
      <img
        src={BRAND.wordmarkSrc}
        alt="GenZ Studio — Marketing Agency"
        className={`h-9 sm:h-10 w-auto object-contain select-none pointer-events-none ${className}`}
      />
    );
  }

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <GenZLogoMark size="sm" />
      <div className="flex flex-col leading-none">
        <span className="font-wordmark text-xl font-extrabold uppercase tracking-[-0.02em] text-white">
          GENZ STUDIO
        </span>
        <span className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#C8C2DE]">
          MARKETING AGENCY
        </span>
      </div>
    </div>
  );
}
