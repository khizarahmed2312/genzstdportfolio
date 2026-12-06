import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { BRAND } from '../data/agencyData';
import { GenZLogoMark, SparkleIcon } from './BrandMark';

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#F8F5E6] pt-28 pb-20 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 border-b border-[#162336]/[0.08]"
    >
      {/* Subtle ambient light wash — understated & architectural */}
      <div
        className="pointer-events-none absolute -top-48 right-0 h-[520px] w-[520px] rounded-full opacity-25 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(2,99,255,0.22) 0%, rgba(0,228,241,0.14) 50%, transparent 75%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Headline & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            {/* Overline */}
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-8 rounded-full bg-brand-gradient" />
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#162336]/80">
                {BRAND.name} &mdash; {BRAND.tagline}
              </span>
            </div>

            {/* Monumental Agency Headline */}
            <h1 className="mt-6 font-wordmark text-[2.35rem] font-extrabold uppercase leading-[1.05] tracking-[-0.035em] text-[#162336] sm:text-5xl lg:text-[3.75rem]">
              WE TURN IDEAS INTO{' '}
              <span className="text-brand-gradient block sm:inline">
                DIGITAL EXPERIENCES.
              </span>
            </h1>

            {/* Supporting Copy */}
            <p className="mt-6 max-w-xl text-base sm:text-[1.125rem] font-normal leading-[1.72] text-[#425268]">
              {BRAND.heroSubheading}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <a
                href="#portfolio"
                className="group inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full bg-[#162336] px-7 py-3.5 text-[14.5px] font-semibold tracking-[-0.01em] text-[#F8F5E6] transition-all duration-200 hover:bg-[#0263FF] hover:text-white"
              >
                <span>Explore Our Work</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-[#162336]/25 bg-[#FDFBF3] px-7 py-3.5 text-[14.5px] font-semibold tracking-[-0.01em] text-[#162336] transition-all duration-200 hover:border-[#162336] hover:bg-[#EFEAD6]/60"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="h-4 w-4 text-[#0263FF]" />
              </a>
            </div>

            {/* Clean Architectural Discipline Strip */}
            <div className="mt-12 border-t border-[#162336]/12 pt-7 grid grid-cols-3 gap-6 max-w-xl">
              <div>
                <p className="tabular-nums text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0263FF]">
                  01 / Design
                </p>
                <p className="mt-1 text-[13.5px] sm:text-sm font-medium text-[#162336]">
                  Brand &amp; Visual Identity
                </p>
              </div>
              <div>
                <p className="tabular-nums text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6D28D9]">
                  02 / Technology
                </p>
                <p className="mt-1 text-[13.5px] sm:text-sm font-medium text-[#162336]">
                  Web &amp; E-Commerce
                </p>
              </div>
              <div>
                <p className="tabular-nums text-[11px] font-semibold uppercase tracking-[0.12em] text-[#D11E7B]">
                  03 / Growth
                </p>
                <p className="mt-1 text-[13.5px] sm:text-sm font-medium text-[#162336]">
                  Marketing, Reels &amp; SEO
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Executive Brand Showcase Bento */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="rounded-3xl border border-[#162336]/10 bg-[#FDFBF3] p-4 sm:p-5 shadow-editorial">
              {/* Primary Brand Identity Stage */}
              <div className="relative overflow-hidden rounded-2xl bg-[#162336] px-6 py-8 sm:py-10 text-center text-[#F8F5E6]">
                <div
                  className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-25 blur-2xl"
                  style={{ background: 'radial-gradient(circle, #00E4F1, transparent 70%)' }}
                />
                <div
                  className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full opacity-25 blur-2xl"
                  style={{ background: 'radial-gradient(circle, #FF6EC7, transparent 70%)' }}
                />

                <div className="relative z-10 flex flex-col items-center">
                  <div className="rounded-full bg-[#F8F5E6] p-2 ring-1 ring-white/15 shadow-lg">
                    <GenZLogoMark size="xl" variant="seamless" />
                  </div>
                  <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#0F1A29]/80 px-3.5 py-1 text-[11px] font-medium tracking-[0.1em] uppercase text-[#F8F5E6]/85">
                    <SparkleIcon className="h-3 w-3 text-[#00E4F1]" />
                    <span>Creative Digital Studio</span>
                  </div>
                </div>
              </div>

              {/* Dual Project Preview Strip */}
              <div className="mt-3.5 grid grid-cols-2 gap-3.5">
                <a
                  href="#portfolio"
                  className="group relative overflow-hidden rounded-xl border border-[#162336]/10 bg-[#0F1A29] aspect-[16/10]"
                >
                  <img
                    src="/images/portfolio/pulsecare-web.jpg"
                    alt="Web UI design showcase"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1422]/85 via-transparent to-transparent" />
                  <span className="absolute bottom-2.5 left-3 text-[11px] font-medium text-[#F8F5E6]">
                    Web Platforms
                  </span>
                </a>

                <a
                  href="#portfolio"
                  className="group relative overflow-hidden rounded-xl border border-[#162336]/10 bg-[#0F1A29] aspect-[16/10]"
                >
                  <img
                    src="/images/portfolio/kinetix-ecommerce.jpg"
                    alt="Digital product storefront showcase"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1422]/85 via-transparent to-transparent" />
                  <span className="absolute bottom-2.5 left-3 text-[11px] font-medium text-[#F8F5E6]">
                    Brand &amp; Storefronts
                  </span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
