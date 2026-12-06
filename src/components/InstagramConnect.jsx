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
    <div className="rounded-2xl border border-white/10 bg-[#0B1422] p-5 sm:p-6 text-[#F8F5E6]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <GenZLogoMark size="xs" />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-[#F8F5E6]">
              {BRAND.instagramHandle}
            </p>
            <p className="text-[11px] text-[#F8F5E6]/60">Official Instagram Studio</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-[#152235] px-3 py-1.5 text-xs font-medium text-[#F8F5E6]/85 transition-colors hover:border-white/30"
            aria-label="Copy Instagram handle"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#00E4F1]" />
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
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F8F5E6] px-3.5 py-1.5 text-xs font-semibold text-[#121E2F] transition-colors hover:bg-[#00E4F1]"
          >
            <Instagram className="h-3.5 w-3.5" />
            <span>Follow</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* 4-Tile Instagram Studio Preview */}
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {IG_FEED_TILES.map((tile) => (
          <a
            key={tile.title}
            href={BRAND.instagramLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative aspect-square overflow-hidden rounded-xl border border-white/10 bg-[#152235] p-3 flex flex-col justify-between transition-all duration-300 hover:border-white/30"
          >
            <img
              src={tile.imageUrl}
              alt={tile.title}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1422]/90 via-[#0B1422]/30 to-[#0B1422]/45" />
            <span className="relative z-10 text-[10px] font-medium uppercase tracking-[0.08em] text-[#00E4F1]">
              {tile.tag}
            </span>
            <p className="relative z-10 text-xs font-medium leading-snug text-[#F8F5E6]">
              {tile.title}
            </p>
          </a>
        ))}
      </div>
    </div>
  );
}
