import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, ArrowUpRight, Instagram, MessageCircle } from 'lucide-react';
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
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#F8F5E6]/95 backdrop-blur-md border-b border-[#1D2D3D]/10 shadow-sm py-3'
          : 'bg-[#F8F5E6]/88 backdrop-blur-sm border-b border-transparent py-4'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 gap-4">
        {/* Clean Logo Lockup */}
        <a
          href="#home"
          className="group flex items-center gap-3 focus:outline-none min-w-0"
          aria-label="GenZ Studio Home"
        >
          <GenZLogoMark
            size="xs"
            variant="seamless"
            className="shrink-0 transition-transform duration-300 group-hover:scale-105"
          />
          <div className="flex flex-col leading-none min-w-0">
            <span className="font-wordmark text-[1.08rem] sm:text-[1.18rem] font-extrabold tracking-[-0.025em] text-[#1D2D3D] truncate">
              GENZ <span className="text-brand-gradient">STUDIO</span>
            </span>
            <span className="hidden sm:flex items-center gap-1 text-[9.5px] font-semibold uppercase tracking-[0.2em] mt-1">
              <span className="text-[#1D2D3D]">MARKETING</span>
              <span className="text-[#C81D77]">AGENCY</span>
            </span>
          </div>
        </a>

        {/* Streamlined Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-7 xl:gap-8" aria-label="Primary Navigation">
          {DESKTOP_NAV_LINKS.map((item) => {
            const isActive = activeHash === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative text-[14px] font-medium tracking-[-0.005em] transition-colors py-1.5 group ${
                  isActive ? 'text-[#1D2D3D] font-semibold' : 'text-[#1D2D3D]/72 hover:text-[#1D2D3D]'
                }`}
              >
                {item.label}
                {isActive ? (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-logo-gradient"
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
            className="hidden md:inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#1D2D3D]/15 bg-[#FDFBF3] text-[#1D2D3D]/80 transition-colors hover:border-[#C81D77] hover:text-[#C81D77]"
          >
            <Instagram className="h-4 w-4" />
          </a>

          <a
            href={BRAND.facebookLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GenZ Studio Facebook Page"
            className="hidden md:inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#1D2D3D]/15 bg-[#FDFBF3] text-[#1D2D3D]/80 transition-colors hover:border-[#0263FF] hover:text-[#0263FF]"
          >
            <FacebookIcon className="h-4 w-4" />
          </a>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#1D2D3D] pl-5 pr-2 py-1.5 text-[13.5px] font-semibold text-[#F8F5E6] shadow-card transition-all duration-300 hover:shadow-glow group"
          >
            <span>Let&apos;s Talk</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-logo-gradient text-[#1D2D3D] transition-transform duration-300 group-hover:rotate-12">
              <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-[#1D2D3D]/18 bg-[#FDFBF3] text-[#1D2D3D]"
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
            transition={{ duration: 0.22 }}
            className="lg:hidden max-h-[calc(100vh-4.5rem)] overflow-y-auto border-t border-[#1D2D3D]/10 bg-[#F8F5E6]"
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
                        ? 'bg-[#1D2D3D] text-[#F8F5E6]'
                        : 'text-[#1D2D3D] hover:bg-[#EFEAD6]/80'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight
                      className={`h-4 w-4 ${isActive ? 'text-[#12FBDD]' : 'text-[#C81D77]'}`}
                    />
                  </a>
                );
              })}

              <div className="pt-4 flex flex-col gap-2.5">
                <a
                  href="#contact"
                  onClick={handleLinkClick}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#1D2D3D] px-5 py-3 text-sm font-semibold text-[#F8F5E6]"
                >
                  Let&apos;s Talk
                  <ArrowUpRight className="h-4 w-4 text-[#12FBDD]" />
                </a>

                <div className="grid grid-cols-3 gap-2">
                  <a
                    href={BRAND.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[#1D2D3D]/18 bg-[#FDFBF3] px-2.5 py-2 text-xs font-semibold text-[#1D2D3D]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#0263FF]" />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href={BRAND.instagramLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[#1D2D3D]/18 bg-[#FDFBF3] px-2.5 py-2 text-xs font-semibold text-[#1D2D3D]"
                  >
                    <Instagram className="h-4 w-4 text-[#C81D77]" />
                    <span>Instagram</span>
                  </a>
                  <a
                    href={BRAND.facebookLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[#1D2D3D]/18 bg-[#FDFBF3] px-2.5 py-2 text-xs font-semibold text-[#1D2D3D]"
                  >
                    <FacebookIcon className="h-4 w-4 text-[#0263FF]" />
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
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-logo-gradient"
      />
    </header>
  );
}
