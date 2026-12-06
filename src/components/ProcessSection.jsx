import React from 'react';
import { motion } from 'framer-motion';
import { PROCESS_STEPS } from '../data/agencyData';

export default function ProcessSection() {
  return (
    <section
      id="process"
      className="relative overflow-hidden bg-[#0F1A29] py-20 sm:py-24 lg:py-28 text-[#F8F5E6]"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Split Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <div className="max-w-xl">
            <p className="tabular-nums text-xs font-semibold uppercase tracking-[0.16em] text-[#00E4F1]">
              07 / Our Working Process
            </p>
            <h2 className="mt-3 font-wordmark text-3xl sm:text-4xl lg:text-[2.5rem] font-bold leading-[1.13] tracking-[-0.028em] text-[#F8F5E6]">
              A Structured Five-Step Workflow
            </h2>
          </div>
          <p className="max-w-md text-[15px] font-normal leading-[1.7] text-[#F8F5E6]/70">
            Transparent milestones from initial discovery and planning through final project
            delivery.
          </p>
        </div>

        {/* 5 Frameless Step Cards */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {PROCESS_STEPS.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#152235] transition-all duration-300 hover:-translate-y-1 hover:border-white/20"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#0B1422]">
                <img
                  src={item.imageUrl}
                  alt={`${item.step} ${item.title}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#152235] via-transparent to-transparent" />
                <span className="tabular-nums absolute top-3 left-3 rounded-full bg-[#0B1422]/85 backdrop-blur-sm border border-white/15 px-2.5 py-0.5 text-xs font-semibold text-[#00E4F1]">
                  {item.step}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-wordmark text-[1.12rem] font-semibold tracking-[-0.018em] text-[#F8F5E6]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[13px] font-medium text-[#00E4F1]/90">
                  {item.description}
                </p>
                <p className="mt-2 text-[13.5px] font-normal leading-[1.65] text-[#F8F5E6]/65">
                  {item.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
