import React, { useState } from 'react';
import { Instagram, ArrowUpRight, Copy, Check } from 'lucide-react';
import { BRAND } from '../data/agencyData';
import { GenZLogoMark } from './BrandMark';

const IG_FEED_TILES = [
  {
    title: 'Web Experiences',
    tag: 'UI / UX',
    imageUrl: '/images/services/web-development.jpg',
  },
  {
    title: 'Brand Identity',
    tag: 'Visuals',
    imageUrl: '/images/portfolio/velora-branding.jpg',
  },
  {
    title: 'Reels & Motion',
    tag: 'Video Cuts',
    imageUrl: '/images/videos/product-launch-reel.jpg',
  },
  {
    title: 'Growth & SEO',
    tag: 'Campaigns',
    imageUrl: '/images/services/digital-marketing.jpg',
  },
];

export default function InstagramConnect() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(BRAND.instagramHandle);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-[#1D2D3D]/15 bg-[#1D2D3D] text-[#F8F5E6] shadow-editorial">
      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <GenZLogoMark size="xs" />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-[#F8F5E6]">
                {BRAND.instagramHandle}
              </p>
              <p className="text-[11px] font-medium text-[#FFB4DF]">
                Official Instagram Studio
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#F8F5E6]/15 bg-[#152230] px-3 py-1.5 text-xs font-medium text-[#F8F5E6]/90 transition-colors hover:border-[#00E4F1]"
              aria-label="Copy Instagram handle"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#12FBDD]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#00E4F1]" />
                  <span>Copy</span>
                </>
              )}
            </button>

            <a
              href={BRAND.instagramLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-logo-gradient px-3.5 py-1.5 text-xs font-semibold text-[#1D2D3D] transition-transform hover:-translate-y-0.5"
            >
              <Instagram className="h-3.5 w-3.5 stroke-[2.2]" />
              <span>Follow</span>
              <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.2]" />
            </a>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {IG_FEED_TILES.map((tile) => (
            <a
              key={tile.title}
              href={BRAND.instagramLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden rounded-xl border border-[#F8F5E6]/12 bg-[#152230] p-3 flex flex-col justify-between transition-all duration-300 hover:border-[#FFB4DF]/50"
            >
              <img
                src={tile.imageUrl}
                alt={tile.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#152230]/95 via-[#152230]/30 to-[#152230]/50" />
              <span className="relative z-10 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#12FBDD]">
                {tile.tag}
              </span>
              <p className="relative z-10 text-xs font-medium leading-snug text-[#F8F5E6]">
                {tile.title}
              </p>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
