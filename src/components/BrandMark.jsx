import React from 'react';
import { BRAND } from '../data/agencyData';

/**
 * Four-point sparkle emblem inspired directly by the GenZ Studio logo stars.
 */
export function SparkleIcon({ className = 'w-5 h-5', color = 'currentColor' }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M14 2C14.7 9.4 16.6 11.3 24 12C16.6 12.7 14.7 14.6 14 22C13.3 14.6 11.4 12.7 4 12C11.4 11.3 13.3 9.4 14 2Z"
        fill={color}
      />
      <path
        d="M24 18C24.35 21.4 25.1 22.15 28.5 22.5C25.1 22.85 24.35 23.6 24 27C23.65 23.6 22.9 22.85 19.5 22.5C22.9 22.15 23.65 21.4 24 18Z"
        fill={color}
      />
    </svg>
  );
}

/**
 * Displays the authentic GenZ Studio logo without distorting, stretching,
 * or altering the original artwork. Uses object-cover on a 1:1 circular
 * medallion that frames the logo's native circle naturally.
 */
export function GenZLogoMark({
  size = 'md',
  variant = 'circle',
  className = '',
}) {
  const sizeMap = {
    xs: 'w-10 h-10',
    sm: 'w-12 h-12',
    md: 'w-16 h-16',
    lg: 'w-28 h-28',
    xl: 'w-44 h-44 sm:w-52 sm:h-52',
    hero: 'w-56 h-56 sm:w-64 sm:h-64',
  };

  if (variant === 'seamless') {
    return (
      <div
        className={`relative aspect-square overflow-hidden rounded-full bg-[#F8F5E6] ${sizeMap[size] || sizeMap.md} ${className}`}
      >
        <img
          src={BRAND.logoSrc}
          alt="GenZ Studio — Marketing Agency Logo"
          className="h-full w-full object-cover object-[50%_50.8%] scale-[1.36] mix-blend-multiply select-none pointer-events-none"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative aspect-square overflow-hidden rounded-full bg-[#F8F5E6] ring-1 ring-[#1D2D3D]/15 shadow-sm ${sizeMap[size] || sizeMap.md} ${className}`}
    >
      <img
        src={BRAND.logoSrc}
        alt="GenZ Studio — Marketing Agency Logo"
        className="h-full w-full object-cover object-[50%_50.8%] scale-[1.36] select-none pointer-events-none"
      />
    </div>
  );
}
