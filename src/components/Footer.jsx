import React from 'react';
import { Mail, MessageCircle, Instagram, MapPin, ArrowUpRight } from 'lucide-react';
import { BRAND, NAV_LINKS, SERVICES_ITEMS } from '../data/agencyData';
import { GenZLogoMark, FacebookIcon } from './BrandMark';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#152230] text-[#F8F5E6]">
      <div className="h-1.5 w-full bg-logo-gradient" />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Identity */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#home" className="inline-flex items-center gap-3.5">
              <GenZLogoMark size="md" />
              <div>
                <p className="font-wordmark text-xl font-extrabold tracking-[-0.025em]">
                  <span className="text-logo-gradient">GENZ STUDIO</span>
                </p>
                <p className="mt-0.5 flex items-center gap-1 text-[10.5px] font-semibold uppercase tracking-[0.18em]">
                  <span className="text-[#F8F5E6]">MARKETING</span>
                  <span className="text-[#FFB4DF]">AGENCY</span>
                </p>
              </div>
            </a>

            <p className="max-w-sm text-sm leading-relaxed text-[#F8F5E6]/70">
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
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F8F5E6]/15 bg-[#1D2D3D] text-[#F8F5E6] transition-all hover:bg-logo-gradient hover:text-[#1D2D3D] hover:border-transparent"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={BRAND.facebookLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GenZ Studio Facebook Page"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F8F5E6]/15 bg-[#1D2D3D] text-[#F8F5E6] transition-all hover:bg-logo-gradient hover:text-[#1D2D3D] hover:border-transparent"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
              <a
                href={BRAND.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GenZ Studio WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F8F5E6]/15 bg-[#1D2D3D] text-[#F8F5E6] transition-all hover:bg-logo-gradient hover:text-[#1D2D3D] hover:border-transparent"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href={BRAND.emailLink}
                aria-label="Email GenZ Studio"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F8F5E6]/15 bg-[#1D2D3D] text-[#F8F5E6] transition-all hover:bg-logo-gradient hover:text-[#1D2D3D] hover:border-transparent"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#00E4F1]">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#F8F5E6]/75 transition-colors hover:text-[#12FBDD]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FFB4DF]">
              Services
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES_ITEMS.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-[#F8F5E6]/75 transition-colors hover:text-[#FFB4DF]"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#12FBDD]">
              Contact
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-[#F8F5E6]/80">
              <li>
                <a
                  href={BRAND.emailLink}
                  className="inline-flex items-center gap-2 hover:text-[#00E4F1] transition-colors"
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
                  className="tabular-nums inline-flex items-center gap-2 hover:text-[#12FBDD] transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-[#12FBDD] shrink-0" />
                  <span>{BRAND.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND.instagramLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#FFB4DF] transition-colors"
                >
                  <Instagram className="h-4 w-4 text-[#FFB4DF] shrink-0" />
                  <span>{BRAND.instagramHandle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={BRAND.facebookLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#00E4F1] transition-colors"
                >
                  <FacebookIcon className="h-4 w-4 text-[#00A8FF] shrink-0" />
                  <span>Facebook Page</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li className="inline-flex items-center gap-2 text-[#F8F5E6]/65">
                <MapPin className="h-4 w-4 text-[#D6B4E8] shrink-0" />
                <span>{BRAND.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#F8F5E6]/12 pt-6 text-xs text-[#F8F5E6]/55">
          <p>&copy; {currentYear} GenZ Studio. All rights reserved.</p>
          <p>{BRAND.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
