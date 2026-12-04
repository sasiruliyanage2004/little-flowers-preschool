'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, HeartHandshake, Sparkles } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { FlowerIcon, DaisyIcon } from '@/components/ui/FlowerDeco';
import { isFeatureEnabled } from '@/config/seasonalTheme';
import { christmasContent } from '@/data/christmasContent';
import {
  ChristmasTreeIllustration,
  FairyLightsGarland,
  GoldStarSvg,
  PineGarlandCorner,
  SnowflakeSvg,
} from '@/components/christmas/ChristmasIllustrations';
import { ChristmasCountdown } from '@/components/christmas/ChristmasCountdown';

export const HeroSection: React.FC = () => {
  const { t, language, isSinhala } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [enableDesktopVideo, setEnableDesktopVideo] = useState(false);

  const isChristmasHero = isFeatureEnabled('heroTransformation');
  const showDecorations = isFeatureEnabled('decorations');
  const xmasHeroCopy = christmasContent[language].hero;

  useEffect(() => {
    if (prefersReducedMotion) {
      setEnableDesktopVideo(false);
      return;
    }

    // Preserve mobile performance: only mount background video on tablet/desktop viewports
    // unless Data Saver mode is active on the user's connection.
    const navConn = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection;
    if (navConn?.saveData) {
      setEnableDesktopVideo(false);
      return;
    }

    const mq = window.matchMedia('(min-width: 768px)');
    const updateMedia = () => setEnableDesktopVideo(mq.matches);
    updateMedia();
    mq.addEventListener('change', updateMedia);
    return () => mq.removeEventListener('change', updateMedia);
  }, [prefersReducedMotion]);

  const scrollToSection = (id: string) => {
    const el =
      document.getElementById(id) ||
      document.getElementById('admissions-2027') ||
      document.getElementById('established');
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    } else {
      window.scrollBy({ top: window.innerHeight * 0.9, behavior: 'smooth' });
    }
  };

  return (
    <section
      className={`relative w-full min-h-[100svh] lg:h-[100svh] lg:min-h-[660px] flex items-center justify-start overflow-hidden ${
        isChristmasHero ? 'bg-xmas-forest-deep' : 'bg-charcoal'
      }`}
    >
      {/* 1. Immediate Poster Base Layer (Fast LCP on all devices) + Desktop Looping School Video */}
      <div className="absolute inset-0 w-full h-full overflow-hidden z-0">
        <Image
          src="/images/hero-video-poster.jpg"
          alt="Little Flowers Preschool children running happily together across courtyard in Makola"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center pointer-events-none"
        />

        {enableDesktopVideo && !prefersReducedMotion && (
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            poster="/images/hero-video-poster.jpg"
            className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
            aria-label="Little Flowers Preschool children running happily together across courtyard in Makola"
          >
            <source src="/videos/hero-seamless-loop.webm" type="video/webm" />
            <source src="/videos/hero-seamless-loop.mp4" type="video/mp4" />
          </video>
        )}
      </div>

      {/* 2. Carefully Balanced Scrim Overlay for High-Contrast Typography */}
      {isChristmasHero ? (
        <>
          <div className="absolute inset-0 bg-gradient-to-r from-xmas-forest-deep/95 via-xmas-forest/75 to-xmas-forest/30 sm:via-xmas-forest/65 sm:to-xmas-forest/20 pointer-events-none z-10" />
          <div className="absolute inset-0 bg-gradient-to-b from-xmas-forest-deep/75 via-transparent to-xmas-forest-deep/85 pointer-events-none z-10" />
          {/* Subtle warm festive glow behind editorial focal point */}
          <div
            className="absolute top-1/3 left-10 w-[28rem] h-[28rem] rounded-full bg-xmas-gold/10 blur-3xl pointer-events-none z-10"
            aria-hidden="true"
          />
        </>
      ) : (
        <>
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/95 via-charcoal/75 to-charcoal/25 sm:via-charcoal/65 sm:to-charcoal/15 pointer-events-none z-10" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/75 pointer-events-none z-10" />
        </>
      )}

      {/* 3. Subtle Periphery Decorations (Never Blocking Text or Clicks) */}
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden z-15 select-none"
        aria-hidden="true"
      >
        {isChristmasHero && showDecorations ? (
          <>
            {/* Top Glowing Fairy Lights Garland tucked neatly under navbar */}
            <div className="absolute top-[60px] sm:top-[68px] inset-x-0 opacity-95">
              <FairyLightsGarland />
            </div>

            {/* Delicate Pine Corners */}
            <PineGarlandCorner
              side="right"
              className="hidden sm:block absolute top-14 right-0 w-36 md:w-44 h-auto opacity-85"
            />
            <PineGarlandCorner
              side="left"
              className="hidden xl:block absolute top-14 left-0 w-36 h-auto opacity-75"
            />

            {/* Floating Snowflakes & Stars (Periphery Only) */}
            <div className="absolute top-[22%] right-[8%] opacity-60 animate-float-slow hidden md:block">
              <SnowflakeSvg size={28} color="#DCEFFA" />
            </div>
            <div className="absolute top-[36%] right-[16%] opacity-55 animate-float-medium hidden lg:block">
              <GoldStarSvg size={24} color="#D6AD57" />
            </div>
            <div className="absolute bottom-[28%] right-[6%] opacity-90 hidden xl:block w-40 h-44 drop-shadow-2xl">
              <ChristmasTreeIllustration />
            </div>
          </>
        ) : (
          <>
            <div className="absolute top-[20%] right-[6%] opacity-30 animate-float-slow hidden sm:block">
              <DaisyIcon size={34} color="#FFD66B" />
            </div>
            <div className="absolute bottom-[22%] right-[10%] opacity-25 animate-float-medium hidden lg:block">
              <FlowerIcon size={30} color="#F28B78" />
            </div>
            <div className="absolute top-[35%] left-[2%] opacity-15 animate-float-reverse hidden sm:block">
              <FlowerIcon size={26} color="#CBE8D5" />
            </div>
          </>
        )}
      </div>

      {/* 4. Left-Aligned Editorial Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full pt-20 sm:pt-24 pb-20 sm:pb-24">
        <div className="max-w-2xl lg:max-w-3xl flex flex-col items-start text-left">
          {/* Badge: Original Emblem + Seasonal or Standard Tag */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className={`inline-flex max-w-full items-center gap-2 sm:gap-2.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full backdrop-blur-md shadow-md ${
              isChristmasHero
                ? 'bg-xmas-forest/80 border border-xmas-gold/50'
                : 'bg-white/15 border border-white/20'
            } ${isSinhala ? 'mb-3 sm:mb-4' : 'mb-4 sm:mb-5'}`}
          >
            <div className="w-5 h-5 rounded-full overflow-hidden shrink-0 ring-1 ring-white/60 bg-[#C3986B]">
              <Image
                src="/images/little-flowers-logo-badge.png"
                alt="Little Flowers Preschool Emblem"
                width={20}
                height={20}
                className="w-full h-full object-cover"
              />
            </div>
            {isChristmasHero && <GoldStarSvg size={14} className="shrink-0 hidden sm:inline-block" />}
            <span
              className={`text-[10px] sm:text-xs uppercase tracking-wider sm:tracking-widest text-white truncate ${
                isSinhala ? 'font-sinhala font-bold tracking-normal' : 'font-heading font-extrabold'
              }`}
            >
              {isChristmasHero
                ? xmasHeroCopy.badge
                : isSinhala
                ? 'ලිට්ල් ෆ්ලවර්ස් පෙර පාසල • EST. 2010'
                : 'LITTLE FLOWERS PRESCHOOL • EST. 2010'}
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18 }}
            className={`font-extrabold text-white drop-shadow-lg ${
              isSinhala
                ? 'font-sinhala text-3xl sm:text-4xl md:text-5xl lg:text-[3.1rem] xl:text-[3.5rem] leading-[1.2] tracking-normal max-w-2xl'
                : 'font-heading text-4xl sm:text-5xl lg:text-6xl xl:text-[4rem] tracking-tight leading-[1.12]'
            }`}
          >
            {isChristmasHero ? (
              isSinhala ? (
                <span>
                  {xmasHeroCopy.headlinePart1}{' '}
                  <span className="text-xmas-gold-glow">{xmasHeroCopy.headlineHighlight}</span>
                </span>
              ) : (
                <>
                  {xmasHeroCopy.headlinePart1}{' '}
                  <span className="text-xmas-gold-glow relative inline-block">
                    {xmasHeroCopy.headlineHighlight}
                    <svg
                      className="absolute -bottom-2 left-0 w-full h-3 text-xmas-burgundy"
                      viewBox="0 0 100 20"
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M0 10 Q 50 20, 100 10"
                        stroke="currentColor"
                        strokeWidth="6"
                        fill="none"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </>
              )
            ) : isSinhala ? (
              <span>{t.hero.headline}</span>
            ) : (
              <>
                Little Hearts,{' '}
                <span className="text-yellow-sunshine relative inline-block">
                  Big Dreams.
                  <svg
                    className="absolute -bottom-2 left-0 w-full h-3 text-coral"
                    viewBox="0 0 100 20"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M0 10 Q 50 20, 100 10"
                      stroke="currentColor"
                      strokeWidth="6"
                      fill="none"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </>
            )}
          </motion.h1>

          {/* Supporting Message */}
          <motion.h2
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3 }}
            className={`font-bold drop-shadow-md ${
              isChristmasHero ? 'text-xmas-gold-light' : 'text-coral-light'
            } ${
              isSinhala
                ? 'mt-2.5 sm:mt-3 text-base sm:text-lg lg:text-xl xl:text-2xl font-sinhala leading-snug'
                : 'mt-3.5 sm:mt-4 text-lg sm:text-xl lg:text-2xl font-heading leading-snug'
            }`}
          >
            {isChristmasHero ? xmasHeroCopy.supportingText : t.hero.subheadline}
          </motion.h2>

          {/* Warm Identity Context */}
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.42 }}
            className={`text-white/90 leading-relaxed drop-shadow ${
              isSinhala
                ? 'mt-2 sm:mt-2.5 text-xs sm:text-sm lg:text-base font-sinhala max-w-xl text-white/85'
                : 'mt-3 sm:mt-3.5 text-sm sm:text-base lg:text-lg font-body max-w-xl'
            }`}
          >
            {isChristmasHero ? xmasHeroCopy.warmNote : t.hero.description}
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.54 }}
            className={`flex flex-wrap items-center gap-3 sm:gap-4 w-full sm:w-auto ${
              isSinhala ? 'mt-5 sm:mt-6' : 'mt-6 sm:mt-8'
            }`}
          >
            {isChristmasHero ? (
              <>
                <button
                  type="button"
                  onClick={() => scrollToSection('christmas-wonderland')}
                  className={`w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-xmas-burgundy hover:bg-xmas-burgundy-deep text-white font-bold border border-xmas-gold/55 shadow-xl transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 min-h-[44px] focus:outline-none focus-visible:ring-4 focus-visible:ring-xmas-gold ${
                    isSinhala
                      ? 'px-6 sm:px-7 py-3 sm:py-3.5 text-xs sm:text-sm font-sinhala'
                      : 'px-7 sm:px-8 py-3.5 sm:py-4 text-sm sm:text-base font-heading'
                  }`}
                >
                  <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-xmas-gold-light shrink-0" />
                  <span>{xmasHeroCopy.primaryCta}</span>
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-0.5 shrink-0" />
                </button>

                <Link
                  href="/admissions"
                  className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white/15 backdrop-blur-md text-white font-bold border-2 border-xmas-gold/60 hover:bg-white/25 hover:border-xmas-gold shadow-lg transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 min-h-[44px] focus:outline-none focus-visible:ring-4 focus-visible:ring-xmas-gold ${
                    isSinhala
                      ? 'px-6 sm:px-7 py-3 sm:py-3.5 text-xs sm:text-sm font-sinhala'
                      : 'px-7 py-3.5 sm:py-4 text-sm sm:text-base font-heading'
                  }`}
                >
                  <HeartHandshake className="w-4 h-4 sm:w-5 sm:h-5 text-xmas-gold-light shrink-0" />
                  <span>{xmasHeroCopy.secondaryCta}</span>
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/admissions"
                  className={`w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-coral text-white font-bold shadow-xl shadow-coral/40 hover:bg-coral-dark hover:shadow-2xl transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 ${
                    isSinhala
                      ? 'px-6 sm:px-7 py-3 sm:py-3.5 text-xs sm:text-sm font-sinhala'
                      : 'px-8 py-4 text-base font-heading'
                  }`}
                >
                  <HeartHandshake className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                  <span>{isSinhala ? 'ඇතුළත් කිරීම් විමසන්න' : 'Enquire Now'}</span>
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-1 shrink-0" />
                </Link>

                <button
                  type="button"
                  onClick={() => scrollToSection('admissions-2027')}
                  className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white/15 backdrop-blur-md text-white font-bold border-2 border-white/40 hover:bg-white/25 hover:border-white shadow-lg transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 ${
                    isSinhala
                      ? 'px-6 sm:px-7 py-3 sm:py-3.5 text-xs sm:text-sm font-sinhala'
                      : 'px-7 py-4 text-base font-heading'
                  }`}
                >
                  <span>{isSinhala ? 'අපේ පෙරපාසල හඳුනාගන්න' : 'Discover Our Preschool'}</span>
                </button>
              </>
            )}
          </motion.div>
        </div>
      </div>

      {/* Subtle Compact Countdown Pill (Tablet/Desktop bottom-right, never dominates hero) */}
      {isChristmasHero && (
        <div className="hidden md:block absolute bottom-5 right-6 z-20">
          <ChristmasCountdown variant="compact" />
        </div>
      )}

      {/* 5. Elegant Scroll-Down Indicator (Bottom-Center) */}
      <div className="absolute bottom-4 sm:bottom-5 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center">
        <button
          type="button"
          onClick={() =>
            scrollToSection(isChristmasHero ? 'admissions-2027' : 'admissions-2027')
          }
          className="group flex flex-col items-center gap-1.5 text-white/80 hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-xmas-gold rounded-lg p-1"
          aria-label="Scroll down to explore"
        >
          <span
            className={`text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-white/75 group-hover:text-white transition-colors drop-shadow ${
              isSinhala ? 'font-sinhala tracking-normal' : 'font-heading'
            }`}
          >
            {isSinhala ? 'පහළට යන්න' : 'Scroll to explore'}
          </span>
          <div
            className={`w-5 sm:w-6 h-8 sm:h-9 rounded-full border-2 flex items-start justify-center p-1 transition-colors shadow-sm ${
              isChristmasHero
                ? 'border-xmas-gold/60 group-hover:border-xmas-gold'
                : 'border-white/40 group-hover:border-white'
            }`}
          >
            <motion.div
              animate={prefersReducedMotion ? undefined : { y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
              className={`w-1.5 h-2 rounded-full ${
                isChristmasHero ? 'bg-xmas-gold-glow' : 'bg-yellow-sunshine'
              }`}
            />
          </div>
        </button>
      </div>
    </section>
  );
};
