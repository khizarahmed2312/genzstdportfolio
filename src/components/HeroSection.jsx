import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Layers, Monitor, Clapperboard } from 'lucide-react';
import { BRAND } from '../data/agencyData';
import { GenZLogoMark, SparkleIcon } from './BrandMark';
import { EASE_EDITORIAL, staggerContainer, staggerItem } from '../utils/motionVariants';

const HERO_SPOTLIGHTS = [
  {
    id: 'web',
    label: 'Web Platforms',
    tag: 'UI / UX & Code',
    title: 'PulseCare Clinic Portal',
    imageUrl: '/images/portfolio/pulsecare-web.jpg',
    icon: Monitor,
    accent: 'text-[#C8FF3C]',
  },
  {
    id: 'brand',
    label: 'Brand Systems',
    tag: 'Identity & Print',
    title: 'Velora Botanicals Identity',
    imageUrl: '/images/portfolio/velora-branding.jpg',
    icon: Layers,
    accent: 'text-[#FF68B6]',
  },
  {
    id: 'stores',
    label: 'Storefronts',
    tag: 'E-Commerce',
    title: 'Kinetix Audio Storefront',
    imageUrl: '/images/portfolio/kinetix-ecommerce.jpg',
    icon: Clapperboard,
    accent: 'text-[#A977FF]',
  },
];

