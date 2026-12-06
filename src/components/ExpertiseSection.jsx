import React from 'react';
import { motion } from 'framer-motion';
import {
  Palette,
  Megaphone,
  MessageSquareHeart,
  Sparkles,
  Globe,
  SearchCheck,
} from 'lucide-react';
import { EXPERTISE_ITEMS } from '../data/agencyData';
import { BrandEyebrow } from './BrandMark';
import { EASE_EDITORIAL, VIEWPORT_ONCE, fadeUp } from '../utils/motionVariants';

const iconMap = {
  Palette,
  Megaphone,
  MessageSquareHeart,
  Sparkles,
  Globe,
  SearchCheck,
};

export default function ExpertiseSection() {
  return (
    <section id="expertise" className="relative bg-[#F8F5E6] py-20 sm:py-24 lg:py-28">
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
            <BrandEyebrow primary="02 • OUR" accent="EXPERTISE" />
            <h2 className="mt-4 font-wordmark text-3xl sm:text-4xl lg:text-[2.5rem] font-bold leading-[1.13] tracking-[-0.028em] text-[#1D2D3D]">
              Core Capabilities Built Around{' '}
              <span className="text-brand-gradient">Digital Craft</span>
            </h2>
          </div>
          <p className="max-w-md text-[15px] font-normal leading-[1.7] text-[#4D5E72]">
            Six core disciplines working together to shape how audiences discover, trust, and
            engage with your brand online.
          </p>
        </motion.div>

        {/* 6 Logo-Themed Expertise Cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {EXPERTISE_ITEMS.map((item, idx) => {
            const Icon = iconMap[item.icon] || Sparkles;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.5, delay: idx * 0.06, ease: EASE_EDITORIAL }}
                whileHover={{ y: -6 }}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#1D2D3D]/10 bg-[#FDFBF3] shadow-card transition-shadow duration-300 hover:border-[#1D2D3D]/25 hover:shadow-editorial"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#1D2D3D]">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    loading="lazy"
                    className="agency-photo h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1D2D3D]/80 via-[#1D2D3D]/15 to-transparent" />
                  <div className="absolute bottom-3.5 left-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#1D2D3D] text-[#12FBDD] ring-1 ring-[#F8F5E6]/25 shadow-sm">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="tabular-nums absolute top-3.5 right-4 rounded-full bg-[#F8F5E6]/95 px-2.5 py-0.5 text-[11px] font-semibold text-[#1D2D3D]">
                    0{idx + 1}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-wordmark text-[1.16rem] font-semibold tracking-[-0.018em] text-[#1D2D3D]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[14.5px] font-normal leading-[1.68] text-[#4D5E72]">
                      {item.description}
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
