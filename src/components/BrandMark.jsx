import React from 'react';
import { BRAND } from '../data/agencyData';

/**
 * Exact 3-star four-point sparkle cluster inspired directly by the top & bottom
 * star ornaments inside the supplied GenZ Studio circular logo.
 */
export function SparkleIcon({ className = 'w-5 h-5', color = 'currentColor' }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Main 4-point concave star */}
      <path
        d="M15 3C15.7 11.4 17.6 13.3 26 14C17.6 14.7 15.7 16.6 15 25C14.3 16.6 12.4 14.7 4 14C12.4 13.3 14.3 11.4 15 3Z"
        fill={color}
      />
      {/* Bottom-right companion star */}
      <path
        d="M26.5 19.5C26.9 23.3 27.7 24.1 31.5 24.5C27.7 24.9 26.9 25.7 26.5 29.5C26.1 25.7 25.3 24.9 21.5 24.5C25.3 24.1 26.1 23.3 26.5 19.5Z"
        fill={color}
      />
      {/* Tiny top-right companion star */}
      <path
        d="M24.5 5.5C24.75 7.9 25.25 8.4 27.65 8.65C25.25 8.9 24.75 9.4 24.5 11.8C24.25 9.4 23.75 8.9 21.35 8.65C23.75 8.4 24.25 7.9 24.5 5.5Z"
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
 * Signature section eyebrow matching the logo's "MARKETING AGENCY" lockup:
 * thin circular-ring pill + 4-point sparkle + two-tone Navy & Berry Magenta text.
 */
export function BrandEyebrow({ primary, accent, dark = false }) {
  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] ${
        dark
          ? 'border-[#F8F5E6]/18 bg-[#152230] text-[#F8F5E6]'
          : 'border-[#1D2D3D]/18 bg-[#FDFBF3] text-[#1D2D3D] shadow-sm'
      }`}
    >
      <SparkleIcon
        className={`h-3.5 w-3.5 shrink-0 ${dark ? 'text-[#12FBDD]' : 'text-[#1D2D3D]'}`}
      />
      <span>{primary}</span>
      {accent && (
        <span className={dark ? 'text-[#FFB4DF]' : 'text-[#C81D77]'}>{accent}</span>
      )}
    </div>
  );
}

/**
 * Sticker-inspired highlight pill that places the exact bright logo gradient
 * inside a deep #1D2D3D navy pill—matching how "GENZ STUDIO" is framed in the logo.
 */
export function LogoStickerSpan({ children, className = '' }) {
  return (
    <span
      className={`inline-block rounded-2xl bg-[#1D2D3D] px-3.5 py-0.5 sm:px-4 sm:py-1 shadow-sm ${className}`}
    >
      <span className="text-logo-gradient">{children}</span>
    </span>
  );
}

/**
 * Displays the authentic GenZ Studio logo without distorting, stretching,
 * or altering the original artwork.
 */
export function GenZLogoMark({
  size = 'md',
  variant = 'circle',
  className = '',
}) {
  const sizeMap = {
    xs: 'w-11 h-11',
    sm: 'w-14 h-14',
    md: 'w-16 h-16',
    lg: 'w-28 h-28',
    xl: 'w-48 h-48 sm:w-56 sm:h-56',
    hero: 'w-60 h-60 sm:w-72 sm:h-72',
  };

  if (variant === 'seamless') {
    return (
      <div
        className={`relative aspect-square overflow-hidden rounded-full bg-[#F8F5E6] ${sizeMap[size] || sizeMap.md} ${className}`}
      >
        <img
          src={BRAND.logoSrc}
          alt="GenZ Studio — Marketing Agency Logo"
          className="h-full w-full object-cover object-[50%_50.8%] scale-[1.35] mix-blend-multiply select-none pointer-events-none"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative aspect-square overflow-hidden rounded-full bg-[#F8F5E6] ring-1 ring-[#1D2D3D]/20 shadow-sm ${sizeMap[size] || sizeMap.md} ${className}`}
    >
      <img
        src={BRAND.logoSrc}
        alt="GenZ Studio — Marketing Agency Logo"
        className="h-full w-full object-cover object-[50%_50.8%] scale-[1.35] select-none pointer-events-none"
      />
    </div>
  );
}
