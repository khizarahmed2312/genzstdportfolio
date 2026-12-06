import React from 'react';
import { motion } from 'framer-motion';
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
      className="relative overflow-hidden bg-[#1D2D3D] py-20 sm:py-24 lg:py-28 text-[#F8F5E6]"
    >
      {/* Subtle Logo-Gradient Ambient Glow */}
      <div
        className="pointer-events-none absolute -top-28 right-0 h-80 w-80 rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, #00E4F1, transparent 70%)' }}
      />
      <div
        className="pointer-events-none absolute -bottom-28 left-0 h-80 w-80 rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, #FFB4DF, transparent 70%)' }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#F8F5E6]/12 pb-8"
        >
          <div className="max-w-2xl">
            <BrandEyebrow primary="03 • OUR" accent="SERVICES" dark />
            <h2 className="mt-4 font-wordmark text-3xl sm:text-4xl lg:text-[2.55rem] font-bold leading-[1.13] tracking-[-0.028em] text-[#F8F5E6]">
              End-to-End Digital Solutions{' '}
              <span className="text-logo-gradient">Under One Roof</span>
            </h2>
          </div>
          <p className="max-w-md text-[15px] font-normal leading-[1.7] text-[#F8F5E6]/75">
            From responsive websites and brand design to promotional video edits, social media
            calendars, and search visibility.
          </p>
        </motion.div>

        {/* 6 Service Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES_ITEMS.map((service, index) => {
            const Icon = serviceIconMap[service.icon] || Layers;
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.5, delay: index * 0.06, ease: EASE_EDITORIAL }}
                whileHover={{ y: -6 }}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#F8F5E6]/10 bg-[#152230] transition-colors duration-300 hover:border-[#00E4F1]/40"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#152230]">
                    <img
                      src={service.imageUrl}
                      alt={service.title}
                      loading="lazy"
                      className="agency-photo h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#152230] via-[#152230]/25 to-transparent" />
                    <div className="absolute bottom-3.5 left-5 flex h-10 w-10 items-center justify-center rounded-xl bg-logo-gradient text-[#1D2D3D] shadow-sm">
                      <Icon className="h-5 w-5 stroke-[2.2]" />
                    </div>
                    <span className="tabular-nums absolute top-3.5 right-4 rounded-full bg-[#1D2D3D]/90 border border-[#F8F5E6]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#12FBDD]">
                      {service.number}
                    </span>
                  </div>

                  <div className="p-6 pt-4">
                    <h3 className="font-wordmark text-[1.22rem] font-semibold tracking-[-0.02em] text-[#F8F5E6]">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-[14.5px] font-normal leading-[1.68] text-[#F8F5E6]/75">
                      {service.summary}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-[#F8F5E6]/10 pt-4">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2.5 text-[13.5px] text-[#F8F5E6]/85"
                        >
                          <Check className="h-3.5 w-3.5 shrink-0 text-[#12FBDD]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <button
                    type="button"
                    onClick={() => handleEnquire(service.title)}
                    className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#00E4F1] transition-colors hover:text-[#FFB4DF]"
                  >
                    <span>Enquire About {service.title}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
