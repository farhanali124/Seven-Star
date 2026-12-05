import React from 'react';
import {
  Clock,
  ExternalLink,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { BrandMark } from './BrandMark';

export const ContactFooterSection: React.FC = () => {
  const whatsappConciergeUrl = `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello SEVEN STAR Concierge, I would like to inquire about dining or private reservations.'
  )}`;

  const mapsSearchUrl = `https://maps.google.com/?q=${encodeURIComponent(RESTAURANT_INFO.address)}`;

  return (
    <footer
      id="contact"
      className="bg-[#0B0B0E] border-t border-white/10 pt-24 pb-12"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs tracking-[0.28em] uppercase text-[#D4AF37] font-medium mb-3">
                Visit &amp; Concierge
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#F4EFE6]">
                Find SEVEN STAR
              </h2>
            </div>

            <div className="space-y-4 text-sm text-[#D8D2C8]">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-4 h-4 text-[#D4AF37] mt-1 shrink-0" />
                <div>
                  <p className="font-medium text-[#F4EFE6]">Flagship Address</p>
                  <p className="text-[#A19B91] mt-0.5">{RESTAURANT_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-4 h-4 text-[#D4AF37] mt-1 shrink-0" />
                <div>
                  <p className="font-medium text-[#F4EFE6]">Reservations Desk</p>
                  <a
                    href={`tel:${RESTAURANT_INFO.phone.replace(/\s/g, '')}`}
                    className="text-[#A19B91] hover:text-[#D4AF37] transition-colors tabular-nums mt-0.5 inline-block"
                  >
                    {RESTAURANT_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-4 h-4 text-[#D4AF37] mt-1 shrink-0" />
                <div>
                  <p className="font-medium text-[#F4EFE6]">Private Events &amp; Press</p>
                  <a
                    href={`mailto:${RESTAURANT_INFO.email}`}
                    className="text-[#A19B91] hover:text-[#D4AF37] transition-colors mt-0.5 inline-block"
                  >
                    {RESTAURANT_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-4 h-4 text-[#D4AF37] mt-1 shrink-0" />
                <div>
                  <p className="font-medium text-[#F4EFE6]">Opening Hours</p>
                  <p className="text-[#A19B91] mt-0.5">{RESTAURANT_INFO.hours}</p>
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={whatsappConciergeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-5 py-3 rounded-lg bg-[#D4AF37] hover:bg-[#E6C86E] text-[#08080A] text-xs font-semibold tracking-wider uppercase transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Concierge</span>
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SEVEN STAR on Instagram"
                className="w-11 h-11 rounded-lg border border-white/15 bg-[#121216] hover:border-[#D4AF37] text-[#F4EFE6] hover:text-[#D4AF37] flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Architectural Map Placeholder Card */}
          <div className="lg:col-span-7">
            <div className="relative h-full min-h-[320px] rounded-2xl border border-white/10 bg-[#121216] overflow-hidden p-6 sm:p-8 flex flex-col justify-between">
              {/* Architectural Grid SVG Backdrop */}
              <svg
                className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
                viewBox="0 0 600 360"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path d="M0 90H600M0 180H600M0 270H600" stroke="#D4AF37" strokeOpacity="0.25" />
                <path d="M120 0V360M240 0V360M360 0V360M480 0V360" stroke="#D4AF37" strokeOpacity="0.2" />
                <path
                  d="M60 310 C 180 240, 260 170, 540 70"
                  stroke="#D4AF37"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                />
                <circle cx="300" cy="175" r="46" stroke="#D4AF37" strokeOpacity="0.4" />
                <circle cx="300" cy="175" r="18" fill="#D4AF37" fillOpacity="0.25" />
                <circle cx="300" cy="175" r="6" fill="#D4AF37" />
              </svg>

              <div className="relative z-10 flex items-center justify-between gap-4">
                <span className="text-xs uppercase tracking-[0.22em] text-[#D4AF37] font-medium">
                  Interactive Location Guide
                </span>
                <span className="text-xs text-[#A19B91] tabular-nums">
                  {RESTAURANT_INFO.coordinates}
                </span>
              </div>

              <div className="relative z-10 my-auto py-8 flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37] flex items-center justify-center text-[#D4AF37] mb-3 shadow-[0_0_24px_rgba(212,175,55,0.28)]">
                  <MapPin className="w-5 h-5" />
                </div>
                <p className="font-serif text-2xl text-[#F4EFE6] font-semibold">
                  SEVEN STAR Flagship House
                </p>
                <p className="text-xs sm:text-sm text-[#A19B91] mt-1">
                  {RESTAURANT_INFO.address} · Complimentary Valet Parking
                </p>
              </div>

              <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-4 pt-5 border-t border-white/10">
                <p className="text-xs text-[#A19B91]">
                  Google Maps integration preview · Direct turn-by-turn directions available
                </p>
                <a
                  href={mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-white/15 bg-[#08080A] hover:border-[#D4AF37] text-xs font-medium text-[#F4EFE6] hover:text-[#D4AF37] transition-colors whitespace-nowrap"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Quiet Brand Footer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A19B91]">
          <div className="flex items-center gap-2.5 text-[#F4EFE6]">
            <BrandMark className="w-5 h-5 text-[#D4AF37]" />
            <span className="font-serif tracking-[0.2em] font-semibold">SEVEN STAR</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6">
            <a href="#home" className="hover:text-[#F4EFE6] transition-colors">
              Home
            </a>
            <a href="#menu" className="hover:text-[#F4EFE6] transition-colors">
              Menu
            </a>
            <a href="#about" className="hover:text-[#F4EFE6] transition-colors">
              About
            </a>
            <a href="#gallery" className="hover:text-[#F4EFE6] transition-colors">
              Gallery
            </a>
            <a href="#reservations" className="hover:text-[#F4EFE6] transition-colors">
              Reservations
            </a>
          </div>

          <p>© {new Date().getFullYear()} SEVEN STAR Culinary House. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
