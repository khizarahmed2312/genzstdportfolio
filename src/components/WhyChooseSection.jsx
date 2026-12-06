import React from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Layers,
  Compass,
  MessageCircle,
  ShieldCheck,
  SlidersHorizontal,
  ArrowRight,
} from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '../data/agencyData';
import { BrandEyebrow, SparkleIcon } from './BrandMark';
import { EASE_EDITORIAL, VIEWPORT_ONCE, fadeUp } from '../utils/motionVariants';

const iconMap = {
  Sparkles,
  Layers,
  Compass,
  MessageCircle,
  ShieldCheck,
  SlidersHorizontal,
};

export default function WhyChooseSection() {
  return (
    <section id="why-us" className="relative bg-[#F8F5E6] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left Sticky Summary */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="lg:col-span-4 lg:sticky lg:top-28"
          >
            <BrandEyebrow primary="08 • WHY CHOOSE" accent="GENZ STUDIO" />

            <h2 className="mt-4 font-wordmark text-3xl sm:text-4xl font-bold leading-[1.13] tracking-[-0.028em] text-[#1D2D3D]">
              Designed for Clarity,{' '}
              <span className="text-brand-gradient">Built for Consistency</span>
            </h2>

            <p className="mt-4 text-[15px] font-normal leading-[1.7] text-[#4D5E72]">
              Instead of coordinating separate freelancers for branding, web development,
              video editing, and marketing, partner with one cohesive creative studio.
            </p>

            <div className="mt-8 overflow-hidden rounded-2xl border border-[#1D2D3D]/15 bg-[#1D2D3D] text-[#F8F5E6] shadow-editorial">
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#12FBDD]">
                    Studio Standard
                  </p>
                  <SparkleIcon className="h-4 w-4 text-[#FFB4DF]" />
                </div>
                <p className="mt-2.5 text-[14.5px] font-normal leading-[1.68] text-[#F8F5E6]/85">
                  Every deliverable—from a landing page to an Instagram Reel—is aligned to your
                  brand&apos;s exact visual identity and commercial goals.
                </p>
                <a
                  href="#contact"
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-logo-gradient px-5 py-2.5 text-[13.5px] font-semibold text-[#1D2D3D] transition-transform hover:-translate-y-0.5"
                >
                  <span>Start a Conversation</span>
                  <ArrowRight className="h-4 w-4 stroke-[2.5]" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right 6 Cards */}
          <div className="lg:col-span-8 grid gap-6 sm:grid-cols-2">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const Icon = iconMap[item.icon] || Sparkles;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.48, delay: idx * 0.05, ease: EASE_EDITORIAL }}
                  whileHover={{ y: -5 }}
                  className="group overflow-hidden rounded-2xl border border-[#1D2D3D]/10 bg-[#FDFBF3] shadow-card transition-shadow duration-300 hover:border-[#1D2D3D]/25 hover:shadow-editorial"
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-[#1D2D3D]">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      loading="lazy"
                      className="agency-photo h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1D2D3D]/75 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-4 flex h-9 w-9 items-center justify-center rounded-xl bg-[#1D2D3D] text-[#12FBDD] ring-1 ring-[#F8F5E6]/25 shadow-sm">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>

                  <div className="p-5 sm:p-6">
                    <h3 className="font-wordmark text-[1.1rem] font-semibold tracking-[-0.018em] text-[#1D2D3D] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[14px] font-normal leading-[1.68] text-[#4D5E72]">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
