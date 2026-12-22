import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, ArrowUpRight, Instagram, Mail } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/agencyData';
import { GenZLogoMark, FacebookIcon } from './BrandMark';

const DESKTOP_NAV_LINKS = NAV_LINKS.filter((item) =>
  ['#about', '#services', '#industries', '#portfolio', '#process', '#contact'].includes(
    item.href
  )
);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('#home');
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['home', ...NAV_LINKS.map((l) => l.href.replace('#', ''))];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHash(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = () => setMobileOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[60] transition-all duration-300 [transform:translateZ(0)] ${
        scrolled || mobileOpen
          ? 'bg-white border-b border-[#120D2B]/12 shadow-card py-2.5'
          : 'bg-[#FAFAFF]/95 backdrop-blur-sm border-b border-transparent py-3.5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 gap-4">
        {/* Icon-Only Logo Mark */}
        <a
          href="#home"
          className="group flex items-center focus:outline-none shrink-0 transition-transform duration-300 hover:scale-105"
          aria-label="GenZ Studio Home"
        >
          <GenZLogoMark size="nav" />
        </a>

        {/* Streamlined Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-7 xl:gap-8" aria-label="Primary Navigation">
          {DESKTOP_NAV_LINKS.map((item) => {
            const isActive = activeHash === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative text-[14px] tracking-[-0.005em] transition-colors py-1.5 group ${
                  isActive
                    ? 'text-[#120D2B] font-semibold'
                    : 'text-[#595373] font-medium hover:text-[#120D2B]'
                }`}
              >
                {item.label}
                {isActive ? (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-x-0 bottom-0 h-[2.5px] rounded-full bg-logo-gradient"
                  />
                ) : (
                  <span className="absolute inset-x-0 bottom-0 h-[2px] scale-x-0 rounded-full bg-logo-gradient transition-transform duration-300 origin-left group-hover:scale-x-100" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={BRAND.instagramLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GenZ Studio Instagram"
            className="hidden md:inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#120D2B]/12 bg-white text-[#120D2B]/80 transition-colors hover:border-[#ED3D9C] hover:text-[#ED3D9C]"
          >
            <Instagram className="h-4 w-4" />
          </a>

          <a
            href={BRAND.facebookLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GenZ Studio Facebook Page"
            className="hidden md:inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#120D2B]/12 bg-white text-[#120D2B]/80 transition-colors hover:border-[#7E3DF0] hover:text-[#7E3DF0]"
          >
            <FacebookIcon className="h-4 w-4" />
          </a>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-2.5 rounded-full bg-[#120D2B] pl-5 pr-1.5 py-1.5 text-[13.5px] font-semibold text-white shadow-card transition-all duration-300 hover:shadow-glow group"
          >
            <span>Let&apos;s Talk</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#C8FF3C] text-[#120D2B] transition-transform duration-300 group-hover:rotate-12">
              <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-[#120D2B]/15 bg-white text-[#120D2B]"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24 }}
            className="lg:hidden max-h-[calc(100vh-4.5rem)] overflow-y-auto border-t border-[#120D2B]/10 bg-[#FAFAFF]"
          >
            <div className="mx-auto max-w-7xl px-4 py-5 space-y-1">
              {NAV_LINKS.map((item) => {
                const isActive = activeHash === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={handleLinkClick}
                    className={`flex min-h-[44px] items-center justify-between rounded-xl px-4 py-2.5 text-[15px] font-medium transition-colors ${
                      isActive
                        ? 'bg-[#120D2B] text-white'
                        : 'text-[#120D2B] hover:bg-[#F3F0FA]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight
                      className={`h-4 w-4 ${isActive ? 'text-[#C8FF3C]' : 'text-[#ED3D9C]'}`}
                    />
                  </a>
                );
              })}

              <div className="pt-4 flex flex-col gap-2.5">
                <a
                  href="#contact"
                  onClick={handleLinkClick}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#120D2B] px-5 py-3 text-sm font-semibold text-white"
                >
                  Let&apos;s Talk
                  <ArrowUpRight className="h-4 w-4 text-[#C8FF3C]" />
                </a>

                <div className="grid grid-cols-3 gap-2">
                  <a
                    href={BRAND.emailLink}
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[#120D2B]/15 bg-white px-2.5 py-2 text-xs font-semibold text-[#120D2B]"
                  >
                    <Mail className="h-4 w-4 text-[#7E3DF0]" />
                    <span>Email</span>
                  </a>
                  <a
                    href={BRAND.instagramLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[#120D2B]/15 bg-white px-2.5 py-2 text-xs font-semibold text-[#120D2B]"
                  >
                    <Instagram className="h-4 w-4 text-[#ED3D9C]" />
                    <span>Instagram</span>
                  </a>
                  <a
                    href={BRAND.facebookLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[#120D2B]/15 bg-white px-2.5 py-2 text-xs font-semibold text-[#120D2B]"
                  >
                    <FacebookIcon className="h-4 w-4 text-[#7E3DF0]" />
                    <span>Facebook</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2.5px] origin-left bg-logo-gradient"
      />
    </header>
  );
}
