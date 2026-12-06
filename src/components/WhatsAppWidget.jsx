import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MessageCircle,
  X,
  Send,
  Copy,
  Check,
  ArrowUp,
  Sparkles,
} from 'lucide-react';
import { BRAND } from '../data/agencyData';
import { GenZLogoMark } from './BrandMark';

const QUICK_TOPICS = [
  { label: 'Website Quote', text: 'Hi GenZ Studio! I would like to discuss a website project.' },
  { label: 'Graphic Design', text: 'Hi GenZ Studio! I need branding and graphic design creatives.' },
  { label: 'Video / Reels', text: 'Hi GenZ Studio! I am interested in video editing / Reels.' },
  { label: 'Marketing & SEO', text: 'Hi GenZ Studio! I want to grow my brand with digital marketing & SEO.' },
];

export default function WhatsAppWidget() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState(
    'Hi GenZ Studio! I visited your portfolio and would like to discuss a project.'
  );
  const [copied, setCopied] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const handleCopyNumber = async () => {
    try {
      await navigator.clipboard.writeText(BRAND.whatsappDisplay);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const whatsappHref = `${BRAND.whatsappLink}?text=${encodeURIComponent(
    message.trim() || 'Hello GenZ Studio!'
  )}`;

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-3">
      {/* Quick-Chat Popover */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.95 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-label="WhatsApp Quick Chat with GenZ Studio"
            className="w-[calc(100vw-2rem)] max-w-[350px] overflow-hidden rounded-3xl border border-[#1D2D3D]/15 bg-[#FDFBF3] text-[#162336] shadow-editorial"
          >
            {/* Header */}
            <div className="flex items-center justify-between bg-[#1D2D3D] px-4 py-3.5 text-[#F8F5E6]">
              <div className="flex items-center gap-2.5">
                <GenZLogoMark size="xs" />
                <div>
                  <p className="font-wordmark text-sm font-extrabold leading-none">
                    GenZ Studio
                  </p>
                  <p className="mt-1 flex items-center gap-1 text-[11px] text-[#00F8E0]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#00F8E0]" />
                    <span>WhatsApp Direct Chat</span>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0F1A29] text-[#F8F5E6]/80 hover:text-white"
                aria-label="Close WhatsApp widget"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-4 space-y-3.5">
              <div className="rounded-2xl bg-[#F8F5E6] border border-[#1D2D3D]/10 p-3 text-xs leading-relaxed text-[#162336]">
                <p className="font-semibold flex items-center gap-1.5 text-[#0263FF]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Quick WhatsApp Enquiry</span>
                </p>
                <p className="mt-1 text-[#4A596D]">
                  Choose a topic or customize your message below to open a direct chat with{' '}
                  <strong className="text-[#162336]">{BRAND.whatsappDisplay}</strong>.
                </p>
              </div>

              {/* Topic Chips */}
              <div className="flex flex-wrap gap-1.5">
                {QUICK_TOPICS.map((topic) => (
                  <button
                    key={topic.label}
                    type="button"
                    onClick={() => setMessage(topic.text)}
                    className="rounded-full border border-[#1D2D3D]/15 bg-[#F8F5E6] px-2.5 py-1 text-[11px] font-semibold text-[#162336] transition-colors hover:border-[#0263FF] hover:text-[#0263FF]"
                  >
                    {topic.label}
                  </button>
                ))}
              </div>

              {/* Message Input */}
              <div>
                <label htmlFor="wa-quick-message" className="sr-only">
                  WhatsApp message
                </label>
                <textarea
                  id="wa-quick-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full rounded-2xl border border-[#1D2D3D]/15 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#162336] focus:border-[#0263FF] focus:outline-none resize-none"
                />
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-brand-gradient px-4 py-2.5 text-xs sm:text-sm font-bold text-white shadow-glow transition-transform hover:-translate-y-0.5"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Start WhatsApp Chat</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyNumber}
                  title="Copy WhatsApp number"
                  aria-label="Copy WhatsApp number"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#1D2D3D]/15 bg-[#F8F5E6] text-[#162336] hover:border-[#0263FF]"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-[#0263FF]" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Buttons Row */}
      <div className="flex items-center gap-2.5">
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#1D2D3D]/20 bg-[#FDFBF3]/95 text-[#162336] shadow-editorial backdrop-blur-sm transition-all hover:border-[#0263FF] hover:text-[#0263FF]"
            >
              <ArrowUp className="h-4 w-4" />
            </motion.button>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label="Open WhatsApp quick chat"
          className="group relative flex items-center gap-2.5 rounded-full bg-[#1D2D3D] p-1.5 pr-4 text-[#F8F5E6] shadow-editorial ring-1 ring-[#F8F5E6]/20 transition-all duration-300 hover:shadow-glow"
        >
          <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-logo-gradient text-[#1D2D3D]">
            {!open && (
              <motion.span
                animate={{ scale: [1, 1.35, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-0 rounded-full bg-[#00E4F1]/55"
              />
            )}
            <span className="relative z-10">
              {open ? <X className="h-5 w-5 stroke-[2.2]" /> : <MessageCircle className="h-5 w-5 stroke-[2.2]" />}
            </span>
          </span>
          <span className="text-xs sm:text-sm font-bold tracking-wide">
            WhatsApp Us
          </span>
        </button>
      </div>
    </div>
  );
}
