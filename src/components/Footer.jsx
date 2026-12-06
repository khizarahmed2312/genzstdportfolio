import React from 'react';
import { Mail, MessageCircle, Instagram, MapPin, ArrowUpRight } from 'lucide-react';
import { BRAND, NAV_LINKS, SERVICES_ITEMS } from '../data/agencyData';
import { GenZLogoMark } from './BrandMark';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#0B1422] border-t border-white/10 text-[#F8F5E6]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#home" className="inline-flex items-center gap-3.5">
              <GenZLogoMark size="sm" />
              <div>
                <p className="font-wordmark text-lg font-bold tracking-[-0.025em] text-[#F8F5E6]">
                  GENZ STUDIO
                </p>
                <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#F8F5E6]/55">
                  {BRAND.tagline}
                </p>
              </div>
            </a>

            <p className="max-w-sm text-sm leading-relaxed text-[#F8F5E6]/65">
              A creative digital solutions and marketing agency helping businesses build modern
              websites, cohesive brand identities, engaging video edits, and measurable online
              growth.
            </p>

            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={BRAND.instagramLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GenZ Studio Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-[#121E2F] text-[#F8F5E6]/80 transition-colors hover:border-white/35 hover:text-white"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={BRAND.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GenZ Studio WhatsApp"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-[#121E2F] text-[#F8F5E6]/80 transition-colors hover:border-white/35 hover:text-white"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href={BRAND.emailLink}
                aria-label="Email GenZ Studio"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-[#121E2F] text-[#F8F5E6]/80 transition-colors hover:border-white/35 hover:text-white"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F8F5E6]/50">
              Navigation
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#F8F5E6]/75 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F8F5E6]/50">
              Services
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES_ITEMS.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-[#F8F5E6]/75 transition-colors hover:text-white"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F8F5E6]/50">
              Contact
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-[#F8F5E6]/75">
              <li>
                <a
                  href={BRAND.emailLink}
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#00E4F1] shrink-0" />
                  <span className="break-all">{BRAND.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tabular-nums inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-[#00E4F1] shrink-0" />
                  <span>{BRAND.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND.instagramLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Instagram className="h-4 w-4 text-[#FF8AD4] shrink-0" />
                  <span>{BRAND.instagramHandle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li className="inline-flex items-center gap-2 text-[#F8F5E6]/60">
                <MapPin className="h-4 w-4 text-[#C8A2FF] shrink-0" />
                <span>{BRAND.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#F8F5E6]/50">
          <p>&copy; {currentYear} GenZ Studio. All rights reserved.</p>
          <p>{BRAND.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
