'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Quote, X } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useTheme } from '@/context/ThemeContext';
import { schoolInfo } from '@/data/siteContent';
import { FlowerIcon } from '@/components/ui/FlowerDeco';
import { GoldStarSvg } from '@/components/christmas/ChristmasIllustrations';
import { PastelButterflySvg } from '@/components/christmas/NewYearIllustrations';

const PORTRAIT_SRC = '/images/principal-indrani-wettasinghe-v2.jpg';

/**
 * Interactive, theme-aware showcase card for the Principal & Founder profile.
 * Integrates Framer Motion spring physics, pointer-tracked radial spotlighting,
 * 3D portrait perspective tilt (disabled on touch/reduced-motion), and an
 * optional accessible lightbox without applying any filters or cropping to the photo.
 */
export const PrincipalLeadershipCard: React.FC = () => {
  const { t, isSinhala } = useLanguage();
  const { activeSeason } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const a = t.aboutPage;

  const cardRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const [canHoverTilt, setCanHoverTilt] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  // Pointer-tracked ambient card spotlight (CSS variables / motion template)
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);
  const spotlightBg = useMotionTemplate`radial-gradient(520px circle at ${mouseX}px ${mouseY}px, rgb(var(--brand-accent) / 0.13), transparent 48%)`;

  // Subtle spring-smoothed 3D tilt on portrait hover
  const tiltXRaw = useMotionValue(0);
  const tiltYRaw = useMotionValue(0);
  const smoothRotateX = useSpring(tiltXRaw, { stiffness: 260, damping: 24, mass: 0.6 });
  const smoothRotateY = useSpring(tiltYRaw, { stiffness: 260, damping: 24, mass: 0.6 });
  const sheenX = useTransform(smoothRotateY, [-3, 3], ['15%', '85%']);
  const sheenY = useTransform(smoothRotateX, [3, -3], ['15%', '85%']);
  const bezelGlint = useMotionTemplate`radial-gradient(280px circle at ${sheenX} ${sheenY}, rgba(255, 250, 235, 0.45), transparent 60%)`;

  useEffect(() => {
    if (prefersReducedMotion) {
      setCanHoverTilt(false);
      return;
    }

    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const syncPointer = () => setCanHoverTilt(mq.matches);
    syncPointer();
    mq.addEventListener('change', syncPointer);
    return () => mq.removeEventListener('change', syncPointer);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!isLightboxOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsLightboxOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLightboxOpen]);

  const handleCardMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!canHoverTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  };

  const handleCardMouseLeave = () => {
    mouseX.set(-300);
    mouseY.set(-300);
    tiltXRaw.set(0);
    tiltYRaw.set(0);
  };

  const handlePortraitMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!canHoverTilt || !portraitRef.current) return;
    const rect = portraitRef.current.getBoundingClientRect();
    const normX = (event.clientX - rect.left) / rect.width - 0.5;
    const normY = (event.clientY - rect.top) / rect.height - 0.5;
    tiltXRaw.set(Number((-normY * 4.5).toFixed(2)));
    tiltYRaw.set(Number((normX * 4.5).toFixed(2)));
  };

  const handlePortraitMouseLeave = () => {
    tiltXRaw.set(0);
    tiltYRaw.set(0);
  };

  const portraitAlt = isSinhala
    ? `${schoolInfo.principal.name.si} - ${schoolInfo.principal.role.si}`
    : `${schoolInfo.principal.name.en} - ${schoolInfo.principal.role.en}`;

  const renderSeasonalSeal = () => {
    if (activeSeason === 'christmas-2026') {
      return <GoldStarSvg size={20} />;
    }
    if (activeSeason === 'new-year-2027') {
      return <PastelButterflySvg size={22} />;
    }
    return <FlowerIcon size={20} color="#D6A84B" />;
  };

  const revealInitial = prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 };
  const revealAnimate = { opacity: 1, y: 0 };

  return (
    <>
      <motion.div
        ref={cardRef}
        initial={revealInitial}
        whileInView={revealAnimate}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ type: 'spring', stiffness: 110, damping: 20 }}
        onMouseMove={handleCardMouseMove}
        onMouseLeave={handleCardMouseLeave}
        className="group max-w-5xl mx-auto relative rounded-4xl p-[1px] bg-gradient-to-br from-brand-accent/50 via-line to-brand-accent/25 shadow-[0_24px_64px_-20px_rgba(16,31,27,0.22)] dark:shadow-[0_28px_72px_-18px_rgba(0,0,0,0.58)]"
      >
        <div className="relative rounded-[calc(2rem-1px)] bg-surface/95 backdrop-blur-xl p-6 sm:p-10 lg:p-12 overflow-hidden">
          {/* Ambient Layered Background Lighting */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-brand-accent/[0.09] blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -left-20 w-72 h-72 rounded-full bg-brand/[0.08] blur-3xl"
          />

          {/* Subtle Architectural Micro-Dot Lattice */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.04] dark:opacity-[0.06] [background-image:radial-gradient(rgb(var(--brand-accent))_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_75%_70%_at_72%_50%,#000_25%,transparent_100%)]"
          />

          {/* Interactive Pointer-Tracked Spotlight */}
          {canHoverTilt && (
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-px rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{ background: spotlightBg }}
            />
          )}

          {/* Subtle Seasonal Corner Seal */}
          <div
            aria-hidden="true"
            className="hidden sm:flex items-center justify-center w-10 h-10 rounded-2xl bg-surface-elevated/80 border border-brand-accent/25 shadow-sm backdrop-blur-sm absolute top-6 right-6 z-10 pointer-events-none"
          >
            {renderSeasonalSeal()}
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 items-center gap-8 lg:gap-12">
            {/* LEFT (Desktop/Tablet) / TOP CENTERED (Mobile): Original Portrait Showcase */}
            <motion.div
              ref={portraitRef}
              onMouseMove={handlePortraitMouseMove}
              onMouseLeave={handlePortraitMouseLeave}
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ type: 'spring', stiffness: 140, damping: 20, delay: 0.06 }}
              className="md:col-span-5 flex justify-center [perspective:950px]"
            >
              <motion.div
                style={
                  canHoverTilt
                    ? {
                        rotateX: smoothRotateX,
                        rotateY: smoothRotateY,
                        transformStyle: 'preserve-3d',
                      }
                    : undefined
                }
                whileHover={canHoverTilt ? { scale: 1.015 } : undefined}
                transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                className="relative w-full max-w-[270px] sm:max-w-[300px] md:max-w-[335px] lg:max-w-[355px]"
              >
                {/* Ambient Golden Aura Behind Frame */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-3 rounded-[30px] bg-gradient-to-br from-brand-accent/30 via-brand-secondary/15 to-brand/25 blur-2xl opacity-75 group-hover:opacity-100 transition-opacity duration-500"
                />

                {/* Precision Champagne-Gold Beveled Frame (Zero Chunky White Border) */}
                <button
                  type="button"
                  onClick={() => setIsLightboxOpen(true)}
                  aria-label={portraitAlt}
                  className="block w-full text-left relative rounded-[26px] p-[2px] bg-gradient-to-br from-[#E5C174] via-[#D6A84B]/55 to-[#E5C174]/80 shadow-[0_22px_50px_-14px_rgba(16,31,27,0.28)] dark:shadow-[0_24px_56px_-12px_rgba(0,0,0,0.62)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-4 focus-visible:ring-offset-surface cursor-zoom-in"
                >
                  {canHoverTilt && (
                    <motion.span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-[26px]"
                      style={{ background: bezelGlint }}
                    />
                  )}

                  <span className="block relative w-full aspect-square overflow-hidden rounded-[24px] bg-[#FFF9F1] ring-1 ring-inset ring-black/5">
                    <Image
                      src={PORTRAIT_SRC}
                      alt={portraitAlt}
                      width={1024}
                      height={1024}
                      sizes="(max-width: 767px) 300px, (max-width: 1023px) 300px, 355px"
                      priority
                      unoptimized
                      className="w-full h-full object-contain object-center select-none"
                    />
                  </span>
                </button>
              </motion.div>
            </motion.div>

            {/* RIGHT (Desktop/Tablet) / BOTTOM (Mobile): Bilingual Editorial Content */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ type: 'spring', stiffness: 120, damping: 20, delay: 0.12 }}
              className="md:col-span-7 text-center md:text-left"
            >
              <div
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-elevated/90 backdrop-blur-sm border border-brand-accent/35 shadow-sm text-brand-accent-text text-xs font-bold mb-4 ${
                  isSinhala
                    ? 'font-sinhala tracking-normal'
                    : 'font-heading uppercase tracking-wider'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 rounded-full bg-brand-accent shadow-[0_0_8px_rgb(var(--brand-accent))]"
                />
                <span>{a.leadershipBadge}</span>
              </div>

              <h3
                className={`text-2xl sm:text-3xl lg:text-[2.15rem] font-bold text-fg mb-4 ${
                  isSinhala
                    ? 'font-sinhala leading-sinhala tracking-normal'
                    : 'font-heading leading-tight tracking-tight'
                }`}
              >
                {isSinhala ? schoolInfo.principal.name.si : schoolInfo.principal.name.en}
              </h3>

              {/* Structured Credential Strip */}
              <div className="bg-surface-elevated/65 md:bg-transparent border border-line/70 md:border-0 md:border-l-2 md:border-brand-accent/70 rounded-2xl md:rounded-none px-4 py-3 md:py-0.5 md:pl-4 md:pr-0 mb-6">
                <p
                  className={`text-xs sm:text-sm font-semibold text-brand-accent-text ${
                    isSinhala ? 'font-sinhala leading-sinhala' : ''
                  }`}
                >
                  {isSinhala ? schoolInfo.principal.role.si : schoolInfo.principal.role.en}
                </p>
                <p
                  className={`text-xs sm:text-[0.8125rem] font-medium text-fg-muted mt-1 ${
                    isSinhala ? 'font-sinhala leading-sinhala' : ''
                  }`}
                >
                  {isSinhala
                    ? schoolInfo.principal.qualifications.si
                    : schoolInfo.principal.qualifications.en}
                </p>
              </div>

              <div
                aria-hidden="true"
                className="w-20 h-[2px] rounded-full bg-gradient-to-r from-brand-accent via-brand-accent/45 to-transparent mx-auto md:mx-0 mb-5"
              />

              {/* Biography Paragraph with Subtle Translucent Quote Flourish */}
              <div className="relative pt-0.5">
                <Quote
                  aria-hidden="true"
                  className="hidden sm:block absolute -bottom-3 right-0 w-14 h-14 rotate-180 text-brand-accent/[0.08] pointer-events-none"
                />
                <p
                  className={`relative z-10 text-fg-secondary font-body text-base sm:text-[1.0625rem] max-w-xl mx-auto md:mx-0 ${
                    isSinhala ? 'font-sinhala leading-sinhala' : 'leading-relaxed'
                  }`}
                >
                  {a.leadershipDesc}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Optional Accessible Full-Portrait Lightbox (Zero Filters / Zero Crop) */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            onClick={() => setIsLightboxOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label={portraitAlt}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 sm:p-6"
          >
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-lg rounded-[26px] p-[2px] bg-gradient-to-br from-[#E5C174] via-[#D6A84B]/60 to-[#E5C174]/80 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setIsLightboxOpen(false)}
                aria-label={isSinhala ? 'වසන්න' : 'Close'}
                className="absolute -top-3 -right-3 z-20 w-9 h-9 rounded-full bg-surface text-fg border border-line shadow-lg flex items-center justify-center hover:scale-105 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="relative w-full aspect-square overflow-hidden rounded-[24px] bg-[#FFF9F1]">
                <Image
                  src={PORTRAIT_SRC}
                  alt={portraitAlt}
                  width={1024}
                  height={1024}
                  sizes="(max-width: 640px) 92vw, 512px"
                  unoptimized
                  className="w-full h-full object-contain object-center select-none"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
