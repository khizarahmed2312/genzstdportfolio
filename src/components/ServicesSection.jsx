import React from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  Layers,
  Clapperboard,
  TrendingUp,
  Share2,
  Search,
  Check,
  ArrowUpRight,
} from 'lucide-react';
import { SERVICES_ITEMS } from '../data/agencyData';

const serviceIconMap = {
  Code2,
  Layers,
  Clapperboard,
  TrendingUp,
  Share2,
  Search,
};

export default function ServicesSection({ onSelectService }) {
  const handleEnquire = (serviceTitle) => {
    if (onSelectService) {
      onSelectService(serviceTitle);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#0F1A29] py-20 sm:py-24 lg:py-28 text-[#F8F5E6]"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Split Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <div className="max-w-2xl">
            <p className="tabular-nums text-xs font-semibold uppercase tracking-[0.16em] text-[#00E4F1]">
              03 / Our Services
            </p>
            <h2 className="mt-3 font-wordmark text-3xl sm:text-4xl lg:text-[2.55rem] font-bold leading-[1.13] tracking-[-0.028em] text-[#F8F5E6]">
              End-to-End Digital Solutions Under One Roof
            </h2>
          </div>
          <p className="max-w-md text-[15px] font-normal leading-[1.7] text-[#F8F5E6]/70">
            From responsive websites and brand design to promotional video edits, social media
            calendars, and search visibility.
          </p>
        </div>

        {/* 6 Service Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES_ITEMS.map((service, index) => {
            const Icon = serviceIconMap[service.icon] || Layers;
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#152235] transition-all duration-300 hover:-translate-y-1 hover:border-white/20"
              >
                <div>
                  {/* Edge-to-Edge Service Photograph */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#0B1422]">
                    <img
                      src={service.imageUrl}
                      alt={service.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#152235] via-[#0B1422]/25 to-transparent" />
                    <div className="absolute bottom-3.5 left-5 flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F1A29]/90 backdrop-blur-sm border border-white/15 text-[#00E4F1]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="tabular-nums absolute top-3.5 right-4 rounded-full bg-[#0B1422]/80 backdrop-blur-sm px-2.5 py-0.5 text-[11px] font-medium text-[#F8F5E6]/85">
                      {service.number}
                    </span>
                  </div>

                  {/* Copy & Deliverables */}
                  <div className="p-6 pt-4">
                    <h3 className="font-wordmark text-[1.22rem] font-semibold tracking-[-0.02em] text-[#F8F5E6]">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-[14.5px] font-normal leading-[1.68] text-[#F8F5E6]/70">
                      {service.summary}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-white/[0.08] pt-4">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2.5 text-[13.5px] text-[#F8F5E6]/85"
                        >
                          <Check className="h-3.5 w-3.5 shrink-0 text-[#00E4F1]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <button
                    type="button"
                    onClick={() => handleEnquire(service.title)}
                    className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold tracking-[-0.01em] text-[#00E4F1] transition-colors hover:text-white"
                  >
                    <span>Enquire About {service.title}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
