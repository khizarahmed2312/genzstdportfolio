import React from 'react';
import { motion } from 'framer-motion';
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
  return (
    <section id="industries" className="relative bg-[#F8F5E6] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#1D2D3D]/12 pb-8"
        >
          <div className="max-w-xl">
            <BrandEyebrow primary="04 • INDUSTRIES" accent="WE SERVE" />
            <h2 className="mt-4 font-wordmark text-3xl sm:text-4xl lg:text-[2.5rem] font-bold leading-[1.13] tracking-[-0.028em] text-[#1D2D3D]">
              Tailored Digital Solutions Across{' '}
              <span className="text-brand-gradient">Diverse Sectors</span>
            </h2>
          </div>
          <p className="max-w-md text-[15px] font-normal leading-[1.7] text-[#4D5E72]">
            Every sector speaks to a distinct audience. We adapt design direction, content
            formats, and digital strategy to fit your market.
          </p>
        </motion.div>

        {/* 9 Industry Cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES_ITEMS.map((industry, idx) => {
            const Icon = industryIcons[industry.icon] || Rocket;
            return (
              <motion.article
                key={industry.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.45, delay: idx * 0.04, ease: EASE_EDITORIAL }}
                whileHover={{ y: -5 }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#1D2D3D]/10 bg-[#FDFBF3] shadow-card transition-shadow duration-300 hover:border-[#1D2D3D]/25 hover:shadow-editorial"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#1D2D3D]">
                  <img
                    src={industry.imageUrl}
                    alt={industry.title}
                    loading="lazy"
                    className="agency-photo h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1D2D3D]/80 via-[#1D2D3D]/15 to-transparent" />
                  <span className="absolute bottom-3.5 left-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#1D2D3D] text-[#12FBDD] ring-1 ring-[#F8F5E6]/25 shadow-sm">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="absolute top-3.5 right-4 rounded-full bg-[#F8F5E6]/95 px-2.5 py-0.5 text-[10.5px] font-semibold text-[#1D2D3D]">
                    {industry.tag}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-wordmark text-[1.16rem] font-semibold tracking-[-0.018em] text-[#1D2D3D]">
                      {industry.title}
                    </h3>
                    <p className="mt-2 text-[14.5px] font-normal leading-[1.68] text-[#4D5E72]">
                      {industry.description}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
