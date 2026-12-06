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
import { PageHeroBanner } from '@/components/ui/PageHeroBanner';
import {
  BeveledMediaFrame,
  RevealBlock,
  TactileCard,
} from '@/components/ui/MotionPrimitives';
import { PrincipalLeadershipCard } from '@/components/views/PrincipalLeadershipCard';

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
      <PageHeroBanner
        badge={a.badge}
        title={a.heroTitle}
        subtitle={a.heroSubtitle}
      />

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
                <TactileCard className="p-5 rounded-2xl">
                  <div className="flex items-center gap-2 text-brand-cta font-heading font-bold text-2xl sm:text-3xl mb-1">
                    <Calendar className="w-6 h-6" />
                    <span>2010</span>
                  </div>
                  <span
                    className={`text-xs font-bold text-fg-muted block ${
                      isSinhala ? 'font-sinhala tracking-normal' : 'uppercase tracking-wider'
                    }`}
                  >
                    {isSinhala ? 'ආරම්භක වසර' : 'Established Year'}
                  </span>
                  <p className="text-xs text-fg-secondary mt-1">
                    {isSinhala ? 'මාකොළ දකුණේ පිහිටි' : 'Founded in Makola South'}
                  </p>
                </TactileCard>

                <TactileCard delay={0.07} className="p-5 rounded-2xl">
                  <div className="flex items-center gap-2 text-brand-accent-text font-heading font-bold text-2xl sm:text-3xl mb-1">
                    <Sparkles className="w-6 h-6" />
                    <span>14+ {isSinhala ? 'වසරක්' : 'Years'}</span>
                  </div>
                  <span
                    className={`text-xs font-bold text-fg-muted block ${
                      isSinhala ? 'font-sinhala tracking-normal' : 'uppercase tracking-wider'
                    }`}
                  >
                    {isSinhala ? 'අඛණ්ඩ කැපවීම' : 'Continuous Dedication'}
                  </span>
                  <p className="text-xs text-fg-secondary mt-1">
                    {isSinhala ? 'දෙමාපිය විශ්වාසය' : 'Parental Trust & Heritage'}
                  </p>
                </TactileCard>
              </div>
            </div>

            {/* Authentic School Photograph */}
            <RevealBlock className="lg:col-span-5">
              <BeveledMediaFrame
                showAura
                roundedClassName="rounded-4xl"
                innerRoundedClassName="rounded-[calc(2rem-1.5px)]"
                innerClassName="aspect-[4/3]"
              >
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
              </BeveledMediaFrame>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Leadership & Educator Note */}
      <section className="py-20 bg-canvas-alt relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <PrincipalLeadershipCard />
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
              <TactileCard key={idx} delay={idx * 0.06} className="p-6 sm:p-8">
                <div className="p-3 rounded-2xl bg-surface-elevated border border-line w-fit mb-4">
                  {valueIcons[idx]}
                </div>
                <h4
                  className={`font-bold text-lg sm:text-xl text-fg mb-2 ${
                    isSinhala ? 'font-sinhala leading-sinhala' : 'font-heading'
                  }`}
                >
                  {v.title}
                </h4>
                <p className="font-body text-fg-secondary text-sm leading-relaxed">
                  {v.desc}
                </p>
              </TactileCard>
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

            <RevealBlock className="lg:col-span-6">
              <BeveledMediaFrame
                showAura
                roundedClassName="rounded-4xl"
                innerRoundedClassName="rounded-[calc(2rem-1.5px)]"
                innerClassName="aspect-[4/3]"
              >
                <Image
                  src="/images/opt-preschool-entrance-sign.jpg"
                  alt="Little Flowers Preschool garden playground and entrance in Makola"
                  fill
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </BeveledMediaFrame>
            </RevealBlock>
          </div>
        </div>
      </section>
    </div>
  );
}
