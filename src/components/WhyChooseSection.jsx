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
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <p className="tabular-nums text-xs font-semibold uppercase tracking-[0.16em] text-[#0263FF]">
              08 / Why Choose GenZ Studio
            </p>

            <h2 className="mt-3 font-wordmark text-3xl sm:text-4xl font-bold leading-[1.13] tracking-[-0.028em] text-[#162336]">
              Designed for Clarity, Built for Consistency
            </h2>

            <p className="mt-4 text-[15px] font-normal leading-[1.7] text-[#4A596D]">
              Instead of coordinating separate freelancers for branding, web development,
              video editing, and marketing, partner with one cohesive creative studio.
            </p>

            <div className="mt-8 rounded-2xl border border-[#162336]/10 bg-[#121E2F] p-6 text-[#F8F5E6]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#00E4F1]">
                Studio Standard
              </p>
              <p className="mt-2.5 text-[14.5px] font-normal leading-[1.68] text-[#F8F5E6]/85">
                Every deliverable—from a landing page to an Instagram Reel—is aligned to your
                brand&apos;s exact visual identity and commercial goals.
              </p>
              <a
                href="#contact"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#F8F5E6] px-5 py-2.5 text-[13.5px] font-semibold text-[#121E2F] transition-colors hover:bg-[#00E4F1]"
              >
                <span>Start a Conversation</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right 6 Frameless Cards */}
          <div className="lg:col-span-8 grid gap-6 sm:grid-cols-2">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const Icon = iconMap[item.icon] || Sparkles;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.04 }}
                  className="group overflow-hidden rounded-2xl border border-[#162336]/[0.08] bg-[#FDFBF3] shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-[#162336]/20 hover:shadow-editorial"
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-[#162336]">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F1A29]/60 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-4 flex h-9 w-9 items-center justify-center rounded-lg bg-[#FDFBF3]/95 text-[#0263FF] shadow-sm">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>

                  <div className="p-5 sm:p-6">
                    <h3 className="font-wordmark text-[1.1rem] font-semibold tracking-[-0.018em] text-[#162336] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[14px] font-normal leading-[1.68] text-[#4A596D]">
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
