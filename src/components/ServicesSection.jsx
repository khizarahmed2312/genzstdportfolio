import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code2,
  Layers,
  Clapperboard,
  TrendingUp,
  Share2,
  Search,
  Check,
  ArrowUpRight,
} from 'lucide-react';
import { SERVICES_ITEMS } from '../data/agencyData';
import { BrandEyebrow } from './BrandMark';
import { EASE_EDITORIAL, VIEWPORT_ONCE, fadeUp } from '../utils/motionVariants';

const serviceIconMap = {
  Code2,
  Layers,
  Clapperboard,
  TrendingUp,
  Share2,
  Search,
};

export default function ServicesSection({ onSelectService }) {
  const [activeId, setActiveId] = useState(SERVICES_ITEMS[0].id);
  const activeService = SERVICES_ITEMS.find((s) => s.id === activeId) || SERVICES_ITEMS[0];
  const ActiveIcon = serviceIconMap[activeService.icon] || Layers;

  const handleEnquire = (serviceTitle) => {
    if (onSelectService) {
      onSelectService(serviceTitle);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#120D2B] bg-dark-grid py-20 sm:py-24 lg:py-28 text-white"
    >
      {/* Logo-Matched Ambient Glows */}
      <div
        className="pointer-events-none absolute -top-28 right-0 h-96 w-96 rounded-full opacity-25 blur-3xl"
        style={{ background: 'radial-gradient(circle, #7E3DF0, transparent 70%)' }}
      />
      <div
        className="pointer-events-none absolute -bottom-28 left-0 h-96 w-96 rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, #ED3D9C, transparent 70%)' }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/10 pb-8"
        >
          <div className="max-w-2xl">
            <BrandEyebrow primary="OUR" accent="SERVICES" dark />
            <h2 className="mt-4 font-wordmark text-3xl sm:text-4xl lg:text-[2.55rem] font-extrabold leading-[1.12] tracking-[-0.03em] text-white">
              End-to-End Digital Solutions{' '}
              <span className="text-logo-gradient">Under One Roof</span>
            </h2>
          </div>
          <p className="max-w-md text-[15px] font-normal leading-[1.7] text-[#C8C2DE]">
            Select any capability below to inspect deliverables across web engineering, brand
            design, video production, and growth marketing.
          </p>
        </motion.div>

        {/* Interactive Studio Spotlight */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12 items-start">
          {/* Left Interactive Service Index */}
          <div
            className="lg:col-span-5 divide-y divide-white/10 border-y border-white/10"
            role="tablist"
            aria-label="Agency services"
          >
            {SERVICES_ITEMS.map((service) => {
              const Icon = serviceIconMap[service.icon] || Layers;
              const isActive = service.id === activeService.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(service.id)}
                  className={`group flex w-full items-center justify-between gap-4 py-4 px-3 sm:px-4 text-left transition-all duration-200 rounded-xl ${
                    isActive
                      ? 'bg-[#1A1338] text-white'
                      : 'text-[#C8C2DE] hover:bg-[#1A1338]/55 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`tabular-nums text-xs font-bold tracking-wider ${
                        isActive ? 'text-[#C8FF3C]' : 'text-[#C8C2DE]/50'
                      }`}
                    >
                      {service.number}
                    </span>
                    <span
                      className={`logo-shape flex h-9 w-9 shrink-0 items-center justify-center transition-colors ${
                        isActive
                          ? 'bg-logo-gradient text-white shadow-sm'
                          : 'bg-[#0B081C] text-[#A977FF] border border-white/10'
                      }`}
                    >
                      <Icon className="h-4 w-4 stroke-[2.2]" />
                    </span>
                    <span className="font-wordmark text-base sm:text-[1.08rem] font-semibold tracking-[-0.015em] truncate">
                      {service.title}
                    </span>
                  </div>
                  <ArrowUpRight
                    className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                      isActive
                        ? 'text-[#C8FF3C]'
                        : 'text-[#C8C2DE]/45 group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Live Service Preview Stage */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.article
                key={activeService.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                className="overflow-hidden rounded-[1.75rem] border border-white/12 bg-[#0B081C] shadow-editorial"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-[#0B081C]">
                  <img
                    src={activeService.imageUrl}
                    alt={activeService.title}
                    className="agency-photo h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B081C] via-[#0B081C]/35 to-transparent" />
                  <div className="absolute bottom-4 left-6 right-6 flex items-center gap-3.5">
                    <span className="logo-shape flex h-11 w-11 items-center justify-center bg-logo-gradient text-white shadow-sm">
                      <ActiveIcon className="h-5 w-5 stroke-[2.2]" />
                    </span>
                    <div>
                      <span className="tabular-nums text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C8FF3C]">
                        Service {activeService.number}
                      </span>
                      <h3 className="font-wordmark text-xl sm:text-2xl font-bold tracking-[-0.02em] text-white">
                        {activeService.title}
                      </h3>
                    </div>
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  <p className="text-[15.5px] font-normal leading-[1.7] text-[#C8C2DE]">
                    {activeService.summary}
                  </p>

                  <div className="mt-6 border-t border-white/10 pt-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FF68B6]">
                      Included Scope &amp; Deliverables
                    </p>
                    <ul className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
                      {activeService.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2.5 text-[14px] text-white"
                        >
                          <Check className="h-4 w-4 shrink-0 text-[#C8FF3C]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                    <span className="text-xs text-[#C8C2DE]/80">
                      Tailored scope &amp; transparent milestone delivery
                    </span>
                    <button
                      type="button"
                      onClick={() => handleEnquire(activeService.title)}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#C8FF3C] px-6 py-2.5 text-sm font-bold text-[#120D2B] shadow-lime transition-transform hover:-translate-y-0.5"
                    >
                      <span>Enquire About {activeService.title}</span>
                      <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
                    </button>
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
