import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PROCESS_STEPS } from '../data/agencyData';
import { BrandEyebrow } from './BrandMark';
import { EASE_EDITORIAL, VIEWPORT_ONCE, fadeUp } from '../utils/motionVariants';

export default function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = PROCESS_STEPS[activeIndex];

  const handlePrev = () =>
    setActiveIndex((prev) => (prev - 1 + PROCESS_STEPS.length) % PROCESS_STEPS.length);
  const handleNext = () =>
    setActiveIndex((prev) => (prev + 1) % PROCESS_STEPS.length);

  return (
    <section
      id="process"
      className="relative overflow-hidden bg-[#120D2B] bg-dark-grid py-20 sm:py-24 lg:py-28 text-white"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/10 pb-8"
        >
          <div className="max-w-xl">
            <BrandEyebrow primary="WORKING" accent="PROCESS" dark />
            <h2 className="mt-4 font-wordmark text-3xl sm:text-4xl lg:text-[2.55rem] font-extrabold leading-[1.12] tracking-[-0.03em] text-white">
              A Structured Five-Step{' '}
              <span className="text-logo-gradient">Creative Workflow</span>
            </h2>
          </div>
          <p className="max-w-md text-[15px] font-normal leading-[1.7] text-[#C8C2DE]">
            Transparent milestones from initial discovery and planning through final project
            delivery.
          </p>
        </motion.div>

        {/* Interactive Step Selector Bar */}
        <div className="mt-10">
          <div
            className="grid grid-cols-2 sm:grid-cols-5 gap-3"
            role="tablist"
            aria-label="Creative workflow steps"
          >
            {PROCESS_STEPS.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.step}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative flex flex-col items-start rounded-2xl border p-4 text-left transition-all duration-200 ${
                    isActive
                      ? 'border-[#C8FF3C]/55 bg-[#1A1338] text-white shadow-editorial'
                      : 'border-white/10 bg-[#0B081C]/70 text-[#C8C2DE] hover:border-white/25 hover:text-white'
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      className={`tabular-nums text-xs font-bold tracking-wider ${
                        isActive ? 'text-[#C8FF3C]' : 'text-[#C8C2DE]/50'
                      }`}
                    >
                      STEP {item.step}
                    </span>
                    {isActive && (
                      <span className="h-2 w-2 rounded-full bg-[#C8FF3C]" />
                    )}
                  </div>
                  <span className="mt-2 font-wordmark text-base sm:text-lg font-semibold tracking-[-0.015em]">
                    {item.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Continuous Progress Track */}
          <div className="mt-4 h-[3px] w-full overflow-hidden rounded-full bg-[#0B081C]">
            <motion.div
              animate={{ width: `${((activeIndex + 1) / PROCESS_STEPS.length) * 100}%` }}
              transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
              className="h-full rounded-full bg-logo-gradient"
            />
          </div>

          {/* Active Step Stage */}
          <div className="mt-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.step}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                className="grid overflow-hidden rounded-[1.75rem] border border-white/12 bg-[#0B081C] shadow-editorial lg:grid-cols-12"
              >
                <div className="relative lg:col-span-6 aspect-[16/10] lg:aspect-auto lg:min-h-[320px] overflow-hidden bg-[#0B081C]">
                  <img
                    src={current.imageUrl}
                    alt={`${current.step} ${current.title}`}
                    className="agency-photo h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#0B081C]/82 via-transparent to-transparent" />
                  <span className="tabular-nums absolute top-4 left-4 rounded-full bg-[#C8FF3C] px-3.5 py-1 text-xs font-bold text-[#120D2B] shadow-sm">
                    Stage {current.step} of 05
                  </span>
                </div>

                <div className="lg:col-span-6 flex flex-col justify-between p-6 sm:p-8 lg:p-10">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FF68B6]">
                      {current.description}
                    </p>
                    <h3 className="mt-2 font-wordmark text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-white">
                      {current.step}. {current.title}
                    </h3>
                    <p className="mt-4 max-w-[54ch] text-[15.5px] font-normal leading-[1.72] text-[#C8C2DE]">
                      {current.detail}
                    </p>
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Previous step"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/18 bg-[#120D2B] text-white transition-colors hover:border-[#C8FF3C] hover:text-[#C8FF3C]"
                      >
                        <ArrowLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Next step"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/18 bg-[#120D2B] text-white transition-colors hover:border-[#C8FF3C] hover:text-[#C8FF3C]"
                      >
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                    <a
                      href="#contact"
                      className="text-xs sm:text-sm font-semibold text-[#C8FF3C] hover:text-[#FF68B6] transition-colors"
                    >
                      Start Stage 01 &rarr;
                    </a>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
