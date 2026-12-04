'use client';

import React from 'react';
import Link from 'next/link';
import { Phone, MapPin, Youtube, Heart, ExternalLink, MessageCircle, Sparkles } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { useLanguage } from '@/context/LanguageContext';
import { schoolInfo } from '@/data/siteContent';
import { isFeatureEnabled } from '@/config/seasonalTheme';
import { christmasContent } from '@/data/christmasContent';
import {
  FairyLightsGarland,
  GoldStarSvg,
  PineGarlandCorner,
} from '@/components/christmas/ChristmasIllustrations';

export const Footer: React.FC = () => {
  const { t, language, isSinhala } = useLanguage();
  const currentYear = new Date().getFullYear();
  const isChristmasFooter = isFeatureEnabled('christmasFooter');
  const showDecorations = isFeatureEnabled('decorations');
  const xmasFooterCopy = christmasContent[language].footer;

  const quickLinks = [
    { href: '/', label: t.nav.home },
    { href: '/about', label: t.nav.about },
    { href: '/learning', label: t.nav.learning },
    { href: '/gallery', label: t.nav.gallery },
    { href: '/admissions', label: t.nav.admissions },
    { href: '/contact', label: t.nav.contact },
  ];

  return (
    <footer
      className={`text-white pt-16 pb-12 relative overflow-hidden border-t-4 ${
        isChristmasFooter
          ? 'bg-gradient-to-b from-xmas-forest via-xmas-forest to-xmas-forest-deep border-xmas-gold'
          : 'bg-charcoal border-yellow-sunshine'
      }`}
    >
      {/* Top Festive Decorations */}
      {isChristmasFooter && showDecorations && (
        <>
          <div className="absolute top-0 inset-x-0 opacity-90 pointer-events-none z-0">
            <FairyLightsGarland />
          </div>
          <PineGarlandCorner
            side="left"
            className="hidden xl:block absolute top-0 left-0 w-36 2xl:w-44 h-auto opacity-85 pointer-events-none z-0"
          />
          <PineGarlandCorner
            side="right"
            className="hidden xl:block absolute top-0 right-0 w-36 2xl:w-44 h-auto opacity-85 pointer-events-none z-0"
          />
        </>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Seasonal Christmas Greeting Strip */}
        {isChristmasFooter && (
          <div className="mb-10 rounded-3xl bg-white/10 backdrop-blur-sm border border-xmas-gold/40 px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-md text-center sm:text-left">
            <div className="flex flex-col sm:flex-row items-center gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-xmas-burgundy border border-xmas-gold/50 flex items-center justify-center shrink-0 shadow-sm">
                <GoldStarSvg size={22} />
              </div>
              <div>
                <p
                  className={`text-base sm:text-xl font-extrabold text-xmas-gold-glow ${
                    isSinhala ? 'font-sinhala' : 'font-heading'
                  }`}
                >
                  {xmasFooterCopy.greeting}
                </p>
                <p className="text-xs sm:text-sm text-xmas-winter/90 font-body mt-0.5">
                  {xmasFooterCopy.greetingSub}
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-xmas-gold/20 border border-xmas-gold/40 text-xmas-gold-light text-xs font-bold shrink-0">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isSinhala ? '2026 දෙසැම්බර්' : 'December 2026'}</span>
            </span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/15">
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <Logo size="lg" isWhite={true} />
            <p className="mt-5 text-white/80 text-sm sm:text-base font-body leading-relaxed max-w-md">
              {t.footer.aboutText}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={schoolInfo.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-emerald-600/95 hover:bg-emerald-600 text-white text-xs sm:text-sm font-semibold transition-all transform hover:scale-105 active:scale-95 min-h-[44px]"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>

              <a
                href={schoolInfo.contact.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-red-600/95 hover:bg-red-600 text-white text-xs sm:text-sm font-semibold transition-all transform hover:scale-105 active:scale-95 min-h-[44px]"
              >
                <Youtube className="w-4 h-4" />
                <span>YouTube Channel</span>
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-3">
            <h3
              className={`font-heading font-bold text-base uppercase tracking-wider mb-4 ${
                isChristmasFooter ? 'text-xmas-gold-light' : 'text-yellow-sunshine'
              }`}
            >
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/80 hover:text-white hover:translate-x-1 inline-block transition-transform duration-150 text-sm py-0.5"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Contact & Location */}
          <div className="lg:col-span-4">
            <h3
              className={`font-heading font-bold text-base uppercase tracking-wider mb-4 ${
                isChristmasFooter ? 'text-xmas-gold-light' : 'text-yellow-sunshine'
              }`}
            >
              {t.footer.contactInfo}
            </h3>
            <ul className="space-y-3.5 text-sm text-white/85">
              <li className="flex items-start gap-3">
                <MapPin
                  className={`w-5 h-5 shrink-0 mt-0.5 ${
                    isChristmasFooter ? 'text-xmas-gold' : 'text-coral'
                  }`}
                />
                <div>
                  <span className="block font-semibold text-white">
                    {t.footer.addressTitle}
                  </span>
                  <span className="text-white/75 block mt-0.5">
                    {isSinhala ? schoolInfo.contact.address.si : schoolInfo.contact.address.en}
                  </span>
                  <a
                    href={schoolInfo.contact.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 text-xs hover:underline mt-1 font-semibold ${
                      isChristmasFooter ? 'text-xmas-gold-light' : 'text-yellow-sunshine'
                    }`}
                  >
                    <span>{t.footer.locationDirections}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Phone
                  className={`w-5 h-5 shrink-0 mt-0.5 ${
                    isChristmasFooter ? 'text-xmas-gold' : 'text-coral'
                  }`}
                />
                <div>
                  <span className="block font-semibold text-white">
                    {t.footer.phoneTitle}
                  </span>
                  <a
                    href={`tel:${schoolInfo.contact.phone}`}
                    className={`text-white/95 transition-colors font-bold block mt-0.5 text-base ${
                      isChristmasFooter ? 'hover:text-xmas-gold-light' : 'hover:text-coral'
                    }`}
                  >
                    {schoolInfo.contact.phoneDisplay}
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Credits */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-white/70">
          <p>
            © {currentYear} {isSinhala ? schoolInfo.name.si : schoolInfo.name.en}. {t.footer.copyright}
          </p>
          <div className="flex items-center gap-1.5">
            <span>{t.footer.builtWithLove}</span>
            <Heart
              className={`w-3.5 h-3.5 inline ${
                isChristmasFooter ? 'text-xmas-gold fill-xmas-gold' : 'text-coral fill-coral'
              }`}
            />
          </div>
        </div>
      </div>
    </footer>
  );
};
