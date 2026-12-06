import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Instagram, MessageCircle } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/agencyData';
import { GenZLogoMark } from './BrandMark';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('#home');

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
          ? 'bg-[#F8F5E6]/95 backdrop-blur-md border-b border-[#162336]/[0.08] py-3'
          : 'bg-[#F8F5E6]/85 backdrop-blur-sm border-b border-transparent py-4'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 gap-4">
        {/* Brand Lockup */}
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
            <span className="font-wordmark text-[1.05rem] sm:text-[1.15rem] font-bold tracking-[-0.025em] text-[#162336] truncate">
              GENZ STUDIO
            </span>
            <span className="hidden sm:block text-[10px] font-medium uppercase tracking-[0.14em] text-[#526277] mt-1">
              Digital Solutions Agency
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-7" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => {
            const isActive = activeHash === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative text-[13.5px] font-medium tracking-[-0.005em] transition-colors py-1 ${
                  isActive ? 'text-[#0263FF]' : 'text-[#162336]/75 hover:text-[#162336]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-[1.5px] rounded-full bg-[#0263FF]" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={BRAND.instagramLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GenZ Studio Instagram"
            className="hidden md:inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#162336]/12 bg-[#FDFBF3] text-[#162336]/80 transition-colors hover:border-[#162336]/30 hover:text-[#162336]"
          >
            <Instagram className="h-4 w-4" />
          </a>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#162336] px-5 py-2.5 text-[13px] font-semibold tracking-[-0.01em] text-[#F8F5E6] transition-all duration-200 hover:bg-[#0263FF] hover:text-white"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-[#162336]/15 bg-[#FDFBF3] text-[#162336]"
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
            className="lg:hidden max-h-[calc(100vh-4.5rem)] overflow-y-auto border-t border-[#162336]/10 bg-[#F8F5E6]"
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
                        ? 'bg-[#162336] text-[#F8F5E6]'
                        : 'text-[#162336] hover:bg-[#EFEAD6]/70'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight
                      className={`h-4 w-4 ${isActive ? 'text-[#00E4F1]' : 'text-[#162336]/50'}`}
                    />
                  </a>
                );
              })}

              <div className="pt-4 flex flex-col gap-2.5">
                <a
                  href="#contact"
                  onClick={handleLinkClick}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#162336] px-5 py-3 text-sm font-semibold text-[#F8F5E6]"
                >
                  Let&apos;s Talk
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={BRAND.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[#162336]/15 bg-[#FDFBF3] px-3 py-2 text-xs font-semibold text-[#162336]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#0263FF]" />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href={BRAND.instagramLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[#162336]/15 bg-[#FDFBF3] px-3 py-2 text-xs font-semibold text-[#162336]"
                  >
                    <Instagram className="h-4 w-4 text-[#D11E7B]" />
                    <span>Instagram</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
