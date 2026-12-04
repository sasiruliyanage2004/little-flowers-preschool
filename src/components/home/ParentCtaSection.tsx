'use client';

import React from 'react';
import Link from 'next/link';
import { HeartHandshake, Phone, MessageCircle, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { schoolInfo } from '@/data/siteContent';
import { FlowerIcon, DaisyIcon } from '@/components/ui/FlowerDeco';
import { isFeatureEnabled } from '@/config/seasonalTheme';
import { GoldStarSvg, SnowflakeSvg } from '@/components/christmas/ChristmasIllustrations';

export const ParentCtaSection: React.FC = () => {
  const { t, isSinhala } = useLanguage();
  const isChristmasCta = isFeatureEnabled('decorations');

  return (
    <section
      className={`py-20 lg:py-28 relative overflow-hidden ${
        isChristmasCta
          ? 'bg-gradient-to-br from-cream via-xmas-winter-soft to-xmas-burgundy-soft/50'
          : 'bg-gradient-to-br from-cream via-pink-soft/25 to-yellow-sunshine/20'
      }`}
    >
      {/* Decorative Floating Elements */}
      {isChristmasCta ? (
        <>
          <div className="absolute top-8 left-8 sm:top-12 sm:left-16 animate-float-slow opacity-60 pointer-events-none">
            <GoldStarSvg size={34} color="#D6AD57" />
          </div>
          <div className="absolute bottom-8 right-8 sm:bottom-12 sm:right-16 animate-float-medium opacity-70 pointer-events-none">
            <SnowflakeSvg size={36} color="#9BCBF0" />
          </div>
          <div className="absolute top-1/2 right-8 hidden sm:block animate-float-reverse opacity-50 pointer-events-none">
            <DaisyIcon size={34} color="#F28B78" />
          </div>
        </>
      ) : (
        <>
          <div className="absolute top-8 left-8 sm:top-12 sm:left-16 animate-float-slow opacity-60 pointer-events-none">
            <DaisyIcon size={48} color="#F28B78" />
          </div>
          <div className="absolute bottom-8 right-8 sm:bottom-12 sm:right-16 animate-float-medium opacity-60 pointer-events-none">
            <DaisyIcon size={44} color="#8EC6A0" />
          </div>
          <div className="absolute top-1/2 right-8 hidden sm:block animate-float-reverse opacity-40 pointer-events-none">
            <FlowerIcon size={36} color="#FFD66B" />
          </div>
        </>
      )}

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div
          className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 shadow-sm text-xs sm:text-sm font-heading font-bold uppercase tracking-wider mb-6 border ${
            isChristmasCta
              ? 'border-xmas-gold/50 text-xmas-burgundy'
              : 'border-charcoal/10 text-coral-dark'
          }`}
        >
          {isChristmasCta ? <GoldStarSvg size={15} /> : <FlowerIcon size={16} color="#F28B78" />}
          <span>{isSinhala ? 'ඇතුළත් කිරීම් විමසන්න' : 'Admissions & Enquiries'}</span>
        </div>

        <h2
          className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight ${
            isChristmasCta ? 'text-xmas-forest' : 'text-charcoal'
          } ${isSinhala ? 'font-sinhala' : 'font-heading'}`}
        >
          {t.parentCta.headline}
        </h2>

        <p className="mt-6 text-base sm:text-lg lg:text-xl text-charcoal-light font-body leading-relaxed max-w-2xl mx-auto">
          {t.parentCta.description}
        </p>

        {/* Action Buttons */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/admissions"
            className={`inline-flex items-center gap-2.5 px-8 py-4 rounded-full text-white font-heading font-bold text-base shadow-xl transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 min-h-[44px] ${
              isChristmasCta
                ? 'bg-xmas-burgundy hover:bg-xmas-burgundy-deep border border-xmas-gold/50'
                : 'bg-coral shadow-coral/30 hover:bg-coral-dark hover:shadow-2xl'
            }`}
          >
            <HeartHandshake className="w-5 h-5" />
            <span>{t.parentCta.enquireBtn}</span>
          </Link>

          <Link
            href="/contact"
            className={`inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-white font-heading font-bold text-base border-2 shadow-sm hover:shadow-md transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 min-h-[44px] ${
              isChristmasCta
                ? 'text-xmas-forest border-xmas-forest/15 hover:border-xmas-burgundy hover:text-xmas-burgundy'
                : 'text-charcoal border-charcoal/10 hover:border-coral hover:text-coral'
            }`}
          >
            <span>{t.parentCta.contactBtn}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Quick Contact Line */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm font-heading font-semibold text-charcoal-light">
          <a
            href={`tel:${schoolInfo.contact.phone}`}
            className="inline-flex items-center gap-2 hover:text-xmas-burgundy transition-colors"
          >
            <Phone className={`w-4 h-4 ${isChristmasCta ? 'text-xmas-burgundy' : 'text-coral'}`} />
            <span>{t.parentCta.callNow}</span>
          </a>

          <span className="hidden sm:inline text-charcoal/20">•</span>

          <a
            href={schoolInfo.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:text-emerald-700 transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-emerald-600" />
            <span>WhatsApp: {schoolInfo.contact.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </section>
  );
};
