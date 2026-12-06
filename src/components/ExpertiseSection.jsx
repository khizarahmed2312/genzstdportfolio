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
        {/* Editorial Split Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#162336]/10 pb-8">
          <div className="max-w-xl">
            <p className="tabular-nums text-xs font-semibold uppercase tracking-[0.16em] text-[#0263FF]">
              02 / Our Expertise
            </p>
            <h2 className="mt-3 font-wordmark text-3xl sm:text-4xl lg:text-[2.5rem] font-bold leading-[1.13] tracking-[-0.028em] text-[#162336]">
              Core Capabilities Built Around Digital Craft
            </h2>
          </div>
          <p className="max-w-md text-[15px] font-normal leading-[1.7] text-[#4A596D]">
            Six core disciplines working together to shape how audiences discover, trust, and
            engage with your brand online.
          </p>
        </div>

        {/* 6 Frameless Editorial Cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {EXPERTISE_ITEMS.map((item, idx) => {
            const Icon = iconMap[item.icon] || Sparkles;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#162336]/[0.08] bg-[#FDFBF3] shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-[#162336]/20 hover:shadow-editorial"
              >
                {/* Edge-to-Edge Photograph */}
                <div className="relative aspect-[16/10] overflow-hidden bg-[#162336]">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F1A29]/60 via-transparent to-transparent" />
                  <div className="absolute bottom-3.5 left-4 flex h-9 w-9 items-center justify-center rounded-lg bg-[#FDFBF3]/95 text-[#162336] shadow-sm">
                    <Icon className="h-4 w-4 text-[#0263FF]" />
                  </div>
                  <span className="tabular-nums absolute top-3.5 right-4 rounded-full bg-[#0F1A29]/75 backdrop-blur-sm px-2.5 py-0.5 text-[11px] font-medium text-[#F8F5E6]">
                    0{idx + 1}
                  </span>
                </div>

                {/* Card Copy */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-wordmark text-[1.15rem] font-semibold tracking-[-0.018em] text-[#162336]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[14.5px] font-normal leading-[1.68] text-[#4A596D]">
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
