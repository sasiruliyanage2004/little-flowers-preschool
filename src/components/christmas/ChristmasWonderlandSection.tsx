'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Sparkles,
  ZoomIn,
  X,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  CalendarCheck,
  Camera,
  Palette,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useTheme } from '@/context/ThemeContext';
import { christmasContent, christmasShowcaseItems } from '@/data/christmasContent';
import { newYear2027Content, newYearShowcaseItems, SeasonalIllustrationKey } from '@/data/seasonalContent';
import {
  ChristmasTreeIllustration,
  ChristmasWreathIllustration,
  CuteSnowmanIllustration,
  GiftBoxClusterIllustration,
  FairyLightsGarland,
  GoldStarSvg,
  PineGarlandCorner,
} from './ChristmasIllustrations';
import {
  BlossomBranchCorner,
  GardenFriendshipIllustration,
  NewYearFloraIllustration,
  PastelButterflySvg,
  SpringBuntingGarland,
  SunriseSunIllustration,
} from './NewYearIllustrations';
import { ChristmasCountdown } from './ChristmasCountdown';

const SeasonalIllustrationArtwork: React.FC<{
  type?: SeasonalIllustrationKey;
  className?: string;
}> = ({ type, className = 'w-full h-full' }) => {
  switch (type) {
    case 'tree-crafts':
      return <ChristmasTreeIllustration className={className} />;
    case 'carols-music':
      return <ChristmasWreathIllustration className={className} />;
    case 'winter-storytime':
      return <CuteSnowmanIllustration className={className} />;
    case 'giving-joy':
      return <GiftBoxClusterIllustration className={className} />;
    case 'newyear-sunshine':
      return <SunriseSunIllustration className={className} />;
    case 'newyear-creativity':
      return <NewYearFloraIllustration className={className} />;
    case 'newyear-friendship':
      return <GardenFriendshipIllustration className={className} />;
    case 'newyear-garden':
    default:
      return <SunriseSunIllustration className={className} />;
  }
};

