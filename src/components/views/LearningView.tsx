'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Brain,
  MessageSquareHeart,
  Users,
  HeartHandshake,
  Sparkles,
  Palette,
  Sun,
  Music,
  Apple,
  Smile,
  BookOpen,
  Heart,
  ArrowRight,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { PageHeroBanner } from '@/components/ui/PageHeroBanner';
import {
  BeveledMediaFrame,
  RevealBlock,
  ShowcaseFrame,
  TactileCard,
} from '@/components/ui/MotionPrimitives';
import { developmentAreas, dailyRoutine } from '@/data/learningData';

export function LearningView() {
  const { t, isSinhala } = useLanguage();
  const l = t.learningPage;
  const langKey = isSinhala ? 'si' : 'en';

  const iconMap: Record<string, React.ReactNode> = {
    Brain: <Brain className="w-8 h-8 text-brand-cta" />,
    MessageSquareHeart: <MessageSquareHeart className="w-8 h-8 text-brand-accent-text" />,
    Users: <Users className="w-8 h-8 text-brand" />,
    HeartHandshake: <HeartHandshake className="w-8 h-8 text-brand-cta" />,
    Sparkles: <Sparkles className="w-8 h-8 text-brand" />,
    Palette: <Palette className="w-8 h-8 text-brand-accent-text" />,
    Sun: <Sun className="w-5 h-5 text-brand-accent-text" />,
    Music: <Music className="w-5 h-5 text-brand-cta" />,
    Apple: <Apple className="w-5 h-5 text-brand" />,
    Smile: <Smile className="w-5 h-5 text-brand-accent-text" />,
    BookOpen: <BookOpen className="w-5 h-5 text-brand" />,
    Heart: <Heart className="w-5 h-5 text-brand-cta" />,
  };

  const domainBadgeClass = [
    'bg-pastel-pink',
    'bg-pastel-yellow',
    'bg-pastel-mint',
    'bg-pastel-pink',
    'bg-pastel-sky',
    'bg-pastel-yellow',
  ];

  return (
    <div className="pt-24 lg:pt-32 pb-20 bg-canvas transition-colors duration-300">
      {/* Hero Banner */}
      <PageHeroBanner
        badge={l.badge}
        title={l.heroTitle}
        subtitle={l.heroSubtitle}
      />

      {/* 6 Developmental Domains Deep Dive */}
      <section className="py-20 bg-canvas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge={l.domainsBadge}
            title={l.domainsTitle}
            subtitle={l.domainsDesc}
            badgeColor="coral"
          />

          <div className="space-y-12 mt-12">
            {developmentAreas.map((area, idx) => (
              <ShowcaseFrame
                key={area.id}
                delay={idx * 0.04}
                innerClassName="p-8 sm:p-12"
              >
                <div
                  className={`flex flex-col lg:flex-row items-center gap-8 lg:gap-12 ${
                    idx % 2 === 1 ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  <div className="w-full lg:w-1/2">
                    <div className="flex items-center gap-4 mb-4">
                      <div
                        className={`p-4 rounded-2xl shadow-sm border border-line ${
                          domainBadgeClass[idx % domainBadgeClass.length]
                        }`}
                      >
                        {iconMap[area.iconName]}
                      </div>
                      <div>
                        <span className="text-xs uppercase font-bold tracking-wider text-fg-muted">
                          Domain 0{idx + 1}
                        </span>
                        <h3
                          className={`text-2xl sm:text-3xl font-bold text-fg ${
                            isSinhala ? 'font-sinhala leading-sinhala' : 'font-heading'
                          }`}
                        >
                          {area.title[langKey]}
                        </h3>
                      </div>
                    </div>

                    <p
                      className={`font-semibold text-brand-accent-text text-sm mb-4 ${
                        isSinhala ? 'font-sinhala leading-sinhala' : 'font-heading'
                      }`}
                    >
                      {area.subtitle[langKey]}
                    </p>

                    <p className="font-body text-fg-secondary text-base leading-relaxed mb-6">
                      {area.description[langKey]}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-line">
                      {area.points[langKey].map((pt, pIdx) => (
                        <div key={pIdx} className="flex items-start gap-2 text-xs sm:text-sm font-medium text-fg">
                          <span className="w-2 h-2 rounded-full bg-brand-cta shrink-0 mt-1.5" />
                          <span>{pt}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="w-full lg:w-1/2">
                    <BeveledMediaFrame
                      roundedClassName="rounded-3xl"
                      innerRoundedClassName="rounded-[calc(1.5rem-1.5px)]"
                      innerClassName="aspect-[16/10]"
                    >
                      <Image
                        src={
                          idx === 0
                            ? '/images/opt-children-play-smiles.jpg'
                            : idx === 1
                            ? '/images/opt-happy-learning-group.jpg'
                            : idx === 2
                            ? '/images/opt-preschool-fun-expressions.jpg'
                            : idx === 3
                            ? '/images/opt-preschool-activity-banner.jpg'
                            : idx === 4
                            ? '/images/opt-preschool-entrance-sign.jpg'
                            : '/images/hero-running-children.jpg'
                        }
                        alt={area.title[langKey]}
                        fill
                        sizes="(max-width: 1024px) 100vw, 550px"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </BeveledMediaFrame>
                  </div>
                </div>
              </ShowcaseFrame>
            ))}
          </div>
        </div>
      </section>

      {/* Daily Routine / Rhythm */}
      <section className="py-20 bg-canvas-alt relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionHeader
            badge={l.routineBadge}
            title={l.routineTitle}
            subtitle={l.routineDesc}
            badgeColor="yellow"
          />

          <div className="max-w-4xl mx-auto mt-12 space-y-4">
            {dailyRoutine.map((item, idx) => (
              <TactileCard
                key={idx}
                delay={idx * 0.05}
                className="p-6 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-surface-elevated flex items-center justify-center shrink-0 border border-line">
                    {iconMap[item.iconName]}
                  </div>
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-pastel-yellow text-fg text-xs font-mono font-bold mb-1">
                      {item.time}
                    </span>
                    <h4
                      className={`font-bold text-lg text-fg ${
                        isSinhala ? 'font-sinhala leading-sinhala' : 'font-heading'
                      }`}
                    >
                      {item.title[langKey]}
                    </h4>
                    <p className="font-body text-fg-secondary text-xs sm:text-sm mt-0.5">
                      {item.description[langKey]}
                    </p>
                  </div>
                </div>
              </TactileCard>
            ))}
          </div>
        </div>
      </section>

      {/* Individual Talents & Abilities */}
      <section className="py-20 bg-canvas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealBlock className="max-w-4xl mx-auto text-center">
            <div
              className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pastel-pink text-fg border border-brand-secondary/40 text-xs sm:text-sm font-bold mb-6 ${
                isSinhala ? 'font-sinhala tracking-normal' : 'font-heading uppercase tracking-wider'
              }`}
            >
              <Sparkles className="w-4 h-4 text-brand-cta" />
              <span>{l.talentsBadge}</span>
            </div>

            <h2
              className={`text-2xl sm:text-3xl lg:text-5xl text-fg mb-6 ${
                isSinhala ? 'font-sinhala font-bold leading-sinhala' : 'font-heading font-bold leading-tight tracking-tight'
              }`}
            >
              {l.talentsTitle}
            </h2>

            <div className="space-y-4 text-fg-secondary font-body text-base sm:text-lg leading-relaxed text-left sm:text-center">
              <p>{l.talentsP1}</p>
              <p>{l.talentsP2}</p>
            </div>

            <div className="mt-10">
              <Link
                href="/admissions"
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-brand-cta hover:bg-brand-cta-hover text-white font-heading font-bold text-base shadow-lg transition-all min-h-[44px]"
              >
                <span>{isSinhala ? 'අපේ පෙරපාසලට එක්වන්න' : 'Enrol Your Child with Us'}</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </RevealBlock>
        </div>
      </section>
    </div>
  );
}
