'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Phone,
  MessageCircle,
  Calendar,
  Clock,
  MapPin,
  Sparkles,
  ArrowRight,
  ZoomIn,
  CheckCircle2,
  Gift,
  Building,
  Navigation,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useTheme } from '@/context/ThemeContext';
import { admissions2027Campaign } from '@/data/siteContent';
import { FlowerIcon, DaisyIcon } from '@/components/ui/FlowerDeco';
import { PosterModal } from '@/components/ui/PosterModal';
import { GoldStarSvg } from '@/components/christmas/ChristmasIllustrations';
import { PastelButterflySvg } from '@/components/christmas/NewYearIllustrations';

export const AdmissionsCampaignSection: React.FC = () => {
  const { t, isSinhala, language } = useLanguage();
  const { activeSeason, activeCampaign } = useTheme();
  const c = t.admissionsCampaign;
  const prefersReducedMotion = useReducedMotion();
  const [isPosterModalOpen, setIsPosterModalOpen] = useState(false);

  const isChristmas = activeSeason === 'christmas-2026' && activeCampaign.visibility.admissionsHarmony;
  const isNewYear = activeSeason === 'new-year-2027' && activeCampaign.visibility.admissionsHarmony;

  const whatsappHref = admissions2027Campaign.getWhatsappUrl(language);

  return (
    <>
      <section
        id="admissions-2027"
        className="py-16 sm:py-24 bg-gradient-to-b from-canvas via-canvas-alt/50 to-canvas relative overflow-hidden border-b border-line transition-colors duration-300"
        aria-labelledby="admissions-2027-heading"
      >
        {/* Subtle Ambient Blobs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-pastel-pink/40 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-pastel-yellow/35 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl h-full pointer-events-none opacity-45">
          <DaisyIcon size={40} color="#FFD66B" className="absolute top-12 left-8 rotate-12 hidden md:block" />
          <FlowerIcon size={32} color="#E9A49B" className="absolute top-20 right-12 -rotate-12 hidden md:block" />
          <FlowerIcon size={28} color="#8EC6A0" className="absolute bottom-16 left-16 rotate-45 hidden md:block" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* 1. Header & Announcement Badge */}
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface-elevated border border-brand-accent/45 shadow-sm text-xs sm:text-sm font-extrabold text-brand-accent-text mb-4 ${
                isSinhala ? 'font-sinhala tracking-normal' : 'font-heading uppercase tracking-wider'
              }`}
            >
              {isChristmas ? (
                <GoldStarSvg size={15} />
              ) : isNewYear ? (
                <PastelButterflySvg size={16} />
              ) : (
                <FlowerIcon size={16} color="currentColor" />
              )}
              <span>{c.badge}</span>
            </motion.div>

            <motion.h2
              id="admissions-2027-heading"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className={`text-2xl sm:text-3xl lg:text-[2.65rem] text-fg ${
                isSinhala
                  ? 'font-sinhala font-bold leading-sinhala'
                  : 'font-heading font-extrabold sm:text-4xl lg:text-5xl leading-tight tracking-tight'
              }`}
            >
              {c.headline}
            </motion.h2>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-4 text-base sm:text-lg text-fg-secondary font-body leading-relaxed max-w-2xl mx-auto"
            >
              {c.subhead}
            </motion.p>
          </div>

          {/* 2. Special Admission Fee Promotion Banner */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="mb-12 rounded-3xl p-6 sm:p-8 border-2 border-brand-accent/50 bg-surface shadow-md relative overflow-hidden transition-colors"
          >
            <div className="absolute -right-6 -bottom-6 w-40 h-40 bg-brand-accent/15 rounded-full blur-xl pointer-events-none" />

            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-brand-cta text-white flex items-center justify-center shrink-0 shadow-md">
                  <Gift className="w-6 h-6 sm:w-7 sm:h-7" />
                </div>
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-pastel-pink text-fg text-xs font-heading font-bold mb-1.5 uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5 text-brand-cta" />
                    <span>{c.specialOfferBadge}</span>
                  </div>
                  <h3
                    className={`text-xl sm:text-2xl text-fg ${
                      isSinhala
                        ? 'font-sinhala font-bold leading-sinhala'
                        : 'font-heading font-extrabold leading-snug'
                    }`}
                  >
                    {c.specialOfferHighlight}
                  </h3>
                  <p className="mt-1 text-sm sm:text-base text-fg-secondary font-body leading-relaxed">
                    {c.specialOfferCondition}
                  </p>
                </div>
              </div>

              <div className="shrink-0 flex items-center gap-3 w-full md:w-auto">
                <a
                  href={`tel:${admissions2027Campaign.phone}`}
                  className="flex-1 md:flex-initial inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-brand-cta hover:bg-brand-cta-hover text-white font-heading font-bold text-sm shadow-md transition-all transform hover:scale-105 active:scale-95 min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                >
                  <Phone className="w-4 h-4" />
                  <span>{c.callNow}</span>
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 md:flex-initial inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-heading font-bold text-sm shadow-md transition-all transform hover:scale-105 active:scale-95 min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{c.whatsappEnquiry}</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* 3. Authentic Poster Preview + Verified Admission Details */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: Original Unaltered Poster Display */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5 flex flex-col items-center"
            >
              <div className="w-full bg-surface rounded-3xl p-3 sm:p-4 shadow-xl border border-line relative group">
                <div className="absolute top-6 left-6 z-10">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-charcoal/85 backdrop-blur-md text-white text-xs font-heading font-bold shadow-md">
                    <CheckCircle2 className="w-3.5 h-3.5 text-yellow-sunshine" />
                    <span>{c.posterBadge}</span>
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setIsPosterModalOpen(true)}
                  aria-label={c.clickToEnlarge}
                  className="w-full relative aspect-[4160/2496] rounded-2xl overflow-hidden focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-accent block text-left bg-canvas-alt"
                >
                  <Image
                    src={admissions2027Campaign.posterImage}
                    alt={c.posterAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 45vw, 600px"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />

                  <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                    <div className="px-4 py-2.5 rounded-full bg-surface text-fg border border-line font-heading font-bold text-xs sm:text-sm flex items-center gap-2 shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform">
                      <ZoomIn className="w-4 h-4 text-brand-cta" />
                      <span>{c.clickToEnlarge}</span>
                    </div>
                  </div>
                </button>

                <div className="mt-3 px-2 flex items-center justify-between text-xs text-fg-muted font-body">
                  <span>{c.authenticityNote}</span>
                  <button
                    type="button"
                    onClick={() => setIsPosterModalOpen(true)}
                    className="text-brand-accent-text font-bold hover:underline inline-flex items-center gap-1 ml-2 shrink-0"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                    <span>{isSinhala ? 'විශාල කරන්න' : 'Enlarge'}</span>
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Right: Verified Information Cards */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 flex flex-col justify-between"
            >
              <div>
                <h3
                  className={`text-2xl sm:text-3xl text-fg mb-2 ${
                    isSinhala ? 'font-sinhala font-bold leading-sinhala' : 'font-heading font-extrabold'
                  }`}
                >
                  {c.verifiedDetailsTitle}
                </h3>
                <p className="text-sm sm:text-base text-fg-secondary font-body mb-6">
                  {c.verifiedDetailsSubhead}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Card 1 */}
                  <div className="bg-surface rounded-2xl p-4 sm:p-5 border border-line shadow-sm flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-pastel-pink text-fg flex items-center justify-center shrink-0">
                      <Building className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold font-heading text-brand-accent-text uppercase tracking-wider block">
                        {c.cards.preschool.label}
                      </span>
                      <p className="text-sm sm:text-base font-heading font-bold text-fg mt-0.5">
                        {c.cards.preschool.value}
                      </p>
                      <span className="text-xs text-fg-muted font-body">
                        {c.cards.preschool.sub}
                      </span>
                    </div>
                  </div>

                  {/* Card 2 */}
                  <div className="bg-surface rounded-2xl p-4 sm:p-5 border border-line shadow-sm flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-pastel-yellow text-fg flex items-center justify-center shrink-0">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold font-heading text-brand-accent-text uppercase tracking-wider block">
                        {c.cards.year.label}
                      </span>
                      <p className="text-sm sm:text-base font-heading font-bold text-fg mt-0.5">
                        {c.cards.year.value}
                      </p>
                      <span className="text-xs text-fg-muted font-body">
                        {c.cards.year.sub}
                      </span>
                    </div>
                  </div>

                  {/* Card 3 */}
                  <div className="bg-surface rounded-2xl p-4 sm:p-5 border border-line shadow-sm flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-pastel-mint text-fg flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold font-heading text-brand uppercase tracking-wider block">
                        {c.cards.collection.label}
                      </span>
                      <p className="text-sm sm:text-base font-heading font-bold text-fg mt-0.5">
                        {c.cards.collection.value}
                      </p>
                      <span className="text-xs font-bold text-brand-accent-text font-body">
                        {c.cards.collection.time}
                      </span>
                    </div>
                  </div>

                  {/* Card 4 */}
                  <div className="bg-surface rounded-2xl p-4 sm:p-5 border border-line shadow-sm flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-pastel-pink text-fg flex items-center justify-center shrink-0">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold font-heading text-brand-accent-text uppercase tracking-wider block">
                        {c.cards.deadline.label}
                      </span>
                      <p className="text-sm sm:text-base font-heading font-bold text-fg mt-0.5">
                        {c.cards.deadline.value}
                      </p>
                      <span className="text-xs text-fg-muted font-body">
                        {c.cards.deadline.sub}
                      </span>
                    </div>
                  </div>

                  {/* Card 5 */}
                  <div className="bg-surface rounded-2xl p-4 sm:p-5 border border-line shadow-sm flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-pastel-sky text-fg flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold font-heading text-brand uppercase tracking-wider block">
                        {c.cards.address.label}
                      </span>
                      <p className="text-sm font-heading font-bold text-fg mt-0.5">
                        {c.cards.address.value}
                      </p>
                    </div>
                  </div>

                  {/* Card 6 */}
                  <div className="bg-surface rounded-2xl p-4 sm:p-5 border border-line shadow-sm flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-pastel-mint text-fg flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold font-heading text-brand uppercase tracking-wider block">
                        {c.cards.phone.label}
                      </span>
                      <p className="text-sm sm:text-base font-heading font-bold text-fg mt-0.5">
                        {c.cards.phone.value}
                      </p>
                      <span className="text-xs text-fg-muted font-body">
                        {c.cards.phone.sub}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons Bar */}
              <div className="mt-8 pt-6 border-t border-line flex flex-wrap items-center gap-3">
                <Link
                  href="/admissions"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-brand-cta hover:bg-brand-cta-hover text-white font-heading font-bold text-sm shadow-md transition-all transform hover:scale-105 active:scale-95 min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                >
                  <span>{c.exploreCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href={`tel:${admissions2027Campaign.phone}`}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-surface hover:bg-canvas-alt text-fg border border-line font-heading font-bold text-sm shadow-sm transition-all min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                >
                  <Phone className="w-4 h-4 text-brand-cta" />
                  <span>{admissions2027Campaign.phoneDisplay}</span>
                </a>

                <a
                  href={admissions2027Campaign.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-surface hover:bg-canvas-alt text-fg border border-line font-heading font-bold text-sm shadow-sm transition-all min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                >
                  <Navigation className="w-4 h-4 text-brand" />
                  <span>{c.getDirections}</span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <PosterModal
        isOpen={isPosterModalOpen}
        onClose={() => setIsPosterModalOpen(false)}
      />
    </>
  );
};
