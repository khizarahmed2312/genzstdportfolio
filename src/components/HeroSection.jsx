import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { BRAND } from '../data/agencyData';
import { GenZLogoMark, SparkleIcon, BrandEyebrow } from './BrandMark';
import { EASE_EDITORIAL, staggerContainer, staggerItem } from '../utils/motionVariants';

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#F8F5E6] pt-28 pb-20 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28"
    >
      {/* Subtle breathing ambient washes derived from the logo palette */}
      <motion.div
        animate={{ scale: [1, 1.08, 1], opacity: [0.28, 0.38, 0.28] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-40 right-0 h-[500px] w-[500px] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(0,228,241,0.28) 0%, rgba(2,99,255,0.12) 52%, transparent 75%)',
        }}
      />
      <motion.div
        animate={{ scale: [1.06, 1, 1.06], opacity: [0.28, 0.38, 0.28] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -bottom-36 left-0 h-[440px] w-[440px] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(255,180,223,0.38) 0%, rgba(214,180,232,0.18) 52%, transparent 75%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Staggered Editorial Entrance */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 text-center lg:text-left"
          >
            <motion.div variants={staggerItem}>
              <BrandEyebrow
                primary="YOUR ONE-STOP"
                accent="DIGITAL SOLUTIONS PARTNER"
              />
            </motion.div>

            <motion.h1
              variants={staggerItem}
              className="mt-6 font-wordmark text-[2.3rem] font-extrabold uppercase leading-[1.06] tracking-[-0.032em] text-[#1D2D3D] sm:text-5xl lg:text-[3.7rem]"
            >
              WE TURN IDEAS INTO{' '}
              <span className="text-brand-gradient block sm:inline">
                DIGITAL EXPERIENCES.
              </span>
            </motion.h1>

            <motion.p
              variants={staggerItem}
              className="mt-6 mx-auto lg:mx-0 max-w-xl text-base sm:text-[1.125rem] font-normal leading-[1.72] text-[#4D5E72]"
            >
              {BRAND.heroSubheading}
            </motion.p>

            {/* Balanced Dual CTAs */}
            <motion.div
              variants={staggerItem}
              className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3.5"
            >
              <motion.a
                href="#portfolio"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="group inline-flex h-[52px] items-center justify-center gap-3 rounded-full bg-[#1D2D3D] pl-7 pr-2.5 text-[14.5px] font-semibold text-[#F8F5E6] shadow-editorial transition-shadow duration-300 hover:shadow-glow"
              >
                <span>Explore Our Work</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-logo-gradient text-[#1D2D3D] transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowRight className="h-4 w-4 stroke-[2.5]" />
                </span>
              </motion.a>

              <motion.a
                href="#contact"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="group inline-flex h-[52px] items-center justify-center gap-2 rounded-full border-[1.5px] border-[#1D2D3D]/25 bg-[#FDFBF3] px-7 text-[14.5px] font-semibold text-[#1D2D3D] transition-colors duration-200 hover:border-[#1D2D3D] hover:bg-[#1D2D3D] hover:text-[#F8F5E6]"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="h-4 w-4 text-[#C81D77] transition-colors group-hover:text-[#FFB4DF]" />
              </motion.a>
            </motion.div>

            {/* Clean Architectural 3-Column Discipline Strip */}
            <motion.div
              variants={staggerItem}
              className="mt-12 border-t border-[#1D2D3D]/12 pt-7 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-xl mx-auto lg:mx-0 text-left"
            >
              <div>
                <p className="tabular-nums text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0263FF]">
                  01 / Design
                </p>
                <p className="mt-1 text-[14px] font-medium text-[#1D2D3D]">
                  Branding, Logos &amp; Graphics
                </p>
              </div>
              <div>
                <p className="tabular-nums text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0099B8]">
                  02 / Technology
                </p>
                <p className="mt-1 text-[14px] font-medium text-[#1D2D3D]">
                  Websites, Stores &amp; SEO
                </p>
              </div>
              <div>
                <p className="tabular-nums text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C81D77]">
                  03 / Growth
                </p>
                <p className="mt-1 text-[14px] font-medium text-[#1D2D3D]">
                  Reels, Social &amp; Campaigns
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Animated Brand Emblem & Featured Work */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: EASE_EDITORIAL }}
            className="lg:col-span-5 flex flex-col items-center"
          >
            {/* Seamless Logo Emblem Presentation with Orbital Ring & Twinkling Sparkles */}
            <div className="relative flex items-center justify-center py-4">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 54, repeat: Infinity, ease: 'linear' }}
                className="pointer-events-none absolute h-[296px] w-[296px] sm:h-[346px] sm:w-[346px] rounded-full border border-dashed border-[#1D2D3D]/18"
              />
              <motion.div
                animate={{ y: [-4, 4, -4], scale: [1, 1.12, 1], opacity: [0.8, 1, 0.8] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-3 right-6"
              >
                <SparkleIcon className="h-5 w-5 text-[#1D2D3D]" />
              </motion.div>
              <motion.div
                animate={{ y: [4, -4, 4], scale: [1, 1.15, 1], opacity: [0.75, 1, 0.75] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute bottom-4 left-6"
              >
                <SparkleIcon className="h-4 w-4 text-[#C81D77]" />
              </motion.div>

              <motion.div
                animate={{ y: [-3, 3, -3] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              >
                <GenZLogoMark size="hero" variant="seamless" />
              </motion.div>
            </div>

            {/* Clean Dual Showcase Strip */}
            <div className="mt-6 grid w-full grid-cols-2 gap-3.5">
              <motion.a
                href="#portfolio"
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                className="group relative overflow-hidden rounded-2xl border border-[#1D2D3D]/12 bg-[#1D2D3D] aspect-[16/10] shadow-card hover:shadow-editorial"
              >
                <img
                  src="/images/portfolio/pulsecare-web.jpg"
                  alt="Web UI design showcase"
                  className="agency-photo h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1D2D3D]/85 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-3.5 text-[11.5px] font-semibold text-[#F8F5E6]">
                  Web Platforms
                </span>
              </motion.a>

              <motion.a
                href="#portfolio"
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                className="group relative overflow-hidden rounded-2xl border border-[#1D2D3D]/12 bg-[#1D2D3D] aspect-[16/10] shadow-card hover:shadow-editorial"
              >
                <img
                  src="/images/portfolio/kinetix-ecommerce.jpg"
                  alt="Digital storefront showcase"
                  className="agency-photo h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1D2D3D]/85 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-3.5 text-[11.5px] font-semibold text-[#F8F5E6]">
                  Brand &amp; Stores
                </span>
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
