import React from 'react';
import { motion } from 'framer-motion';
import { Eye, Target, Compass } from 'lucide-react';
import { ABOUT_DATA } from '../data/agencyData';
import { BrandEyebrow, GenZLogoMark } from './BrandMark';
import { EASE_EDITORIAL, VIEWPORT_ONCE } from '../utils/motionVariants';

const pillarIcons = {
  vision: Eye,
  mission: Target,
  approach: Compass,
};

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28 border-b border-[#120D2B]/10 text-[#120D2B]"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Visual Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-[2rem] rounded-bl-xl border border-[#120D2B]/12 bg-[#120D2B] shadow-editorial text-white">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src="/images/about-studio.jpg"
                  alt="GenZ Studio creative team collaborating on digital strategy"
                  loading="lazy"
                  className="agency-photo h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#120D2B] via-[#120D2B]/25 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-center gap-3">
                  <GenZLogoMark size="xs" />
                  <div>
                    <p className="font-wordmark text-sm font-extrabold tracking-[-0.01em] text-white">
                      GENZ STUDIO
                    </p>
                    <p className="text-[11px] font-medium text-[#C8FF3C]">
                      Marketing &amp; Creative Agency
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 bg-[#0B081C] py-4 text-center">
                <div className="px-2">
                  <p className="text-xs font-semibold text-[#A977FF]">Design</p>
                  <p className="mt-0.5 text-[11px] text-[#C8C2DE]">Identity &amp; UI</p>
                </div>
                <div className="px-2">
                  <p className="text-xs font-semibold text-[#FF68B6]">Technology</p>
                  <p className="mt-0.5 text-[11px] text-[#C8C2DE]">Web &amp; SEO</p>
                </div>
                <div className="px-2">
                  <p className="text-xs font-semibold text-[#C8FF3C]">Marketing</p>
                  <p className="mt-0.5 text-[11px] text-[#C8C2DE]">Social &amp; Reels</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Editorial Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE_EDITORIAL }}
            className="lg:col-span-7"
          >
            <BrandEyebrow primary="ABOUT" accent="GENZ STUDIO" />

            <h2 className="mt-4 font-wordmark text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#120D2B]">
              Creativity Meets{' '}
              <span className="text-brand-gradient">Digital Innovation</span>
            </h2>

            <p className="mt-5 max-w-[66ch] text-[15.5px] sm:text-[1.06rem] font-normal leading-[1.74] text-[#595373]">
              {ABOUT_DATA.intro}
            </p>

            {/* Architectural Hairline-Divided Pillars */}
            <div className="mt-9 divide-y divide-[#120D2B]/10 border-y border-[#120D2B]/10">
              {ABOUT_DATA.pillars.map((pillar, idx) => {
                const Icon = pillarIcons[pillar.id] || Compass;
                return (
                  <motion.div
                    key={pillar.id}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT_ONCE}
                    transition={{ duration: 0.4, delay: 0.06 * idx, ease: EASE_EDITORIAL }}
                    className="group flex items-start gap-4 sm:gap-5 py-5 transition-colors hover:bg-[#F3F0FA]/70 px-2 sm:px-3 -mx-2 sm:-mx-3 rounded-xl"
                  >
                    <div className="logo-shape flex h-10 w-10 shrink-0 items-center justify-center bg-logo-gradient text-white transition-transform duration-300 group-hover:scale-105 shadow-sm">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-wordmark text-[1.08rem] font-bold tracking-[-0.015em] text-[#120D2B]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-[14.5px] font-normal leading-[1.68] text-[#595373]">
                        {pillar.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
