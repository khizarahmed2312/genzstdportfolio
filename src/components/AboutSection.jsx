import React from 'react';
import { motion } from 'framer-motion';
import { Eye, Target, Compass } from 'lucide-react';
import { ABOUT_DATA } from '../data/agencyData';

const pillarIcons = {
  vision: Eye,
  mission: Target,
  approach: Compass,
};

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#121E2F] py-20 sm:py-24 lg:py-28 text-[#F8F5E6]"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Image Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0B1422] shadow-editorial">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src="/images/about-studio.jpg"
                  alt="GenZ Studio creative team collaborating on digital strategy"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1422]/90 via-[#121E2F]/25 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#00E4F1]">
                    GenZ Studio
                  </p>
                  <p className="mt-1 text-base font-medium leading-snug text-[#F8F5E6]">
                    Design, technology, and digital marketing aligned under one roof.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 bg-[#0F1A29] py-4 text-center">
                <div className="px-2">
                  <p className="text-xs font-semibold text-[#F8F5E6]">Design</p>
                  <p className="mt-0.5 text-[11px] text-[#F8F5E6]/55">Identity &amp; UI</p>
                </div>
                <div className="px-2">
                  <p className="text-xs font-semibold text-[#F8F5E6]">Technology</p>
                  <p className="mt-0.5 text-[11px] text-[#F8F5E6]/55">Web &amp; SEO</p>
                </div>
                <div className="px-2">
                  <p className="text-xs font-semibold text-[#F8F5E6]">Marketing</p>
                  <p className="mt-0.5 text-[11px] text-[#F8F5E6]/55">Social &amp; Reels</p>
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
            <p className="tabular-nums text-xs font-semibold uppercase tracking-[0.16em] text-[#00E4F1]">
              01 / {ABOUT_DATA.eyebrow}
            </p>

            <h2 className="mt-3 font-wordmark text-3xl sm:text-4xl lg:text-[2.6rem] font-bold leading-[1.13] tracking-[-0.028em] text-[#F8F5E6]">
              {ABOUT_DATA.heading}
            </h2>

            <p className="mt-5 text-[15.5px] sm:text-[1.06rem] font-normal leading-[1.74] text-[#F8F5E6]/75">
              {ABOUT_DATA.intro}
            </p>

            {/* Vision, Mission, Approach */}
            <div className="mt-9 divide-y divide-white/10 border-y border-white/10">
              {ABOUT_DATA.pillars.map((pillar) => {
                const Icon = pillarIcons[pillar.id] || Compass;
                return (
                  <div
                    key={pillar.id}
                    className="flex items-start gap-4 py-5"
                  >
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/12 bg-[#162336] text-[#00E4F1]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="font-wordmark text-[1.08rem] font-semibold tracking-[-0.015em] text-[#F8F5E6]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-[14.5px] font-normal leading-[1.68] text-[#F8F5E6]/70">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
