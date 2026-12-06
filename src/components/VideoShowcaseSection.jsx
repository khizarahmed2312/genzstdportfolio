import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Film, X, Clock, ArrowUpRight, RotateCcw } from 'lucide-react';
import { VIDEO_SHOWCASE_ITEMS } from '../data/portfolioData';

export default function VideoShowcaseSection({ onSelectService }) {
  const [activeVideo, setActiveVideo] = useState(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [beatIndex, setBeatIndex] = useState(0);

  useEffect(() => {
    if (!activeVideo || activeVideo.videoUrl || !isPlaying) return undefined;

    const timer = setInterval(() => {
      setBeatIndex((prev) => (prev + 1) % activeVideo.storyboard.length);
    }, 2600);

    return () => clearInterval(timer);
  }, [activeVideo, isPlaying]);

  useEffect(() => {
    if (!activeVideo) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveVideo(null);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeVideo]);

  const openVideoModal = (item) => {
    setActiveVideo(item);
    setBeatIndex(0);
    setIsPlaying(true);
  };

  const handleRequestVideo = () => {
    setActiveVideo(null);
    if (onSelectService) {
      onSelectService('Video Editing');
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="video-showcase" className="relative bg-[#F8F5E6] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Split Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#162336]/10 pb-8">
          <div className="max-w-2xl">
            <p className="tabular-nums text-xs font-semibold uppercase tracking-[0.16em] text-[#0263FF]">
              06 / Video Editing Showcase
            </p>
            <h2 className="mt-3 font-wordmark text-3xl sm:text-4xl lg:text-[2.5rem] font-bold leading-[1.13] tracking-[-0.028em] text-[#162336]">
              Reels, Product Ads &amp; Promotional Cuts
            </h2>
          </div>
          <p className="max-w-md text-[15px] font-normal leading-[1.7] text-[#4A596D]">
            Concept reels and promotional edits paced for retention across vertical social
            feeds and widescreen placements.
          </p>
        </div>

        {/* 4 Frameless Video Cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VIDEO_SHOWCASE_ITEMS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#162336]/[0.08] bg-[#FDFBF3] shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-[#162336]/20 hover:shadow-editorial"
            >
              <button
                type="button"
                onClick={() => openVideoModal(item)}
                className="relative w-full overflow-hidden bg-[#121E2F] text-left focus:outline-none"
                aria-label={`Play ${item.title}`}
              >
                <div className="relative h-64 w-full flex flex-col justify-between p-4">
                  {item.thumbnailUrl && (
                    <img
                      src={item.thumbnailUrl}
                      alt={item.title}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1422]/85 via-[#0B1422]/35 to-[#0B1422]/55" />

                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#0B1422]/80 backdrop-blur-sm border border-white/15 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.08em] text-[#00E4F1]">
                      {item.badge}
                    </span>
                    <span className="tabular-nums inline-flex items-center gap-1 rounded-full bg-[#0B1422]/80 backdrop-blur-sm px-2.5 py-0.5 text-[10.5px] font-medium text-[#F8F5E6]">
                      <Clock className="h-3 w-3 text-[#00E4F1]" />
                      {item.duration}
                    </span>
                  </div>

                  <div className="relative z-10 flex flex-col items-center justify-center">
                    <div className="flex h-13 w-13 h-14 w-14 items-center justify-center rounded-full bg-[#F8F5E6] text-[#121E2F] shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#0263FF] group-hover:text-white">
                      <Play className="h-5 w-5 fill-current ml-0.5" />
                    </div>
                  </div>

                  <div className="relative z-10 flex items-center justify-between text-[11px] font-medium text-[#F8F5E6]/85">
                    <span>{item.format}</span>
                    <span className="text-[#00E4F1]">Preview</span>
                  </div>
                </div>
              </button>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#0263FF]">
                    {item.category}
                  </p>
                  <h3 className="mt-1 font-wordmark text-[1.08rem] font-semibold tracking-[-0.018em] text-[#162336] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] font-normal leading-[1.65] text-[#4A596D]">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Video Storyboard Viewer Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#080F1A]/85 backdrop-blur-sm p-3 sm:p-4 overflow-y-auto"
            onClick={() => setActiveVideo(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeVideo.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative my-auto w-full max-w-2xl overflow-hidden rounded-2xl border border-white/15 bg-[#121E2F] text-[#F8F5E6] shadow-editorial"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-5 sm:px-6 py-4">
                <div className="flex items-center gap-2.5 min-w-0">
                  <Film className="h-4 w-4 text-[#00E4F1] shrink-0" />
                  <span className="truncate text-xs font-medium uppercase tracking-[0.1em] text-[#F8F5E6]/80">
                    {activeVideo.badge} &bull; {activeVideo.format}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0B1422] text-[#F8F5E6] hover:bg-white hover:text-[#121E2F] transition-colors"
                  aria-label="Close video viewer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-5 sm:p-6">
                {activeVideo.videoUrl ? (
                  <video
                    src={activeVideo.videoUrl}
                    controls
                    autoPlay
                    className="w-full max-h-[420px] rounded-xl bg-black"
                  />
                ) : (
                  <div className="relative overflow-hidden rounded-xl border border-white/12 bg-[#0B1422] p-6 sm:p-8">
                    {activeVideo.thumbnailUrl && (
                      <img
                        src={activeVideo.thumbnailUrl}
                        alt=""
                        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
                      />
                    )}
                    <div className="relative z-10 flex flex-col items-center text-center min-h-[210px] justify-center">
                      <span className="tabular-nums rounded-full border border-[#00E4F1]/35 bg-[#121E2F] px-3 py-1 text-[11px] font-medium text-[#00E4F1]">
                        {activeVideo.storyboard[beatIndex].time}
                      </span>

                      <motion.div
                        key={beatIndex}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                        className="mt-5 max-w-md"
                      >
                        <h4 className="font-wordmark text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#F8F5E6]">
                          {activeVideo.storyboard[beatIndex].beat}
                        </h4>
                        <p className="mt-2 text-sm sm:text-[15px] text-[#F8F5E6]/75">
                          {activeVideo.storyboard[beatIndex].caption}
                        </p>
                      </motion.div>

                      <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
                        {activeVideo.storyboard.map((stage, i) => (
                          <button
                            key={stage.beat}
                            type="button"
                            onClick={() => setBeatIndex(i)}
                            className={`min-h-[34px] rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                              beatIndex === i
                                ? 'bg-[#F8F5E6] text-[#121E2F] font-semibold'
                                : 'bg-[#121E2F] text-[#F8F5E6]/70 border border-white/10 hover:text-white'
                            }`}
                          >
                            0{i + 1}. {stage.beat}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="relative z-10 mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setIsPlaying((p) => !p)}
                          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#121E2F] border border-white/15 px-3.5 py-1.5 text-xs font-medium text-[#F8F5E6] hover:border-white/35"
                        >
                          {isPlaying ? (
                            <>
                              <Pause className="h-3.5 w-3.5 text-[#00E4F1]" />
                              <span>Pause</span>
                            </>
                          ) : (
                            <>
                              <Play className="h-3.5 w-3.5 text-[#00E4F1]" />
                              <span>Play</span>
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setBeatIndex(0);
                            setIsPlaying(true);
                          }}
                          className="inline-flex min-h-[36px] items-center gap-1 rounded-full bg-[#121E2F] border border-white/15 px-3 py-1.5 text-xs font-medium text-[#F8F5E6]/80 hover:text-white"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                          <span>Restart</span>
                        </button>
                      </div>
                      <span className="tabular-nums text-[11px] text-[#F8F5E6]/55">
                        Concept Storyboard ({activeVideo.duration})
                      </span>
                    </div>
                  </div>
                )}

                <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-wordmark text-lg font-semibold text-[#F8F5E6]">
                      {activeVideo.title}
                    </h3>
                    <p className="text-sm text-[#F8F5E6]/70 mt-1">{activeVideo.description}</p>
                  </div>
                  <button
                    type="button"
                    onClick={handleRequestVideo}
                    className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#F8F5E6] px-5 py-2.5 text-sm font-semibold text-[#121E2F] hover:bg-[#00E4F1]"
                  >
                    <span>Book Video Edit</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
