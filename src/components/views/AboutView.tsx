'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Heart,
  Shield,
  Sparkles,
  Users,
  Compass,
  Smile,
  Calendar,
  ArrowRight,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { schoolInfo } from '@/data/siteContent';
import { FlowerIcon } from '@/components/ui/FlowerDeco';

export function AboutView() {
  const { t, isSinhala } = useLanguage();
  const a = t.aboutPage;

  const valueIcons = [
    <Heart key="heart" className="w-6 h-6 text-brand-cta" />,
    <Shield key="shield" className="w-6 h-6 text-brand" />,
    <Sparkles key="sparkles" className="w-6 h-6 text-brand-accent-text" />,
    <Compass key="compass" className="w-6 h-6 text-brand" />,
    <Smile key="smile" className="w-6 h-6 text-brand-cta" />,
    <Users key="users" className="w-6 h-6 text-brand-accent-text" />,
  ];

  return (
    <div className="pt-24 lg:pt-32 pb-20 bg-canvas transition-colors duration-300">
      {/* Hero Banner */}
      <section className="bg-canvas-alt py-16 sm:py-24 relative overflow-hidden border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface border border-line shadow-sm text-xs sm:text-sm font-heading font-bold text-brand-accent-text uppercase tracking-wider mb-6">
            <FlowerIcon size={16} color="currentColor" />
            <span>{a.badge}</span>
          </div>

          <h1
            className={`text-3xl sm:text-4xl lg:text-5xl text-fg max-w-4xl mx-auto ${
              isSinhala
                ? 'font-sinhala font-bold leading-sinhala'
                : 'font-heading font-extrabold sm:text-5xl lg:text-6xl leading-tight tracking-tight'
            }`}
          >
            {a.heroTitle}
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-fg-secondary font-body max-w-2xl mx-auto leading-relaxed">
            {a.heroSubtitle}
          </p>
        </div>
      </section>

      {/* Story & Heritage Section */}
      <section className="py-20 bg-canvas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <SectionHeader
                badge={a.storyBadge}
                title={a.storyTitle}
                align="left"
                badgeColor="yellow"
                className="mb-6"
              />

              <div className="space-y-5 text-fg-secondary font-body text-base sm:text-lg leading-relaxed">
                <p>{a.storyP1}</p>
                <p>{a.storyP2}</p>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-surface border border-line shadow-sm">
                  <div className="flex items-center gap-2 text-brand-cta font-heading font-bold text-2xl sm:text-3xl mb-1">
                    <Calendar className="w-6 h-6" />
                    <span>2010</span>
                  </div>
                  <span className="text-xs uppercase font-bold tracking-wider text-fg-muted">
                    {isSinhala ? 'ආරම්භක වසර' : 'Established Year'}
                  </span>
                  <p className="text-xs text-fg-secondary mt-1">
                    {isSinhala ? 'මාකොළ දකුණේ පිහිටි' : 'Founded in Makola South'}
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-surface border border-line shadow-sm">
                  <div className="flex items-center gap-2 text-brand-accent-text font-heading font-bold text-2xl sm:text-3xl mb-1">
                    <Sparkles className="w-6 h-6" />
                    <span>14+ {isSinhala ? 'වසරක්' : 'Years'}</span>
                  </div>
                  <span className="text-xs uppercase font-bold tracking-wider text-fg-muted">
                    {isSinhala ? 'අඛණ්ඩ කැපවීම' : 'Continuous Dedication'}
                  </span>
                  <p className="text-xs text-fg-secondary mt-1">
                    {isSinhala ? 'දෙමාපිය විශ්වාසය' : 'Parental Trust & Heritage'}
                  </p>
                </div>
              </div>
            </div>

            {/* Authentic School Photograph */}
            <div className="lg:col-span-5">
              <div className="relative rounded-4xl overflow-hidden shadow-2xl border-8 border-surface bg-surface aspect-[4/3] group">
                <div className="absolute top-4 left-4 z-10 w-14 h-14 rounded-full overflow-hidden shadow-xl ring-2 ring-white/90 bg-[#C3986B]">
                  <Image
                    src="/images/little-flowers-logo-badge.png"
                    alt="Official Little Flowers Preschool Emblem"
                    width={56}
                    height={56}
                    className="w-full h-full object-cover"
                  />
                </div>
                <Image
                  src="/images/opt-children-play-smiles.jpg"
                  alt="Little Flowers Preschool children in Makola"
                  fill
                  sizes="(max-width: 1024px) 100vw, 500px"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="text-sm font-heading font-bold">
                    {isSinhala ? 'මාකොළ ලිට්ල් ෆ්ලවර්ස් පෙර පාසල් නිල ඇඳුම' : 'Official Little Flowers Preschool Uniform'}
                  </p>
                  <p className="text-xs text-white/85">
                    {isSinhala ? 'ආදරය, විනය සහ සතුට කැටිවූ දරුවන්' : 'Nurtured with love, joy and gentle guidance'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership & Educator Note */}
      <section className="py-20 bg-canvas-alt relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-5xl mx-auto bg-surface rounded-4xl p-6 sm:p-10 lg:p-12 border border-line shadow-xl relative">
            <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-8 lg:gap-12">
              <div className="md:col-span-5 flex justify-center">
                <div className="w-full max-w-[270px] sm:max-w-[300px] md:max-w-[340px] lg:max-w-[360px] rounded-3xl bg-[#FFF9F1] p-2.5 sm:p-3 border border-[#D6A84B]/55 ring-1 ring-[#D6A84B]/20 shadow-[0_18px_40px_-14px_rgba(48,47,52,0.16)]">
                  <div className="relative w-full aspect-square overflow-hidden rounded-2xl bg-[#FFF9F1]">
                    <Image
                      src="/images/principal-indrani-wettasinghe-v2.jpg"
                      alt={
                        isSinhala
                          ? `${schoolInfo.principal.name.si} - ${schoolInfo.principal.role.si}`
                          : `${schoolInfo.principal.name.en} - ${schoolInfo.principal.role.en}`
                      }
                      width={1024}
                      height={1024}
                      sizes="(max-width: 767px) 300px, (max-width: 1023px) 300px, 360px"
                      priority
                      unoptimized
                      className="w-full h-full object-contain object-center select-none"
                    />
                  </div>
                </div>
              </div>

              <div className="md:col-span-7 text-center md:text-left">
                <div
                  className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-elevated border border-line text-brand-accent-text text-xs font-bold mb-3 ${
                    isSinhala
                      ? 'font-sinhala tracking-normal'
                      : 'font-heading uppercase tracking-wider'
                  }`}
                >
                  <span>{a.leadershipBadge}</span>
                </div>

                <h3
                  className={`text-2xl sm:text-3xl font-bold text-fg mb-2 ${
                    isSinhala
                      ? 'font-sinhala leading-sinhala tracking-normal'
                      : 'font-heading leading-tight'
                  }`}
                >
                  {isSinhala ? schoolInfo.principal.name.si : schoolInfo.principal.name.en}
                </h3>

                <p
                  className={`text-xs sm:text-sm font-semibold text-brand-accent-text mb-4 ${
                    isSinhala ? 'font-sinhala leading-sinhala' : ''
                  }`}
                >
                  {isSinhala ? schoolInfo.principal.role.si : schoolInfo.principal.role.en} •{' '}
                  {isSinhala
                    ? schoolInfo.principal.qualifications.si
                    : schoolInfo.principal.qualifications.en}
                </p>

                <div
                  aria-hidden="true"
                  className="w-16 h-0.5 rounded-full bg-gradient-to-r from-[#D6A84B]/80 via-[#D6A84B]/35 to-transparent mx-auto md:mx-0 mb-5"
                />

                <p
                  className={`text-fg-secondary font-body text-base leading-relaxed ${
                    isSinhala ? 'font-sinhala leading-sinhala' : ''
                  }`}
                >
                  {a.leadershipDesc}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Educational Philosophy */}
      <section className="py-20 bg-canvas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge={a.philosophyBadge}
            title={a.philosophyTitle}
            subtitle={a.philosophyP1}
            badgeColor="pink"
          />

          <div className="mt-8 max-w-3xl mx-auto text-center text-fg-secondary font-body text-base sm:text-lg leading-relaxed">
            <p>{a.philosophyP2}</p>
          </div>
        </div>
      </section>

      {/* Core Values Grid */}
      <section className="py-20 bg-canvas-alt">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge={a.valuesBadge}
            title={a.valuesTitle}
            badgeColor="mint"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-12">
            {a.values.map((v, idx) => (
              <div
                key={idx}
                className="bg-surface rounded-3xl p-6 sm:p-8 border border-line shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="p-3 rounded-2xl bg-surface-elevated border border-line w-fit mb-4">
                  {valueIcons[idx]}
                </div>
                <h4 className="font-heading font-bold text-lg sm:text-xl text-fg mb-2">
                  {v.title}
                </h4>
                <p className="font-body text-fg-secondary text-sm leading-relaxed">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Environment Showcase */}
      <section className="py-20 bg-canvas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <SectionHeader
                badge={a.environmentBadge}
                title={a.environmentTitle}
                align="left"
                badgeColor="sky"
                className="mb-6"
              />

              <div className="space-y-4 text-fg-secondary font-body text-base sm:text-lg leading-relaxed">
                <p>{a.environmentP1}</p>
                <p>{a.environmentP2}</p>
              </div>

              <div className="mt-8">
                <Link
                  href="/gallery"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-cta hover:bg-brand-cta-hover text-white font-heading font-bold text-sm shadow-md transition-all min-h-[44px]"
                >
                  <span>{isSinhala ? 'ඡායාරූප ගැලරිය නරඹන්න' : 'Explore Campus Gallery'}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-4xl overflow-hidden shadow-2xl border-8 border-surface bg-surface aspect-[4/3] group">
                <Image
                  src="/images/opt-preschool-entrance-sign.jpg"
                  alt="Little Flowers Preschool garden playground and entrance in Makola"
                  fill
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
