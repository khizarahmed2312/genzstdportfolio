import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Maximize2,
  X,
  ArrowUpRight,
  CheckCircle2,
  Layers,
  ChevronLeft,
  ChevronRight,
  Check,
} from 'lucide-react';
import { PORTFOLIO_CATEGORIES, PORTFOLIO_PROJECTS } from '../data/portfolioData';

export default function PortfolioSection({ onSelectService }) {
  const [activeCategory, setActiveCategory] = useState('All Projects');
  const [selectedProject, setSelectedProject] = useState(null);
  const [copiedHex, setCopiedHex] = useState('');

  const filteredProjects =
    activeCategory === 'All Projects'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory);

  const selectedIndex = selectedProject
    ? filteredProjects.findIndex((p) => p.id === selectedProject.id)
    : -1;

  const navigateLightbox = (direction) => {
    if (selectedIndex < 0 || filteredProjects.length === 0) return;
    const nextIdx =
      (selectedIndex + direction + filteredProjects.length) % filteredProjects.length;
    setSelectedProject(filteredProjects[nextIdx]);
  };

  useEffect(() => {
    if (!selectedProject) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
      if (e.key === 'ArrowRight') navigateLightbox(1);
      if (e.key === 'ArrowLeft') navigateLightbox(-1);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject, selectedIndex, filteredProjects]);

  const handleRequestSimilar = (serviceMatch) => {
    setSelectedProject(null);
    if (onSelectService && serviceMatch) {
      onSelectService(serviceMatch);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCopyHex = async (hex) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      setTimeout(() => setCopiedHex(''), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <section
      id="portfolio"
      className="relative overflow-hidden bg-[#121E2F] py-20 sm:py-24 lg:py-28 text-[#F8F5E6]"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Split Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <div className="max-w-2xl">
            <p className="tabular-nums text-xs font-semibold uppercase tracking-[0.16em] text-[#00E4F1]">
              05 / Our Creative Portfolio
            </p>
            <h2 className="mt-3 font-wordmark text-3xl sm:text-4xl lg:text-[2.55rem] font-bold leading-[1.13] tracking-[-0.028em] text-[#F8F5E6]">
              Concept Showcase &amp; Design Mockups
            </h2>
          </div>
          <p className="max-w-md text-[15px] font-normal leading-[1.7] text-[#F8F5E6]/70">
            Curated studio concept projects across web, branding, social media, video, and
            digital campaigns—clearly labeled as sample concepts.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mt-8 flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 sm:flex-wrap"
          role="tablist"
          aria-label="Filter portfolio projects by category"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 min-h-[38px] rounded-full px-4 py-2 text-[13px] transition-all duration-200 ${
                  isActive
                    ? 'bg-[#F8F5E6] font-semibold text-[#121E2F]'
                    : 'border border-white/12 bg-[#0B1422]/60 font-medium text-[#F8F5E6]/75 hover:border-white/30 hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Portfolio Grid */}
        <motion.div layout className="mt-10 grid gap-6 sm:gap-8 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                role="button"
                tabIndex={0}
                aria-label={`Open project preview: ${project.title}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.28 }}
                onClick={() => setSelectedProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                className="group cursor-pointer overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B1422] transition-all duration-300 hover:-translate-y-1 hover:border-white/25 focus:outline-none focus:ring-2 focus:ring-[#00E4F1]"
              >
                {/* Edge-to-Edge Project Mockup Image */}
                <div className="relative aspect-[16/10] overflow-hidden bg-[#0F1A29]">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1422]/70 via-transparent to-transparent" />

                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 pointer-events-none">
                    {project.isSampleConcept && (
                      <span className="rounded-full bg-[#0B1422]/85 backdrop-blur-md border border-white/15 px-3 py-1 text-[10.5px] font-medium uppercase tracking-[0.08em] text-[#00E4F1]">
                        {project.badge}
                      </span>
                    )}
                    <span className="ml-auto rounded-full bg-[#F8F5E6]/95 px-3 py-1 text-[10.5px] font-medium text-[#121E2F]">
                      {project.category}
                    </span>
                  </div>

                  <div className="absolute bottom-3.5 right-4 flex items-center gap-1.5 rounded-full bg-[#0B1422]/85 backdrop-blur-sm border border-white/15 px-3 py-1.5 text-xs font-medium text-white opacity-90 sm:opacity-0 transition-opacity duration-200 sm:group-hover:opacity-100">
                    <Maximize2 className="h-3.5 w-3.5 text-[#00E4F1]" />
                    <span>View Case</span>
                  </div>
                </div>

                {/* Details Footer */}
                <div className="p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#00E4F1]">
                        {project.industry}
                      </p>
                      <h3 className="mt-1 font-wordmark text-[1.22rem] font-semibold tracking-[-0.02em] text-[#F8F5E6] group-hover:text-white">
                        {project.title}
                      </h3>
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/12 text-[#F8F5E6]/75 transition-all duration-200 group-hover:bg-[#F8F5E6] group-hover:text-[#121E2F]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <p className="mt-2 text-[14.5px] font-normal leading-[1.68] text-[#F8F5E6]/70">
                    {project.tagline}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.deliverables.slice(0, 3).map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/[0.08] bg-[#152235] px-3 py-1 text-[11.5px] font-normal text-[#F8F5E6]/80"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#080F1A]/85 backdrop-blur-sm p-3 sm:p-6 overflow-y-auto"
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative my-auto w-full max-w-3xl overflow-hidden rounded-2xl border border-white/15 bg-[#121E2F] text-[#F8F5E6] shadow-editorial"
            >
              <div className="absolute right-4 top-4 z-20 flex items-center gap-2">
                {filteredProjects.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => navigateLightbox(-1)}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0B1422]/90 text-[#F8F5E6] border border-white/15 hover:border-white/40"
                      aria-label="Previous project"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateLightbox(1)}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0B1422]/90 text-[#F8F5E6] border border-white/15 hover:border-white/40"
                      aria-label="Next project"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0B1422]/90 text-[#F8F5E6] border border-white/15 hover:bg-white hover:text-[#121E2F]"
                  aria-label="Close project preview"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative aspect-[16/9] max-h-[380px] w-full overflow-hidden bg-[#0B1422]">
                <img
                  src={selectedProject.imageUrl}
                  alt={selectedProject.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  {selectedProject.isSampleConcept && (
                    <span className="rounded-full bg-[#0B1422] border border-[#00E4F1]/35 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.08em] text-[#00E4F1]">
                      {selectedProject.badge}
                    </span>
                  )}
                  <span className="rounded-full bg-[#0B1422] border border-white/12 px-3 py-1 text-xs font-medium text-[#F8F5E6]/85">
                    {selectedProject.category}
                  </span>
                  <span className="rounded-full bg-[#0B1422] border border-white/12 px-3 py-1 text-xs font-medium text-[#F8F5E6]/70">
                    {selectedProject.industry}
                  </span>
                </div>

                <h3 className="mt-4 font-wordmark text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#F8F5E6]">
                  {selectedProject.title}
                </h3>
                <p className="mt-3 text-[15px] font-normal leading-[1.7] text-[#F8F5E6]/75">
                  {selectedProject.description}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-medium text-[#F8F5E6]/55 mr-1">Palette:</span>
                  {selectedProject.palette.map((hex) => (
                    <button
                      key={hex}
                      type="button"
                      onClick={() => handleCopyHex(hex)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-[#0B1422] px-2.5 py-1 text-xs font-medium text-[#F8F5E6]/90 hover:border-white/35"
                    >
                      <span
                        className="h-3 w-3 rounded-full ring-1 ring-white/25"
                        style={{ backgroundColor: hex }}
                      />
                      <span>{copiedHex === hex ? 'Copied' : hex}</span>
                      {copiedHex === hex && <Check className="h-3 w-3 text-[#00E4F1]" />}
                    </button>
                  ))}
                </div>

                <div className="mt-6 grid gap-6 sm:grid-cols-2 border-t border-white/10 pt-6">
                  <div>
                    <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#00E4F1]">
                      <Layers className="h-4 w-4" />
                      Deliverables Included
                    </h4>
                    <ul className="mt-3 space-y-2">
                      {selectedProject.deliverables.map((d) => (
                        <li key={d} className="flex items-center gap-2 text-sm text-[#F8F5E6]/80">
                          <CheckCircle2 className="h-4 w-4 text-[#00E4F1] shrink-0" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#F8F5E6]/70">
                      Concept Highlights
                    </h4>
                    <ul className="mt-3 space-y-2">
                      {selectedProject.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-2 text-sm text-[#F8F5E6]/80">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#00E4F1] shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10 pt-5">
                  <p className="text-xs text-[#F8F5E6]/55">
                    Sample concept created by GenZ Studio to demonstrate capabilities.
                  </p>
                  <button
                    type="button"
                    onClick={() => handleRequestSimilar(selectedProject.serviceMatch)}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F8F5E6] px-6 py-3 text-sm font-semibold text-[#121E2F] transition-colors hover:bg-[#00E4F1] hover:text-[#0B1422]"
                  >
                    <span>Enquire About {selectedProject.serviceMatch}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
