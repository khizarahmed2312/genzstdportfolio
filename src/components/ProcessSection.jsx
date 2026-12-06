import React from 'react';
import { motion } from 'framer-motion';
import { PROCESS_STEPS } from '../data/agencyData';
import { BrandEyebrow } from './BrandMark';
import { EASE_EDITORIAL, VIEWPORT_ONCE, fadeUp } from '../utils/motionVariants';

export default function ProcessSection() {
  return (
    <section
      id="process"
      className="relative overflow-hidden bg-[#1D2D3D] py-20 sm:py-24 lg:py-28 text-[#F8F5E6]"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#F8F5E6]/12 pb-8"
        >
          <div className="max-w-xl">
            <BrandEyebrow primary="07 • WORKING" accent="PROCESS" dark />
            <h2 className="mt-4 font-wordmark text-3xl sm:text-4xl lg:text-[2.5rem] font-bold leading-[1.13] tracking-[-0.028em] text-[#F8F5E6]">
              A Structured Five-Step{' '}
              <span className="text-logo-gradient">Creative Workflow</span>
            </h2>
          </div>
          <p className="max-w-md text-[15px] font-normal leading-[1.7] text-[#F8F5E6]/75">
            Transparent milestones from initial discovery and planning through final project
            delivery.
          </p>
        </motion.div>

        {/* Animated Progress Line + 5 Step Cards */}
        <div className="relative mt-12">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.9, ease: EASE_EDITORIAL }}
            className="pointer-events-none hidden lg:block h-[2px] w-full origin-left bg-logo-gradient opacity-55 mb-7"
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {PROCESS_STEPS.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE_EDITORIAL }}
              whileHover={{ y: -6 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#F8F5E6]/10 bg-[#152230] transition-colors duration-300 hover:border-[#00E4F1]/40"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#152230]">
                <img
                  src={item.imageUrl}
                  alt={`${item.step} ${item.title}`}
                  loading="lazy"
                  className="agency-photo h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#152230] via-transparent to-transparent" />
                <span className="tabular-nums absolute top-3 left-3 rounded-full bg-logo-gradient px-2.5 py-0.5 text-xs font-bold text-[#1D2D3D] shadow-sm">
                  {item.step}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-wordmark text-[1.14rem] font-semibold tracking-[-0.018em] text-[#F8F5E6]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[13px] font-medium text-[#12FBDD]">
                  {item.description}
                </p>
                <p className="mt-2 text-[13.5px] font-normal leading-[1.65] text-[#F8F5E6]/70">
                  {item.detail}
                </p>
              </div>
            </motion.div>
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}
