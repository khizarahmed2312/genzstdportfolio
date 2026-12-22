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
  const [featured, second, ...rest] = EXPERTISE_ITEMS;
  const FeaturedIcon = iconMap[featured.icon] || Sparkles;
  const SecondIcon = iconMap[second.icon] || Megaphone;

  return (
    <section id="expertise" className="relative bg-[#F3F0FA] py-20 sm:py-24 lg:py-28">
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
            <BrandEyebrow primary="OUR" accent="EXPERTISE" />
            <h2 className="mt-4 font-wordmark text-3xl sm:text-4xl lg:text-[2.55rem] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#120D2B]">
              Core Capabilities Built Around{' '}
              <span className="text-brand-gradient">Digital Craft</span>
            </h2>
          </div>
          <p className="max-w-md text-[15px] font-normal leading-[1.7] text-[#595373]">
            Six core disciplines working together to shape how audiences discover, trust, and
            engage with your brand online.
          </p>
        </motion.div>

        {/* Asymmetric Bento Layout */}
        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* Featured Wide Obsidian Card */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
            className="group lg:col-span-7 grid sm:grid-cols-12 overflow-hidden rounded-[1.75rem] rounded-bl-lg border border-[#120D2B]/10 bg-[#120D2B] text-white shadow-editorial"
          >
            <div className="relative sm:col-span-6 min-h-[240px] overflow-hidden bg-[#0B081C]">
              <img
                src={featured.imageUrl}
                alt={featured.title}
                loading="lazy"
                className="agency-photo h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-[#120D2B]/70 via-transparent to-transparent" />
            </div>
            <div className="sm:col-span-6 flex flex-col justify-between p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <span className="logo-shape flex h-11 w-11 items-center justify-center bg-logo-gradient text-white shadow-sm">
                  <FeaturedIcon className="h-5 w-5 stroke-[2.2]" />
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C8FF3C]">
                  Core Discipline
                </span>
              </div>
              <div className="mt-8 sm:mt-0">
                <h3 className="font-wordmark text-2xl font-bold tracking-[-0.022em] text-white">
                  {featured.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-[1.7] text-[#C8C2DE]">
                  {featured.description}
                </p>
              </div>
            </div>
          </motion.article>

          {/* Second Spotlight Card */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.5, delay: 0.06, ease: EASE_EDITORIAL }}
            className="group lg:col-span-5 relative flex flex-col justify-between overflow-hidden rounded-[1.75rem] border border-[#120D2B]/10 bg-white shadow-card hover:shadow-editorial transition-shadow duration-300"
          >
            <div className="relative aspect-[16/9] overflow-hidden bg-[#120D2B]">
              <img
                src={second.imageUrl}
                alt={second.title}
                loading="lazy"
                className="agency-photo h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#120D2B]/80 via-[#120D2B]/15 to-transparent" />
              <div className="logo-shape absolute bottom-3.5 left-5 flex h-10 w-10 items-center justify-center bg-[#C8FF3C] text-[#120D2B]">
                <SecondIcon className="h-5 w-5" />
              </div>
            </div>
            <div className="p-6 sm:p-7">
              <h3 className="font-wordmark text-xl font-bold tracking-[-0.02em] text-[#120D2B]">
                {second.title}
              </h3>
              <p className="mt-2 text-[14.5px] leading-[1.68] text-[#595373]">
                {second.description}
              </p>
            </div>
          </motion.article>

          {/* Remaining 4 Disciplines */}
          {rest.map((item, idx) => {
            const Icon = iconMap[item.icon] || Sparkles;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.45, delay: 0.08 + idx * 0.05, ease: EASE_EDITORIAL }}
                className="group lg:col-span-3 sm:col-span-6 flex flex-col justify-between overflow-hidden rounded-2xl border border-[#120D2B]/10 bg-white p-5 sm:p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-[#7E3DF0]/40 hover:shadow-editorial"
              >
                <div>
                  <div className="relative mb-5 aspect-[16/10] overflow-hidden rounded-xl bg-[#120D2B]">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      loading="lazy"
                      className="agency-photo h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#120D2B]/70 via-transparent to-transparent" />
                    <div className="logo-shape absolute bottom-2.5 left-2.5 flex h-9 w-9 items-center justify-center bg-[#120D2B] text-[#C8FF3C] ring-1 ring-white/20">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>
                  <h3 className="font-wordmark text-[1.12rem] font-bold tracking-[-0.018em] text-[#120D2B]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[14px] font-normal leading-[1.65] text-[#595373]">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
