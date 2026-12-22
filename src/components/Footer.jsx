import React from 'react';
import { Mail, Instagram, MapPin, ArrowUpRight } from 'lucide-react';
import { BRAND, NAV_LINKS, SERVICES_ITEMS } from '../data/agencyData';
import { GenZWordmark, FacebookIcon } from './BrandMark';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#0B081C] text-white">
      <div className="h-1.5 w-full bg-logo-gradient" />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Identity */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#home" className="inline-flex items-center">
              <GenZWordmark dark />
            </a>

            <p className="max-w-sm text-sm leading-relaxed text-[#C8C2DE]">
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
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#120D2B] text-white transition-all hover:bg-logo-gradient hover:border-transparent"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={BRAND.facebookLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GenZ Studio Facebook Page"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#120D2B] text-white transition-all hover:bg-logo-gradient hover:border-transparent"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
              <a
                href={BRAND.emailLink}
                aria-label="Email GenZ Studio"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#120D2B] text-white transition-all hover:bg-[#C8FF3C] hover:text-[#120D2B] hover:border-transparent"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C8FF3C]">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#C8C2DE] transition-colors hover:text-[#C8FF3C]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FF68B6]">
              Services
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES_ITEMS.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-[#C8C2DE] transition-colors hover:text-[#FF68B6]"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A977FF]">
              Contact
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-[#C8C2DE]">
              <li>
                <a
                  href={BRAND.emailLink}
                  className="inline-flex items-center gap-2 hover:text-[#C8FF3C] transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#C8FF3C] shrink-0" />
                  <span className="break-all">{BRAND.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND.instagramLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#FF68B6] transition-colors"
                >
                  <Instagram className="h-4 w-4 text-[#FF68B6] shrink-0" />
                  <span>{BRAND.instagramHandle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={BRAND.facebookLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#A977FF] transition-colors"
                >
                  <FacebookIcon className="h-4 w-4 text-[#A977FF] shrink-0" />
                  <span>Facebook Page</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li className="inline-flex items-center gap-2 text-[#C8C2DE]/80">
                <MapPin className="h-4 w-4 text-[#C8C2DE] shrink-0" />
                <span>{BRAND.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#C8C2DE]/75">
            <p>&copy; {currentYear} GenZ Studio. All rights reserved.</p>
            <p>{BRAND.tagline}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
