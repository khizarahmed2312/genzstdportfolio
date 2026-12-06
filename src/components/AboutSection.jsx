import React from 'react';
import { motion } from 'framer-motion';
import { Eye, Target, Compass } from 'lucide-react';
import { ABOUT_DATA } from '../data/agencyData';
import { BrandEyebrow, GenZLogoMark, SparkleIcon } from './BrandMark';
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
      className="relative overflow-hidden bg-[#FDFBF3] py-20 sm:py-24 lg:py-28 border-b border-[#1D2D3D]/10 text-[#1D2D3D]"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Visual Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-3xl border border-[#1D2D3D]/15 bg-[#1D2D3D] shadow-editorial text-[#F8F5E6]">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src="/images/about-studio.jpg"
                  alt="GenZ Studio creative team collaborating on digital strategy"
                  loading="lazy"
                  className="agency-photo h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1D2D3D] via-[#1D2D3D]/30 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-center gap-3">
                  <GenZLogoMark size="xs" />
                  <div>
                    <p className="font-wordmark text-sm font-bold text-[#F8F5E6]">
                      GENZ STUDIO
                    </p>
                    <p className="text-[11px] font-medium text-[#12FBDD]">
                      Creative Digital Solutions Agency
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 divide-x divide-[#F8F5E6]/12 border-t border-[#F8F5E6]/12 bg-[#152230] py-4 text-center">
                <div className="px-2">
                  <p className="text-xs font-semibold text-[#00E4F1]">Design</p>
                  <p className="mt-0.5 text-[11px] text-[#F8F5E6]/65">Identity &amp; UI</p>
                </div>
                <div className="px-2">
                  <p className="text-xs font-semibold text-[#12FBDD]">Technology</p>
                  <p className="mt-0.5 text-[11px] text-[#F8F5E6]/65">Web &amp; SEO</p>
                </div>
                <div className="px-2">
                  <p className="text-xs font-semibold text-[#FFB4DF]">Marketing</p>
                  <p className="mt-0.5 text-[11px] text-[#F8F5E6]/65">Social &amp; Reels</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <BrandEyebrow primary="01 • ABOUT" accent="GENZ STUDIO" />

            <h2 className="mt-4 font-wordmark text-3xl sm:text-4xl lg:text-[2.6rem] font-bold leading-[1.13] tracking-[-0.028em] text-[#1D2D3D]">
              Creativity Meets{' '}
              <span className="text-brand-gradient">Digital Innovation</span>
            </h2>

            <p className="mt-5 text-[15.5px] sm:text-[1.06rem] font-normal leading-[1.74] text-[#4D5E72]">
              {ABOUT_DATA.intro}
            </p>

            {/* Vision, Mission, Approach Cards */}
            <div className="mt-8 grid gap-4">
              {ABOUT_DATA.pillars.map((pillar, idx) => {
                const Icon = pillarIcons[pillar.id] || Compass;
                return (
                  <motion.div
                    key={pillar.id}
                    initial={{ opacity: 0, x: 18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={VIEWPORT_ONCE}
                    transition={{ duration: 0.45, delay: 0.1 + idx * 0.08, ease: EASE_EDITORIAL }}
                    whileHover={{ x: 4 }}
                    className="group relative flex items-start gap-4 overflow-hidden rounded-2xl border border-[#1D2D3D]/12 bg-[#F8F5E6] p-5 transition-colors duration-300 hover:border-[#0263FF]/40 hover:shadow-card"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1D2D3D] text-[#12FBDD] shadow-sm">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3 className="font-wordmark text-[1.1rem] font-semibold tracking-[-0.015em] text-[#1D2D3D]">
                          {pillar.title}
                        </h3>
                        <SparkleIcon className="h-4 w-4 text-[#C81D77] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                      </div>
                      <p className="mt-1 text-[14.5px] font-normal leading-[1.68] text-[#4D5E72]">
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