export const ChristmasWonderlandSection: React.FC = () => {
  const { language, isSinhala } = useLanguage();
  const { activeSeason, activeCampaign } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const isChristmas = activeSeason === 'christmas-2026';
  const isNewYear = activeSeason === 'new-year-2027';
  const shouldRenderSection =
    (isChristmas || isNewYear) && activeCampaign.visibility.seasonalSection;

  const items = isNewYear ? newYearShowcaseItems : christmasShowcaseItems;
  const sectionCopy = isNewYear
    ? newYear2027Content[language].section
    : christmasContent[language].section;

  const handleClose = useCallback(() => setSelectedIndex(null), []);
  const handleNext = useCallback(() => {
    setSelectedIndex((prev) => (prev !== null ? (prev + 1) % items.length : 0));
  }, [items.length]);
  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev !== null ? (prev - 1 + items.length) % items.length : 0
    );
  }, [items.length]);

  // Reset modal if season switches automatically while open
  useEffect(() => {
    setSelectedIndex(null);
  }, [activeSeason]);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex, handleClose, handleNext, handlePrev]);

  if (!shouldRenderSection) {
    return null;
  }

  const activeItem = selectedIndex !== null ? items[selectedIndex] : null;
  const sectionId = isNewYear ? 'new-year-wonderland' : 'christmas-wonderland';
  const headingId = `${sectionId}-heading`;

  return (
    <>
      <section
        id={sectionId}
        aria-labelledby={headingId}
        className="py-16 sm:py-24 bg-gradient-to-b from-canvas-alt via-canvas to-canvas relative overflow-hidden border-b border-line transition-colors duration-300"
      >
        {/* Seasonal Top Garland + Corner Illustrations */}
        {activeCampaign.animations.heroDecorations && (
          <>
            <div className="absolute top-0 inset-x-0 z-10 opacity-90 pointer-events-none">
              {isNewYear ? <SpringBuntingGarland /> : <FairyLightsGarland />}
            </div>

            {isNewYear ? (
              <>
                <BlossomBranchCorner
                  side="left"
                  className="hidden xl:block absolute top-0 left-0 w-36 2xl:w-44 h-auto opacity-85 z-0"
                />
                <BlossomBranchCorner
                  side="right"
                  className="hidden xl:block absolute top-0 right-0 w-36 2xl:w-44 h-auto opacity-85 z-0"
                />
              </>
            ) : (
              <>
                <PineGarlandCorner
                  side="left"
                  className="hidden xl:block absolute top-0 left-0 w-36 2xl:w-44 h-auto opacity-80 z-0"
                />
                <PineGarlandCorner
                  side="right"
                  className="hidden xl:block absolute top-0 right-0 w-36 2xl:w-44 h-auto opacity-80 z-0"
                />
              </>
            )}
          </>
        )}

        {/* Soft ambient glow accents */}
        <div className="absolute top-24 -left-16 w-72 h-72 rounded-full bg-pastel-sky/40 blur-3xl pointer-events-none" />
        <div className="absolute bottom-16 -right-16 w-80 h-80 rounded-full bg-brand-accent/15 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-4 sm:pt-6">
          {/* 1. Section Header */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto mb-10 sm:mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface-elevated text-brand-accent-text border border-brand-accent/40 shadow-sm text-xs sm:text-sm font-bold uppercase tracking-wider mb-4">
              {isNewYear ? (
                <PastelButterflySvg size={17} />
              ) : (
                <GoldStarSvg size={15} />
              )}
              <span className={isSinhala ? 'font-sinhala normal-case tracking-normal' : 'font-heading'}>
                {sectionCopy.badge}
              </span>
            </div>

            <h2
              id={headingId}
              className={`text-2xl sm:text-3xl lg:text-[2.65rem] text-fg ${
                isSinhala
                  ? 'font-sinhala font-bold leading-sinhala'
                  : 'font-heading font-extrabold sm:text-4xl lg:text-5xl leading-tight tracking-tight'
              }`}
            >
              {sectionCopy.headline}
            </h2>

            <p
              className={`mt-4 text-base sm:text-lg text-fg-secondary max-w-2xl mx-auto ${
                isSinhala ? 'font-sinhala leading-[1.75]' : 'font-body leading-relaxed'
              }`}
            >
              {sectionCopy.subhead}
            </p>
          </motion.div>

          {/* 2. Christmas Countdown (Strictly Rendered in December Christmas Only) */}
          {isChristmas && activeCampaign.animations.countdownEnabled && (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mb-10 sm:mb-12 max-w-5xl mx-auto"
            >
              <ChristmasCountdown variant="card" />
            </motion.div>
          )}

          {/* 3. Authentic + Illustrated Seasonal Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {items.map((item, idx) => {
              const isPhoto = item.mediaType === 'photo' && item.imageSrc;

              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: Math.min(idx * 0.06, 0.25) }}
                  aria-label={`${item.title[language]} — ${sectionCopy.viewItem}`}
                  className="group text-left bg-surface rounded-3xl overflow-hidden border border-line hover:border-brand-accent shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex flex-col focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-accent"
                >
                  {/* Visual Canvas */}
                  <div
                    className={`relative w-full aspect-[4/3] overflow-hidden ${
                      isPhoto
                        ? 'bg-canvas-alt'
                        : 'bg-gradient-to-br from-canvas-alt via-surface-elevated to-pastel-sky/35 dark:from-surface-elevated dark:via-surface dark:to-canvas-alt flex items-center justify-center p-6'
                    }`}
                  >
                    {isPhoto && item.imageSrc ? (
                      <>
                        <Image
                          src={item.imageSrc}
                          alt={item.alt[language]}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                          className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 group-hover:opacity-75 transition-opacity" />
                      </>
                    ) : (
                      <div className="w-44 h-44 sm:w-48 sm:h-48 transition-transform duration-500 group-hover:scale-105">
                        <SeasonalIllustrationArtwork
                          type={item.illustrationType as SeasonalIllustrationKey}
                        />
                      </div>
                    )}

                    {/* Top Left Type Tag */}
                    <div className="absolute top-3.5 left-3.5 z-10">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold shadow-sm backdrop-blur-md text-white ${
                          isPhoto
                            ? 'bg-xmas-forest/90 border border-xmas-gold/40'
                            : 'bg-brand-cta'
                        } ${isSinhala ? 'font-sinhala' : 'font-heading'}`}
                      >
                        {isPhoto ? (
                          <Camera className="w-3 h-3 text-xmas-gold-light" />
                        ) : (
                          <Palette className="w-3 h-3 text-yellow-sunshine" />
                        )}
                        <span>{item.tag[language]}</span>
                      </span>
                    </div>

                    {/* Top Right Zoom Cue */}
                    <div className="absolute top-3.5 right-3.5 z-10 w-9 h-9 rounded-full bg-surface/95 text-fg flex items-center justify-center shadow-sm border border-line/60 opacity-90 group-hover:opacity-100 group-hover:bg-brand-cta group-hover:text-white transition-all">
                      <ZoomIn className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between bg-surface transition-colors">
                    <div>
                      <h3
                        className={`font-bold text-lg sm:text-xl text-fg group-hover:text-brand-cta transition-colors ${
                          isSinhala ? 'font-sinhala leading-sinhala' : 'font-heading leading-snug'
                        }`}
                      >
                        {item.title[language]}
                      </h3>
                      <p
                        className={`mt-2 text-xs sm:text-sm text-fg-secondary ${
                          isSinhala ? 'font-sinhala leading-[1.7]' : 'font-body leading-relaxed'
                        }`}
                      >
                        {item.description[language]}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-line flex items-center justify-between text-[11px] font-semibold text-fg-muted">
                      <span>{item.authenticityNote[language]}</span>
                      <span className="text-brand-accent-text font-bold inline-flex items-center gap-1">
                        <span>{sectionCopy.viewItem}</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* 4. Honest Note + Seamless Admissions Bridge Card */}
          <div className="mt-10 sm:mt-12 space-y-6">
            <p className="text-center text-xs sm:text-sm text-fg-muted font-body max-w-2xl mx-auto">
              <Sparkles className="w-3.5 h-3.5 inline text-brand-accent-text mr-1.5 -mt-0.5" />
              {sectionCopy.galleryNote}
            </p>

            {activeCampaign.visibility.admissionsHarmony && (
              <div className="bg-surface rounded-3xl p-6 sm:p-8 border-2 border-brand-accent/45 shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6 transition-colors">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-brand-cta text-white flex items-center justify-center shrink-0 shadow-sm">
                    <CalendarCheck className="w-6 h-6 text-yellow-sunshine" />
                  </div>
                  <div>
                    <h3
                      className={`text-lg sm:text-xl text-fg ${
                        isSinhala ? 'font-sinhala font-bold leading-sinhala' : 'font-heading font-extrabold'
                      }`}
                    >
                      {sectionCopy.admissionsBridgeTitle}
                    </h3>
                    <p
                      className={`mt-1 text-xs sm:text-sm text-fg-secondary max-w-2xl leading-relaxed ${
                        isSinhala ? 'font-sinhala' : 'font-body'
                      }`}
                    >
                      {sectionCopy.admissionsBridgeDesc}
                    </p>
                  </div>
                </div>

                <Link
                  href="/admissions"
                  className={`shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-brand-cta hover:bg-brand-cta-hover text-white font-bold text-xs sm:text-sm shadow-md transition-all transform hover:-translate-y-0.5 active:translate-y-0 min-h-[44px] focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-accent ${
                    isSinhala ? 'font-sinhala' : 'font-heading'
                  }`}
                >
                  <span>{sectionCopy.admissionsBridgeBtn}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Accessible Seasonal Lightbox Modal */}
      {activeItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="seasonal-lightbox-title"
          aria-describedby="seasonal-lightbox-desc"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-6"
          onClick={handleClose}
        >
          {/* Top Controls */}
          <div
            className="absolute top-0 inset-x-0 p-4 sm:p-6 flex items-center justify-between text-white z-20"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="px-3.5 py-1.5 rounded-full bg-white/10 border border-xmas-gold/40 text-xs sm:text-sm font-heading font-semibold text-xmas-gold-light">
              {selectedIndex + 1} / {items.length}
            </span>

            <button
              type="button"
              onClick={handleClose}
              aria-label={sectionCopy.closeModal}
              className="p-2.5 sm:p-3 rounded-full bg-white/10 hover:bg-brand-cta text-white transition-all min-w-[44px] min-h-[44px] flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            aria-label={isSinhala ? 'පෙර දසුන' : 'Previous showcase item'}
            className="absolute left-2 sm:left-6 z-20 p-3 rounded-full bg-white/10 hover:bg-white/25 text-white transition-all min-w-[44px] min-h-[44px] flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
          >
            <ChevronLeft className="w-6 h-6 sm:w-7 sm:h-7" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            aria-label={isSinhala ? 'ඊළඟ දසුන' : 'Next showcase item'}
            className="absolute right-2 sm:right-6 z-20 p-3 rounded-full bg-white/10 hover:bg-white/25 text-white transition-all min-w-[44px] min-h-[44px] flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
          >
            <ChevronRight className="w-6 h-6 sm:w-7 sm:h-7" />
          </button>

          <div
            className="relative max-w-4xl w-full bg-surface border border-line rounded-3xl overflow-hidden shadow-2xl z-10 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className={`relative w-full h-[48vh] sm:h-[58vh] flex items-center justify-center ${
                activeItem.mediaType === 'photo'
                  ? 'bg-black/40'
                  : 'bg-gradient-to-br from-canvas-alt via-surface-elevated to-pastel-sky/40 p-8'
              }`}
            >
              {activeItem.mediaType === 'photo' && activeItem.imageSrc ? (
                <Image
                  src={activeItem.imageSrc}
                  alt={activeItem.alt[language]}
                  fill
                  sizes="(max-width: 1200px) 100vw, 1000px"
                  priority
                  className="object-contain"
                />
              ) : (
                <div className="w-64 h-64 sm:w-80 sm:h-80">
                  <SeasonalIllustrationArtwork
                    type={activeItem.illustrationType as SeasonalIllustrationKey}
                  />
                </div>
              )}
            </div>

            <div className="p-5 sm:p-7 bg-surface text-center border-t border-line">
              <span className="inline-block px-3 py-1 rounded-full bg-brand-cta text-white text-[11px] font-bold mb-2">
                {activeItem.authenticityNote[language]}
              </span>
              <h3
                id="seasonal-lightbox-title"
                className={`text-xl sm:text-2xl font-bold text-fg ${
                  isSinhala ? 'font-sinhala' : 'font-heading'
                }`}
              >
                {activeItem.title[language]}
              </h3>
              <p
                id="seasonal-lightbox-desc"
                className={`mt-2 text-sm sm:text-base text-fg-secondary max-w-2xl mx-auto leading-relaxed ${
                  isSinhala ? 'font-sinhala' : 'font-body'
                }`}
              >
                {activeItem.description[language]}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