export default function HeroSection() {
  const [activeSpotlight, setActiveSpotlight] = useState(0);
  const current = HERO_SPOTLIGHTS[activeSpotlight];

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#FAFAFF] bg-editorial-grid pt-28 pb-16 sm:pt-34 sm:pb-20 lg:pt-36 lg:pb-24"
    >
      {/* Logo-Matched Violet & Hot Pink Corner Atmosphere */}
      <motion.div
        animate={{ scale: [1, 1.07, 1], opacity: [0.5, 0.68, 0.5] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-44 right-0 h-[560px] w-[560px] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(126,61,240,0.22) 0%, rgba(237,61,156,0.12) 52%, transparent 74%)',
        }}
      />
      <motion.div
        animate={{ scale: [1.05, 1, 1.05], opacity: [0.42, 0.6, 0.42] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -bottom-40 -left-16 h-[480px] w-[480px] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(237,61,156,0.18) 0%, rgba(126,61,240,0.1) 50%, transparent 74%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Bold Obsidian & Gradient Editorial Hero */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 text-center lg:text-left"
          >
            <motion.div
              variants={staggerItem}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#120D2B]/12 bg-white px-4 py-1.5 shadow-sm"
            >
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#120D2B]">
                <SparkleIcon className="h-3 w-3 text-[#C8FF3C]" />
              </span>
              <span className="text-[11.5px] font-semibold tracking-[0.06em] text-[#120D2B]">
                Digital Design, Web &amp; Marketing Agency
              </span>
            </motion.div>

            <motion.h1
              variants={staggerItem}
              className="mt-6 font-wordmark text-[2.45rem] font-extrabold uppercase leading-[1.03] tracking-[-0.038em] text-[#120D2B] sm:text-5xl lg:text-[3.9rem] xl:text-[4.25rem]"
            >
              WE TURN IDEAS INTO{' '}
              <span className="text-brand-gradient block sm:inline">
                DIGITAL EXPERIENCES.
              </span>
            </motion.h1>

            <motion.p
              variants={staggerItem}
              className="mt-6 mx-auto lg:mx-0 max-w-xl text-base sm:text-[1.125rem] font-normal leading-[1.72] text-[#595373]"
            >
              {BRAND.heroSubheading}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              variants={staggerItem}
              className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3.5"
            >
              <motion.a
                href="#portfolio"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="group inline-flex h-[54px] items-center justify-center gap-3 rounded-full bg-[#120D2B] pl-7 pr-2 text-[14.5px] font-semibold text-white shadow-editorial transition-shadow duration-300 hover:shadow-glow"
              >
                <span>Explore Our Work</span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#C8FF3C] text-[#120D2B] transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowRight className="h-4 w-4 stroke-[2.5]" />
                </span>
              </motion.a>

              <motion.a
                href="#contact"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="group inline-flex h-[54px] items-center justify-center gap-2 rounded-full border-[1.5px] border-[#120D2B]/18 bg-white px-7 text-[14.5px] font-semibold text-[#120D2B] transition-all duration-200 hover:border-[#7E3DF0] hover:bg-[#F3F0FA]"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4 text-[#ED3D9C] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </motion.a>
            </motion.div>

            {/* Architectural 3-Column Discipline Strip */}
            <motion.div
              variants={staggerItem}
              className="mt-12 border-t border-[#120D2B]/12 pt-7 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-xl mx-auto lg:mx-0 text-left"
            >
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#7E3DF0]">
                  Design
                </p>
                <p className="mt-1 text-[14px] font-semibold text-[#120D2B]">
                  Branding, Logos &amp; UI
                </p>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#ED3D9C]">
                  Technology
                </p>
                <p className="mt-1 text-[14px] font-semibold text-[#120D2B]">
                  Websites, Stores &amp; SEO
                </p>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#5B7F00]">
                  Growth
                </p>
                <p className="mt-1 text-[14px] font-semibold text-[#120D2B]">
                  Reels, Social &amp; Campaigns
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Interactive Obsidian Showcase Framing the New Z Logo */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.14, ease: EASE_EDITORIAL }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-[2rem] rounded-bl-xl border border-[#120D2B]/12 bg-[#120D2B] p-5 sm:p-6 text-white shadow-editorial">
              {/* Top Brand Emblem Header */}
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-5">
                <div className="flex items-center gap-3.5">
                  <motion.div
                    whileHover={{ rotate: -4, scale: 1.06 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                  >
                    <GenZLogoMark size="sm" />
                  </motion.div>
                  <div>
                    <p className="font-wordmark text-base font-extrabold tracking-[-0.02em] text-white">
                      GENZ <span className="text-logo-gradient">STUDIO</span>
                    </p>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C8C2DE]">
                      Marketing Agency
                    </p>
                  </div>
                </div>
                <motion.span
                  animate={{ rotate: [0, 15, 0], scale: [1, 1.18, 1] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="text-[#C8FF3C] shrink-0"
                >
                  <SparkleIcon className="h-5 w-5" />
                </motion.span>
              </div>

              {/* Live Featured Concept Stage */}
              <div className="mt-5">
                <a
                  href="#portfolio"
                  className="group relative block aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-[#0B081C]"
                >
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={current.id}
                      src={current.imageUrl}
                      alt={current.title}
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                      className="agency-photo h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </AnimatePresence>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B081C] via-[#0B081C]/25 to-transparent" />

                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#120D2B]/90 backdrop-blur-sm border border-[#C8FF3C]/35 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#C8FF3C]">
                      {current.tag}
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#C8FF3C] text-[#120D2B] transition-transform duration-300 group-hover:rotate-12">
                      <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
                    </span>
                  </div>

                  <div className="absolute bottom-3.5 left-4 right-4">
                    <p className="font-wordmark text-base sm:text-lg font-bold tracking-[-0.02em] text-white">
                      {current.title}
                    </p>
                  </div>
                </a>

                {/* Interactive Switcher Pills */}
                <div className="mt-3.5 grid grid-cols-3 gap-2" role="tablist" aria-label="Featured studio disciplines">
                  {HERO_SPOTLIGHTS.map((item, idx) => {
                    const Icon = item.icon;
                    const active = idx === activeSpotlight;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveSpotlight(idx)}
                        className={`flex flex-col items-start gap-1 rounded-xl border px-3 py-2.5 text-left transition-all duration-200 ${
                          active
                            ? 'border-[#C8FF3C]/55 bg-[#1A1338] text-white shadow-sm'
                            : 'border-white/10 bg-[#0B081C]/70 text-[#C8C2DE] hover:border-white/25 hover:text-white'
                        }`}
                      >
                        <Icon className={`h-3.5 w-3.5 ${active ? item.accent : 'text-[#C8C2DE]/70'}`} />
                        <span className="text-[11.5px] font-semibold leading-tight">
                          {item.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
