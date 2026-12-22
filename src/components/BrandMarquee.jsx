import React from 'react';
import { SparkleIcon } from './BrandMark';

const ITEMS = [
  'Web Development',
  'Graphic Design',
  'Video Editing',
  'Digital Marketing',
  'Social Media Management',
  'Search Engine Optimization',
  'Brand Identity',
];

export default function BrandMarquee() {
  const track = [...ITEMS, ...ITEMS];

  return (
    <div
      className="relative overflow-hidden border-y border-white/10 bg-[#120D2B] py-4 select-none"
      aria-label="GenZ Studio Core Disciplines"
    >
      <div className="marquee-mask">
        <div className="animate-marquee items-center gap-8">
          {track.map((label, idx) => (
            <div key={`${label}-${idx}`} className="flex items-center gap-8 shrink-0">
              <span className="font-wordmark text-xs sm:text-[13px] font-semibold uppercase tracking-[0.2em] text-white/95">
                {label}
              </span>
              <SparkleIcon
                className={`h-3.5 w-3.5 shrink-0 ${
                  idx % 2 === 0 ? 'text-[#C8FF3C]' : 'text-[#ED3D9C]'
                }`}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
