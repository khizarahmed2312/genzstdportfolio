import React, { useState } from 'react';
import { Instagram, ArrowUpRight, Copy, Check, Film, Image as ImageIcon } from 'lucide-react';
import { BRAND, INSTAGRAM_POSTS } from '../data/agencyData';
import { GenZLogoMark } from './BrandMark';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'p', label: 'Posts' },
  { id: 'reel', label: 'Reels' },
];

export default function InstagramConnect() {
  const [copied, setCopied] = useState(false);
  const [filter, setFilter] = useState('all');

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
    <div
      id="instagram"
      className="relative z-0 isolate overflow-hidden rounded-[2rem] border border-[#120D2B]/12 bg-[#120D2B] text-white shadow-editorial"
    >
      {/* Profile Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 p-5 sm:px-7 sm:py-6">
        <div className="flex items-center gap-3.5 min-w-0">
          <GenZLogoMark size="sm" />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <p className="truncate font-wordmark text-base sm:text-lg font-bold text-white">
                {BRAND.instagramHandle}
              </p>
              <span className="rounded-full bg-[#0B081C] border border-[#C8FF3C]/35 px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#C8FF3C]">
                Live Feed
              </span>
            </div>
            <p className="mt-0.5 text-xs sm:text-[13px] text-[#C8C2DE]">
              Original posts &amp; reels directly from our Instagram studio.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            className="flex items-center rounded-full border border-white/12 bg-[#0B081C] p-1"
            role="tablist"
            aria-label="Filter Instagram posts"
          >
            {FILTERS.map((item) => {
              const active = filter === item.id;
              const count =
                item.id === 'all'
                  ? INSTAGRAM_POSTS.length
                  : INSTAGRAM_POSTS.filter((p) => p.type === item.id).length;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(item.id)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-[#C8FF3C] text-[#120D2B]'
                      : 'text-[#C8C2DE] hover:text-white'
                  }`}
                >
                  {item.label} <span className="tabular-nums opacity-75">({count})</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-white/18 bg-[#0B081C] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:border-[#C8FF3C]"
            aria-label="Copy Instagram handle"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#C8FF3C]" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-[#A977FF]" />
                <span>Copy</span>
              </>
            )}
          </button>

          <a
            href={BRAND.instagramLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-logo-gradient px-4 py-1.5 text-xs font-bold text-white transition-transform hover:-translate-y-0.5"
          >
            <Instagram className="h-3.5 w-3.5 stroke-[2.2]" />
            <span>Follow</span>
            <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.5]" />
          </a>
        </div>
      </div>

      {/* Original Embedded Instagram Posts Grid */}
      <div className="p-5 sm:p-7">
        <div
          className={`grid gap-5 md:grid-cols-2 ${
            filter === 'reel' ? 'lg:grid-cols-2' : 'lg:grid-cols-3'
          }`}
        >
          {INSTAGRAM_POSTS.map((post) => {
            const visible = filter === 'all' || post.type === filter;
            return (
              <article
                key={post.id}
                className={`${
                  visible ? 'flex' : 'hidden'
                } flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#0B081C] shadow-card`}
              >
                <div className="relative w-full bg-white overflow-hidden">
                  <iframe
                    src={post.embedUrl}
                    title={`Instagram ${post.label}: ${post.title}`}
                    loading="lazy"
                    scrolling="no"
                    className="block w-full border-0 bg-white"
                    style={{ height: '580px' }}
                  />
                </div>

                <div className="mt-auto flex items-center justify-between gap-3 border-t border-white/10 px-4 py-3 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    {post.type === 'reel' ? (
                      <Film className="h-3.5 w-3.5 shrink-0 text-[#FF68B6]" />
                    ) : (
                      <ImageIcon className="h-3.5 w-3.5 shrink-0 text-[#A977FF]" />
                    )}
                    <span className="truncate font-medium text-white">{post.title}</span>
                  </div>
                  <a
                    href={post.permalink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#C8FF3C] hover:text-[#FF68B6] transition-colors"
                  >
                    <span>Open</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            );
          })}

          {/* Balanced 6th Profile Card when viewing All (5 posts + 1 CTA = full 3x2 grid) */}
          {filter === 'all' && (
            <a
              href={BRAND.instagramLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center justify-center rounded-2xl border border-white/14 bg-[#0B081C] p-8 text-center transition-all duration-300 hover:border-[#C8FF3C]/50 hover:shadow-glow min-h-[320px]"
            >
              <GenZLogoMark size="lg" className="transition-transform duration-300 group-hover:scale-105" />
              <p className="mt-6 font-wordmark text-xl font-bold text-white">
                {BRAND.instagramHandle}
              </p>
              <p className="mt-2 max-w-[26ch] text-sm leading-relaxed text-[#C8C2DE]">
                Follow for our latest design drops, branding concepts, and promotional reels.
              </p>
              <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#C8FF3C] px-6 py-3 text-sm font-bold text-[#120D2B] shadow-lime transition-transform group-hover:-translate-y-0.5">
                <Instagram className="h-4 w-4 stroke-[2.2]" />
                <span>Follow on Instagram</span>
                <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
              </span>
            </a>
          )}
        </div>

        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-white/10 pt-5 text-xs text-[#C8C2DE]">
          <p>
            Embedded directly from{' '}
            <a
              href={BRAND.instagramLink}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white underline underline-offset-2 hover:text-[#C8FF3C]"
            >
              instagram.com/genzmarketingstudio
            </a>
            .
          </p>
          <a
            href={BRAND.instagramLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-[#C8FF3C] hover:text-[#FF68B6] transition-colors"
          >
            <span>See all posts on Instagram</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
