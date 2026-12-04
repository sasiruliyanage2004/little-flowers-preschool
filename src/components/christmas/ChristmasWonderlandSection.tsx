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
import { isFeatureEnabled } from '@/config/seasonalTheme';
import {
  christmasContent,
  christmasShowcaseItems,
  ChristmasShowcaseItem,
} from '@/data/christmasContent';
import {
  ChristmasTreeIllustration,
  ChristmasWreathIllustration,
  CuteSnowmanIllustration,
  GiftBoxClusterIllustration,
  FairyLightsGarland,
  GoldStarSvg,
  PineGarlandCorner,
} from './ChristmasIllustrations';
import { ChristmasCountdown } from './ChristmasCountdown';

const IllustrationRenderer: React.FC<{
  type?: ChristmasShowcaseItem['illustrationType'];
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
    default:
      return <GiftBoxClusterIllustration className={className} />;
  }
};

export const ChristmasWonderlandSection: React.FC = () => {
  const { language, isSinhala } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const sectionCopy = christmasContent[language].section;

  const handleClose = useCallback(() => setSelectedIndex(null), []);
  const handleNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev !== null ? (prev + 1) % christmasShowcaseItems.length : 0
    );
  }, []);
  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev !== null
        ? (prev - 1 + christmasShowcaseItems.length) % christmasShowcaseItems.length
        : 0
    );
  }, []);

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

  if (!isFeatureEnabled('christmasSection')) {
    return null;
  }

  const activeItem =
    selectedIndex !== null ? christmasShowcaseItems[selectedIndex] : null;

  return (
    <>
      <section
        id="christmas-wonderland"
        aria-labelledby="christmas-wonderland-heading"
        className="py-16 sm:py-24 bg-gradient-to-b from-xmas-winter-soft via-cream to-cream relative overflow-hidden border-b border-xmas-gold/25"
      >
        {/* Top Fairy Lights Strand */}
        {isFeatureEnabled('decorations') && (
          <div className="absolute top-0 inset-x-0 z-10 opacity-90 pointer-events-none">
            <FairyLightsGarland />
          </div>
        )}

        {/* Periphery Pine Bough Corners (Large Desktop Margin Only so cards never get crowded) */}
        {isFeatureEnabled('decorations') && (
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

        {/* Soft ambient glow accents */}
        <div className="absolute top-24 -left-16 w-72 h-72 rounded-full bg-xmas-winter/60 blur-3xl pointer-events-none" />
        <div className="absolute bottom-16 -right-16 w-80 h-80 rounded-full bg-xmas-gold/15 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-4 sm:pt-6">
          {/* 1. Section Header */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto mb-10 sm:mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-xmas-forest text-xmas-gold-light border border-xmas-gold/50 shadow-sm text-xs sm:text-sm font-bold uppercase tracking-wider mb-4">
              <GoldStarSvg size={15} />
              <span className={isSinhala ? 'font-sinhala normal-case tracking-normal' : 'font-heading'}>
                {sectionCopy.badge}
              </span>
            </div>

            <h2
              id="christmas-wonderland-heading"
              className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold text-xmas-forest tracking-tight leading-tight ${
                isSinhala ? 'font-sinhala leading-[1.25]' : 'font-heading'
              }`}
            >
              {sectionCopy.headline}
            </h2>

            <p
              className={`mt-4 text-base sm:text-lg text-charcoal-light leading-relaxed max-w-2xl mx-auto ${
                isSinhala ? 'font-sinhala' : 'font-body'
              }`}
            >
              {sectionCopy.subhead}
            </p>
          </motion.div>

          {/* 2. Responsive Sri Lanka Timezone Christmas Countdown */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-10 sm:mb-12 max-w-5xl mx-auto"
          >
            <ChristmasCountdown variant="card" />
          </motion.div>

          {/* 3. Authentic + Illustrated Holiday Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {christmasShowcaseItems.map((item, idx) => {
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
                  className="group text-left bg-white rounded-3xl overflow-hidden border border-xmas-forest/10 hover:border-xmas-gold shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex flex-col focus:outline-none focus-visible:ring-4 focus-visible:ring-xmas-gold"
                >
                  {/* Visual Canvas */}
                  <div
                    className={`relative w-full aspect-[4/3] overflow-hidden ${
                      isPhoto
                        ? 'bg-charcoal/5'
                        : 'bg-gradient-to-br from-xmas-winter-soft via-cream to-xmas-winter/60 flex items-center justify-center p-6'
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
                        <div className="absolute inset-0 bg-gradient-to-t from-xmas-forest/50 via-transparent to-transparent opacity-60 group-hover:opacity-75 transition-opacity" />
                      </>
                    ) : (
                      <div className="w-44 h-44 sm:w-48 sm:h-48 transition-transform duration-500 group-hover:scale-105">
                        <IllustrationRenderer type={item.illustrationType} />
                      </div>
                    )}

                    {/* Top Left Type Tag */}
                    <div className="absolute top-3.5 left-3.5 z-10">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold shadow-sm backdrop-blur-md ${
                          isPhoto
                            ? 'bg-xmas-forest/90 text-white border border-xmas-gold/40'
                            : 'bg-xmas-burgundy text-white'
                        } ${isSinhala ? 'font-sinhala' : 'font-heading'}`}
                      >
                        {isPhoto ? (
                          <Camera className="w-3 h-3 text-xmas-gold-light" />
                        ) : (
                          <Palette className="w-3 h-3 text-xmas-gold-light" />
                        )}
                        <span>{item.tag[language]}</span>
                      </span>
                    </div>

                    {/* Top Right Zoom Cue */}
                    <div className="absolute top-3.5 right-3.5 z-10 w-9 h-9 rounded-full bg-white/90 text-xmas-forest flex items-center justify-center shadow-sm opacity-85 group-hover:opacity-100 group-hover:bg-xmas-forest group-hover:text-white transition-all">
                      <ZoomIn className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between bg-white">
                    <div>
                      <h3
                        className={`font-bold text-lg sm:text-xl text-xmas-forest group-hover:text-xmas-burgundy transition-colors ${
                          isSinhala ? 'font-sinhala' : 'font-heading'
                        }`}
                      >
                        {item.title[language]}
                      </h3>
                      <p
                        className={`mt-2 text-xs sm:text-sm text-charcoal-light leading-relaxed ${
                          isSinhala ? 'font-sinhala' : 'font-body'
                        }`}
                      >
                        {item.description[language]}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-charcoal/5 flex items-center justify-between text-[11px] font-semibold text-charcoal-muted">
                      <span>{item.authenticityNote[language]}</span>
                      <span className="text-xmas-burgundy font-bold inline-flex items-center gap-1">
                        <span>{sectionCopy.viewItem}</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* 4. Honest Gallery Note + Seamless 2027 Admissions Harmony Callout */}
          <div className="mt-10 sm:mt-12 space-y-6">
            <p className="text-center text-xs sm:text-sm text-charcoal-muted font-body max-w-2xl mx-auto">
              <Sparkles className="w-3.5 h-3.5 inline text-xmas-gold-deep mr-1.5 -mt-0.5" />
              {sectionCopy.galleryNote}
            </p>

            {isFeatureEnabled('admissionsHarmony') && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-xmas-gold/40 shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-xmas-forest text-xmas-gold-light flex items-center justify-center shrink-0 shadow-sm">
                    <CalendarCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <h3
                      className={`text-lg sm:text-xl font-extrabold text-xmas-forest ${
                        isSinhala ? 'font-sinhala' : 'font-heading'
                      }`}
                    >
                      {sectionCopy.admissionsBridgeTitle}
                    </h3>
                    <p
                      className={`mt-1 text-xs sm:text-sm text-charcoal-light max-w-2xl leading-relaxed ${
                        isSinhala ? 'font-sinhala' : 'font-body'
                      }`}
                    >
                      {sectionCopy.admissionsBridgeDesc}
                    </p>
                  </div>
                </div>

                <Link
                  href="/admissions"
                  className={`shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-xmas-burgundy hover:bg-xmas-burgundy-deep text-white font-bold text-xs sm:text-sm shadow-md transition-all transform hover:-translate-y-0.5 active:translate-y-0 min-h-[44px] ${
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

      {/* Accessible Christmas Showcase Lightbox */}
      {activeItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="xmas-lightbox-title"
          aria-describedby="xmas-lightbox-desc"
          className="fixed inset-0 z-50 flex items-center justify-center bg-xmas-forest-deep/92 backdrop-blur-md p-3 sm:p-6"
          onClick={handleClose}
        >
          {/* Top Controls */}
          <div
            className="absolute top-0 inset-x-0 p-4 sm:p-6 flex items-center justify-between text-white z-20"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="px-3.5 py-1.5 rounded-full bg-white/10 border border-xmas-gold/40 text-xs sm:text-sm font-heading font-semibold text-xmas-gold-light">
              {selectedIndex + 1} / {christmasShowcaseItems.length}
            </span>

            <button
              type="button"
              onClick={handleClose}
              aria-label={sectionCopy.closeModal}
              className="p-2.5 sm:p-3 rounded-full bg-white/10 hover:bg-xmas-burgundy text-white transition-all min-w-[44px] min-h-[44px] flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-xmas-gold"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>

          {/* Prev / Next Navigation */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            aria-label={isSinhala ? 'පෙර දසුන' : 'Previous showcase item'}
            className="absolute left-2 sm:left-6 z-20 p-3 rounded-full bg-white/10 hover:bg-white/25 text-white transition-all min-w-[44px] min-h-[44px] flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-xmas-gold"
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
            className="absolute right-2 sm:right-6 z-20 p-3 rounded-full bg-white/10 hover:bg-white/25 text-white transition-all min-w-[44px] min-h-[44px] flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-xmas-gold"
          >
            <ChevronRight className="w-6 h-6 sm:w-7 sm:h-7" />
          </button>

          {/* Modal Card */}
          <div
            className="relative max-w-4xl w-full bg-xmas-forest border border-xmas-gold/35 rounded-3xl overflow-hidden shadow-2xl z-10 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className={`relative w-full h-[48vh] sm:h-[58vh] flex items-center justify-center ${
                activeItem.mediaType === 'photo'
                  ? 'bg-black/40'
                  : 'bg-gradient-to-br from-xmas-winter-soft via-cream to-xmas-winter p-8'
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
                  <IllustrationRenderer type={activeItem.illustrationType} />
                </div>
              )}
            </div>

            <div className="p-5 sm:p-7 bg-xmas-forest text-white text-center border-t border-white/10">
              <span className="inline-block px-3 py-1 rounded-full bg-xmas-burgundy text-xmas-gold-light text-[11px] font-bold mb-2">
                {activeItem.authenticityNote[language]}
              </span>
              <h3
                id="xmas-lightbox-title"
                className={`text-xl sm:text-2xl font-bold text-xmas-gold-glow ${
                  isSinhala ? 'font-sinhala' : 'font-heading'
                }`}
              >
                {activeItem.title[language]}
              </h3>
              <p
                id="xmas-lightbox-desc"
                className={`mt-2 text-sm sm:text-base text-white/85 max-w-2xl mx-auto leading-relaxed ${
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
