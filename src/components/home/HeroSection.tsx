'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, HeartHandshake, Sparkles } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useTheme } from '@/context/ThemeContext';
import { FlowerIcon, DaisyIcon } from '@/components/ui/FlowerDeco';
import {
  ChristmasTreeIllustration,
  FairyLightsGarland,
  GoldStarSvg,
  PineGarlandCorner,
  SnowflakeSvg,
} from '@/components/christmas/ChristmasIllustrations';
import {
  BlossomBranchCorner,
  PastelButterflySvg,
  SpringBuntingGarland,
  SunriseSunIllustration,
} from '@/components/christmas/NewYearIllustrations';
import { ChristmasCountdown } from '@/components/christmas/ChristmasCountdown';

export const HeroSection: React.FC = () => {
  const { language, isSinhala } = useLanguage();
  const { activeSeason, activeCampaign } = useTheme();
  const videoRef = useRef<HTMLVideoElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [enableDesktopVideo, setEnableDesktopVideo] = useState(false);

  const isChristmas = activeSeason === 'christmas-2026';
  const isNewYear = activeSeason === 'new-year-2027';
  const showSeasonalDecor = activeCampaign.animations.heroDecorations;
  const heroCopy = activeCampaign.heroContent;

  useEffect(() => {
    if (prefersReducedMotion) {
      setEnableDesktopVideo(false);
      return;
    }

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

  const primaryActionTarget = isChristmas
    ? 'christmas-wonderland'
    : isNewYear
    ? 'new-year-wonderland'
    : 'admissions-2027';

  return (
    <section
      className={`relative w-full min-h-[100svh] lg:h-[100svh] lg:min-h-[660px] flex items-center justify-start overflow-hidden ${
        isChristmas ? 'bg-xmas-forest-deep' : isNewYear ? 'bg-[#17362A]' : 'bg-charcoal'
      }`}
    >
      {/* 1. Fast-LCP Poster Image + Desktop Looping School Courtyard Video */}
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

      {/* 2. Season-Adaptive High-Contrast Scrim Overlays */}
      {isChristmas ? (
        <>
          <div className="absolute inset-0 bg-gradient-to-r from-xmas-forest-deep/95 via-xmas-forest/75 to-xmas-forest/30 sm:via-xmas-forest/65 sm:to-xmas-forest/20 pointer-events-none z-10" />
          <div className="absolute inset-0 bg-gradient-to-b from-xmas-forest-deep/75 via-transparent to-xmas-forest-deep/85 pointer-events-none z-10" />
          <div
            className="absolute top-1/3 left-10 w-[28rem] h-[28rem] rounded-full bg-xmas-gold/10 blur-3xl pointer-events-none z-10"
            aria-hidden="true"
          />
        </>
      ) : isNewYear ? (
        <>
          <div className="absolute inset-0 bg-gradient-to-r from-[#132E22]/94 via-[#1C4231]/74 to-[#1C4231]/25 sm:via-[#1C4231]/62 sm:to-[#1C4231]/15 pointer-events-none z-10" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0E241A]/70 via-transparent to-[#132E22]/85 pointer-events-none z-10" />
          <div
            className="absolute top-1/3 left-10 w-[28rem] h-[28rem] rounded-full bg-[#FFE8A3]/12 blur-3xl pointer-events-none z-10"
            aria-hidden="true"
          />
        </>
      ) : (
        <>
          <div className="absolute inset-0 bg-gradient-to-r from-[#12261E]/95 via-[#183328]/75 to-[#183328]/25 sm:via-[#183328]/65 sm:to-[#183328]/15 pointer-events-none z-10" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/75 pointer-events-none z-10" />
        </>
      )}

      {/* 3. Season-Adaptive Periphery Decorations (Never Blocking Text or Video Subject) */}
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden z-15 select-none"
        aria-hidden="true"
      >
        {isChristmas && showSeasonalDecor ? (
          <>
            <div className="absolute top-[60px] sm:top-[68px] inset-x-0 opacity-95">
              <FairyLightsGarland />
            </div>
            <PineGarlandCorner
              side="right"
              className="hidden sm:block absolute top-14 right-0 w-36 md:w-44 h-auto opacity-85"
            />
            <PineGarlandCorner
              side="left"
              className="hidden xl:block absolute top-14 left-0 w-36 h-auto opacity-75"
            />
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
        ) : isNewYear && showSeasonalDecor ? (
          <>
            <div className="absolute top-[60px] sm:top-[68px] inset-x-0 opacity-90">
              <SpringBuntingGarland />
            </div>
            <BlossomBranchCorner
              side="right"
              className="hidden sm:block absolute top-14 right-0 w-36 md:w-44 h-auto opacity-85"
            />
            <BlossomBranchCorner
              side="left"
              className="hidden xl:block absolute top-14 left-0 w-36 h-auto opacity-80"
            />
            <div className="absolute top-[24%] right-[8%] opacity-80 animate-float-slow hidden md:block">
              <PastelButterflySvg size={32} wingColor="#E9A49B" accentColor="#FFD66B" />
            </div>
            <div className="absolute top-[40%] right-[16%] opacity-65 animate-float-medium hidden lg:block">
              <DaisyIcon size={30} color="#F9DCE5" />
            </div>
            <div className="absolute bottom-[24%] right-[5%] opacity-90 hidden xl:block w-40 h-40 drop-shadow-2xl">
              <SunriseSunIllustration />
            </div>
          </>
        ) : (
          <>
            <div className="absolute top-[20%] right-[6%] opacity-35 animate-float-slow hidden sm:block">
              <DaisyIcon size={34} color="#FFD66B" />
            </div>
            <div className="absolute bottom-[22%] right-[10%] opacity-30 animate-float-medium hidden lg:block">
              <FlowerIcon size={30} color="#E9A49B" />
            </div>
            <div className="absolute top-[35%] left-[2%] opacity-20 animate-float-reverse hidden sm:block">
              <FlowerIcon size={26} color="#CBE8D5" />
            </div>
          </>
        )}
      </div>

      {/* 4. Left-Aligned Editorial Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full pt-20 sm:pt-24 pb-20 sm:pb-24">
        <div className="max-w-2xl lg:max-w-3xl flex flex-col items-start text-left">
          {/* Badge: Authentic School Emblem + Active Season Badge */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className={`inline-flex max-w-full items-center gap-2 sm:gap-2.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full backdrop-blur-md shadow-md ${
              isChristmas
                ? 'bg-xmas-forest/80 border border-xmas-gold/50'
                : isNewYear
                ? 'bg-[#245A42]/80 border border-[#D6A84B]/55'
                : 'bg-white/15 border border-white/25'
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
            {isChristmas && (
              <GoldStarSvg size={14} className="shrink-0 hidden sm:inline-block" />
            )}
            {isNewYear && (
              <PastelButterflySvg size={16} className="shrink-0 hidden sm:inline-block" />
            )}
            <span
              className={`text-[10px] sm:text-xs uppercase tracking-wider sm:tracking-widest text-white truncate ${
                isSinhala ? 'font-sinhala font-bold tracking-normal' : 'font-heading font-extrabold'
              }`}
            >
              {heroCopy.badge[language]}
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18 }}
            className={`text-white drop-shadow-lg ${
              isSinhala
                ? 'font-sinhala font-bold text-3xl sm:text-4xl md:text-[2.5rem] lg:text-[2.85rem] xl:text-[3.15rem] leading-[1.48] tracking-normal max-w-2xl'
                : 'font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl xl:text-[3.9rem] tracking-tight leading-[1.12]'
            }`}
          >
            <span>{heroCopy.headlinePart1[language]} </span>
            <span
              className={`relative inline-block ${
                isChristmas
                  ? 'text-xmas-gold-glow'
                  : isNewYear
                  ? 'text-[#FFE69C]'
                  : 'text-yellow-sunshine'
              }`}
            >
              {heroCopy.headlineHighlight[language]}
              {!isSinhala && (
                <svg
                  className={`absolute -bottom-2 left-0 w-full h-3 ${
                    isChristmas
                      ? 'text-xmas-burgundy'
                      : isNewYear
                      ? 'text-[#E9A49B]'
                      : 'text-coral'
                  }`}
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
              )}
            </span>
          </motion.h1>

          {/* Supporting Message */}
          <motion.h2
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3 }}
            className={`font-bold drop-shadow-md ${
              isChristmas
                ? 'text-xmas-gold-light'
                : isNewYear
                ? 'text-[#FFE8A3]'
                : 'text-[#F7B2A4]'
            } ${
              isSinhala
                ? 'mt-3 sm:mt-4 text-base sm:text-lg lg:text-xl font-sinhala leading-[1.55] tracking-normal'
                : 'mt-3.5 sm:mt-4 text-lg sm:text-xl lg:text-2xl font-heading leading-snug'
            }`}
          >
            {heroCopy.supportingText[language]}
          </motion.h2>

          {/* Warm Context Description */}
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.42 }}
            className={`text-white/90 drop-shadow ${
              isSinhala
                ? 'mt-2.5 sm:mt-3 text-xs sm:text-sm lg:text-base font-sinhala leading-[1.75] tracking-normal max-w-xl text-white/85'
                : 'mt-3 sm:mt-3.5 text-sm sm:text-base lg:text-lg font-body leading-relaxed max-w-xl'
            }`}
          >
            {heroCopy.warmNote[language]}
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
            {isChristmas || isNewYear ? (
              <>
                <button
                  type="button"
                  onClick={() => scrollToSection(primaryActionTarget)}
                  className={`w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full text-white font-bold border shadow-xl transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 min-h-[44px] focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-accent ${
                    isChristmas
                      ? 'bg-xmas-burgundy hover:bg-xmas-burgundy-deep border-xmas-gold/55'
                      : 'bg-[#245A42] hover:bg-[#1B4633] border-[#D6A84B]/60'
                  } ${
                    isSinhala
                      ? 'px-6 sm:px-7 py-3 sm:py-3.5 text-xs sm:text-sm font-sinhala'
                      : 'px-7 sm:px-8 py-3.5 sm:py-4 text-sm sm:text-base font-heading'
                  }`}
                >
                  <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-sunshine shrink-0" />
                  <span>{heroCopy.primaryCta[language]}</span>
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-0.5 shrink-0" />
                </button>

                <Link
                  href="/admissions"
                  className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white/15 backdrop-blur-md text-white font-bold border-2 border-white/45 hover:bg-white/25 hover:border-white shadow-lg transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 min-h-[44px] focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-accent ${
                    isSinhala
                      ? 'px-6 sm:px-7 py-3 sm:py-3.5 text-xs sm:text-sm font-sinhala'
                      : 'px-7 py-3.5 sm:py-4 text-sm sm:text-base font-heading'
                  }`}
                >
                  <HeartHandshake className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-sunshine shrink-0" />
                  <span>{heroCopy.secondaryCta[language]}</span>
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/admissions"
                  className={`w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-brand-cta hover:bg-brand-cta-hover text-white font-bold shadow-xl transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 min-h-[44px] focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-accent ${
                    isSinhala
                      ? 'px-6 sm:px-7 py-3 sm:py-3.5 text-xs sm:text-sm font-sinhala'
                      : 'px-8 py-4 text-base font-heading'
                  }`}
                >
                  <HeartHandshake className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                  <span>{heroCopy.primaryCta[language]}</span>
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-1 shrink-0" />
                </Link>

                <button
                  type="button"
                  onClick={() => scrollToSection('admissions-2027')}
                  className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white/15 backdrop-blur-md text-white font-bold border-2 border-white/40 hover:bg-white/25 hover:border-white shadow-lg transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 min-h-[44px] focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-accent ${
                    isSinhala
                      ? 'px-6 sm:px-7 py-3 sm:py-3.5 text-xs sm:text-sm font-sinhala'
                      : 'px-7 py-4 text-base font-heading'
                  }`}
                >
                  <span>{heroCopy.secondaryCta[language]}</span>
                </button>
              </>
            )}
          </motion.div>
        </div>
      </div>

      {/* Compact Christmas Countdown Pill (Desktop December Only) */}
      {isChristmas && (
        <div className="hidden md:block absolute bottom-5 right-6 z-20">
          <ChristmasCountdown variant="compact" />
        </div>
      )}

      {/* 5. Elegant Scroll-Down Indicator */}
      <div className="absolute bottom-4 sm:bottom-5 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center">
        <button
          type="button"
          onClick={() => scrollToSection('admissions-2027')}
          className="group flex flex-col items-center gap-1.5 text-white/80 hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent rounded-lg p-1"
          aria-label="Scroll down to explore"
        >
          <span
            className={`text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-white/75 group-hover:text-white transition-colors drop-shadow ${
              isSinhala ? 'font-sinhala tracking-normal' : 'font-heading'
            }`}
          >
            {isSinhala ? 'පහළට යන්න' : 'Scroll to explore'}
          </span>
          <div className="w-5 sm:w-6 h-8 sm:h-9 rounded-full border-2 border-white/50 group-hover:border-white flex items-start justify-center p-1 transition-colors shadow-sm">
            <motion.div
              animate={prefersReducedMotion ? undefined : { y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
              className="w-1.5 h-2 rounded-full bg-yellow-sunshine"
            />
          </div>
        </button>
      </div>
    </section>
  );
};
