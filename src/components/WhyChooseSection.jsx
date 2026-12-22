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
    <section id="why-us" className="relative bg-[#FAFAFF] py-20 sm:py-24 lg:py-28">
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
            <BrandEyebrow primary="WHY" accent="GENZ STUDIO" />

            <h2 className="mt-4 font-wordmark text-3xl sm:text-4xl font-extrabold leading-[1.12] tracking-[-0.03em] text-[#120D2B]">
              Designed for Clarity,{' '}
              <span className="text-brand-gradient">Built for Consistency</span>
            </h2>

            <p className="mt-4 text-[15px] font-normal leading-[1.7] text-[#595373]">
              Instead of coordinating separate freelancers for branding, web development,
              video editing, and marketing, partner with one cohesive creative studio.
            </p>

            <div className="mt-8 overflow-hidden rounded-[1.5rem] rounded-bl-lg border border-[#120D2B]/12 bg-[#120D2B] text-white shadow-editorial">
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C8FF3C]">
                    Studio Standard
                  </p>
                  <SparkleIcon className="h-4 w-4 text-[#C8FF3C]" />
                </div>
                <p className="mt-2.5 text-[14.5px] font-normal leading-[1.68] text-[#C8C2DE]">
                  Every deliverable—from a landing page to an Instagram Reel—is aligned to your
                  brand&apos;s exact visual identity and commercial goals.
                </p>
                <a
                  href="#contact"
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#C8FF3C] px-5 py-2.5 text-[13.5px] font-bold text-[#120D2B] shadow-lime transition-transform hover:-translate-y-0.5"
                >
                  <span>Start a Conversation</span>
                  <ArrowRight className="h-4 w-4 stroke-[2.5]" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Typographic Advantage Grid */}
          <div className="lg:col-span-8 grid gap-5 sm:grid-cols-2">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const Icon = iconMap[item.icon] || Sparkles;
              return (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.45, delay: idx * 0.05, ease: EASE_EDITORIAL }}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#120D2B]/10 bg-white p-6 sm:p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-[#7E3DF0]/40 hover:shadow-editorial"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <div className="logo-shape flex h-11 w-11 items-center justify-center bg-logo-gradient text-white transition-transform duration-300 group-hover:scale-105 shadow-sm">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="tabular-nums font-wordmark text-sm font-bold text-[#120D2B]/25 group-hover:text-[#ED3D9C] transition-colors">
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="mt-5 font-wordmark text-[1.15rem] font-bold tracking-[-0.018em] text-[#120D2B] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[14.5px] font-normal leading-[1.68] text-[#595373]">
                      {item.description}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
