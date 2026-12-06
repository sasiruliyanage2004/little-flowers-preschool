'use client';

import React from 'react';
import Link from 'next/link';
import { HeartHandshake, Phone, MessageCircle, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useTheme } from '@/context/ThemeContext';
import { schoolInfo } from '@/data/siteContent';
import { FlowerIcon, DaisyIcon } from '@/components/ui/FlowerDeco';
import { ShowcaseFrame } from '@/components/ui/MotionPrimitives';
import { GoldStarSvg, SnowflakeSvg } from '@/components/christmas/ChristmasIllustrations';
import { PastelButterflySvg } from '@/components/christmas/NewYearIllustrations';

export const ParentCtaSection: React.FC = () => {
  const { t, isSinhala } = useLanguage();
  const { activeSeason, activeCampaign } = useTheme();

  const isChristmas = activeSeason === 'christmas-2026' && activeCampaign.animations.heroDecorations;
  const isNewYear = activeSeason === 'new-year-2027' && activeCampaign.animations.heroDecorations;

  return (
    <section className="py-20 lg:py-28 bg-gradient-to-br from-canvas-alt via-pastel-pink/25 to-pastel-yellow/25 relative overflow-hidden transition-colors duration-300">
      {/* Season-Responsive Subtle Floating Accent Elements */}
      {isChristmas ? (
        <>
          <div className="absolute top-8 left-8 sm:top-12 sm:left-16 animate-float-slow opacity-65 pointer-events-none">
            <GoldStarSvg size={34} color="#D6AD57" />
          </div>
          <div className="absolute bottom-8 right-8 sm:bottom-12 sm:right-16 animate-float-medium opacity-70 pointer-events-none">
            <SnowflakeSvg size={36} color="#9BCBF0" />
          </div>
          <div className="absolute top-1/2 right-8 hidden sm:block animate-float-reverse opacity-50 pointer-events-none">
            <DaisyIcon size={34} color="#E9A49B" />
          </div>
        </>
      ) : isNewYear ? (
        <>
          <div className="absolute top-8 left-8 sm:top-12 sm:left-16 animate-float-slow opacity-75 pointer-events-none">
            <PastelButterflySvg size={36} wingColor="#E9A49B" accentColor="#D6A84B" />
          </div>
          <div className="absolute bottom-8 right-8 sm:bottom-12 sm:right-16 animate-float-medium opacity-70 pointer-events-none">
            <DaisyIcon size={40} color="#F9DCE5" />
          </div>
          <div className="absolute top-1/2 right-8 hidden sm:block animate-float-reverse opacity-55 pointer-events-none">
            <FlowerIcon size={34} color="#8EC6A0" />
          </div>
        </>
      ) : (
        <>
          <div className="absolute top-8 left-8 sm:top-12 sm:left-16 animate-float-slow opacity-60 pointer-events-none">
            <DaisyIcon size={48} color="#E9A49B" />
          </div>
          <div className="absolute bottom-8 right-8 sm:bottom-12 sm:right-16 animate-float-medium opacity-60 pointer-events-none">
            <DaisyIcon size={44} color="#8EC6A0" />
          </div>
          <div className="absolute top-1/2 right-8 hidden sm:block animate-float-reverse opacity-40 pointer-events-none">
            <FlowerIcon size={36} color="#FFD66B" />
          </div>
        </>
      )}

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ShowcaseFrame innerClassName="p-8 sm:p-12 lg:p-14 text-center">
          <div
            className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface-elevated/90 shadow-sm text-xs sm:text-sm font-bold mb-6 border border-brand-accent/35 text-brand-accent-text ${
              isSinhala ? 'font-sinhala tracking-normal' : 'font-heading uppercase tracking-wider'
            }`}
          >
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full bg-brand-accent shadow-[0_0_8px_rgb(var(--brand-accent))]"
            />
            {isChristmas ? (
              <GoldStarSvg size={15} />
            ) : isNewYear ? (
              <PastelButterflySvg size={16} />
            ) : (
              <FlowerIcon size={16} color="currentColor" />
            )}
            <span>{isSinhala ? 'ඇතුළත් කිරීම් විමසන්න' : 'Admissions & Enquiries'}</span>
          </div>

          <h2
            className={`text-2xl sm:text-3xl lg:text-[2.65rem] text-fg ${
              isSinhala
                ? 'font-sinhala font-bold leading-sinhala'
                : 'font-heading font-extrabold sm:text-4xl lg:text-5xl leading-tight tracking-tight'
            }`}
          >
            {t.parentCta.headline}
          </h2>

          <p className="mt-6 text-base sm:text-lg lg:text-xl text-fg-secondary font-body leading-relaxed max-w-2xl mx-auto">
            {t.parentCta.description}
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/admissions"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-brand-cta hover:bg-brand-cta-hover text-white font-heading font-bold text-base shadow-xl transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
            >
              <HeartHandshake className="w-5 h-5" />
              <span>{t.parentCta.enquireBtn}</span>
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-surface text-fg font-heading font-bold text-base border border-line hover:border-brand-accent/60 hover:text-brand-cta shadow-sm hover:shadow-md transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
            >
              <span>{t.parentCta.contactBtn}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm font-heading font-semibold text-fg-secondary">
            <a
              href={`tel:${schoolInfo.contact.phone}`}
              className="inline-flex items-center gap-2 hover:text-brand-cta transition-colors"
            >
              <Phone className="w-4 h-4 text-brand-cta" />
              <span>{t.parentCta.callNow}</span>
            </a>

            <span className="hidden sm:inline text-line">•</span>

            <a
              href={schoolInfo.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-emerald-500 transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-emerald-500" />
              <span>WhatsApp: {schoolInfo.contact.phoneDisplay}</span>
            </a>
          </div>
        </ShowcaseFrame>
      </div>
    </section>
  );
};
