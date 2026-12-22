import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HeartPulse,
  Building2,
  Flower2,
  UtensilsCrossed,
  ShoppingBag,
  GraduationCap,
  Store,
  Briefcase,
  Rocket,
  ArrowUpRight,
} from 'lucide-react';
import { INDUSTRIES_ITEMS } from '../data/agencyData';
import { BrandEyebrow } from './BrandMark';
import { EASE_EDITORIAL, VIEWPORT_ONCE, fadeUp } from '../utils/motionVariants';

const industryIcons = {
  HeartPulse,
  Building2,
  Flower2,
  UtensilsCrossed,
  ShoppingBag,
  GraduationCap,
  Store,
  Briefcase,
  Rocket,
};

export default function IndustriesSection() {
  const [activeId, setActiveId] = useState(INDUSTRIES_ITEMS[0].id);
  const current = INDUSTRIES_ITEMS.find((i) => i.id === activeId) || INDUSTRIES_ITEMS[0];
  const CurrentIcon = industryIcons[current.icon] || Rocket;

  return (
    <section id="industries" className="relative bg-[#FAFAFF] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#120D2B]/12 pb-8"
        >
          <div className="max-w-xl">
            <BrandEyebrow primary="INDUSTRIES" accent="WE SERVE" />
            <h2 className="mt-4 font-wordmark text-3xl sm:text-4xl lg:text-[2.55rem] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#120D2B]">
              Tailored Digital Solutions Across{' '}
              <span className="text-brand-gradient">Diverse Sectors</span>
            </h2>
          </div>
          <p className="max-w-md text-[15px] font-normal leading-[1.7] text-[#595373]">
            Every sector speaks to a distinct audience. Explore how we adapt design direction,
            content formats, and digital strategy to fit your market.
          </p>
        </motion.div>

        {/* Interactive Sector Directory + Live Preview */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12 items-start">
          {/* Sector Selector Grid */}
          <div
            className="lg:col-span-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
            role="tablist"
            aria-label="Industries we serve"
          >
            {INDUSTRIES_ITEMS.map((industry) => {
              const Icon = industryIcons[industry.icon] || Rocket;
              const active = industry.id === current.id;
              return (
                <button
                  key={industry.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveId(industry.id)}
                  onMouseEnter={() => setActiveId(industry.id)}
                  className={`group flex flex-col items-start justify-between rounded-2xl border p-4 text-left transition-all duration-200 min-h-[116px] ${
                    active
                      ? 'border-[#120D2B] bg-[#120D2B] text-white shadow-editorial'
                      : 'border-[#120D2B]/10 bg-white text-[#120D2B] hover:border-[#7E3DF0]/45 hover:shadow-card'
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span
                      className={`logo-shape flex h-9 w-9 items-center justify-center transition-colors ${
                        active
                          ? 'bg-[#C8FF3C] text-[#120D2B]'
                          : 'bg-[#F3F0FA] text-[#7E3DF0] group-hover:bg-logo-gradient group-hover:text-white'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <ArrowUpRight
                      className={`h-4 w-4 transition-opacity ${
                        active
                          ? 'text-[#C8FF3C] opacity-100'
                          : 'text-[#595373] opacity-0 group-hover:opacity-100'
                      }`}
                    />
                  </div>
                  <div className="mt-4">
                    <p
                      className={`text-[10.5px] font-semibold uppercase tracking-[0.1em] ${
                        active ? 'text-[#FF68B6]' : 'text-[#595373]'
                      }`}
                    >
                      {industry.tag}
                    </p>
                    <h3 className="mt-0.5 font-wordmark text-[1rem] font-semibold leading-snug">
                      {industry.title}
                    </h3>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Live Sector Preview Stage */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <AnimatePresence mode="wait">
              <motion.article
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.26, ease: EASE_EDITORIAL }}
                className="overflow-hidden rounded-[1.75rem] border border-[#120D2B]/12 bg-white shadow-editorial"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#120D2B]">
                  <img
                    src={current.imageUrl}
                    alt={current.title}
                    className="agency-photo h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#120D2B]/88 via-[#120D2B]/22 to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5 flex items-center gap-3">
                    <span className="logo-shape flex h-10 w-10 items-center justify-center bg-logo-gradient text-white shadow-sm">
                      <CurrentIcon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C8FF3C]">
                        {current.tag}
                      </p>
                      <h3 className="font-wordmark text-xl font-bold text-white">
                        {current.title}
                      </h3>
                    </div>
                  </div>
                </div>

                <div className="p-6 sm:p-7">
                  <p className="text-[15px] font-normal leading-[1.7] text-[#595373]">
                    {current.description}
                  </p>
                  <div className="mt-5 pt-4 border-t border-[#120D2B]/10 flex items-center justify-between">
                    <span className="text-xs font-medium text-[#595373]">
                      Custom creative &amp; web scope
                    </span>
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7E3DF0] hover:text-[#ED3D9C] transition-colors"
                    >
                      <span>Discuss a Project</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
