'use client';

import React from 'react';
import Link from 'next/link';
import {
  Brain,
  MessageSquareHeart,
  Users,
  HeartHandshake,
  Sparkles,
  Palette,
  ArrowRight,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { TactileCard } from '@/components/ui/MotionPrimitives';
import { developmentAreas } from '@/data/learningData';

export const LearningDevelopmentSection: React.FC = () => {
  const { t, isSinhala } = useLanguage();
  const langKey = isSinhala ? 'si' : 'en';

  const iconMap: Record<string, React.ReactNode> = {
    Brain: <Brain className="w-7 h-7 text-fg" />,
    MessageSquareHeart: <MessageSquareHeart className="w-7 h-7 text-fg" />,
    Users: <Users className="w-7 h-7 text-fg" />,
    HeartHandshake: <HeartHandshake className="w-7 h-7 text-fg" />,
    Sparkles: <Sparkles className="w-7 h-7 text-fg" />,
    Palette: <Palette className="w-7 h-7 text-fg" />,
  };

  const badgePaletteById: Record<string, string> = {
    intellectual: 'bg-pastel-pink border border-brand-secondary/35',
    language: 'bg-pastel-yellow border border-brand-accent/35',
    social: 'bg-pastel-mint border border-brand/25',
    emotional: 'bg-pastel-pink border border-brand-secondary/35',
    physical: 'bg-pastel-sky border border-brand/25',
    creative: 'bg-pastel-yellow border border-brand-accent/35',
  };

  return (
    <section className="py-20 lg:py-28 bg-canvas-alt relative overflow-hidden transition-colors duration-300">
      <div className="absolute top-1/3 left-0 w-80 h-80 rounded-full bg-pastel-yellow/35 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 rounded-full bg-pastel-pink/35 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge={t.learningSection.badge}
          title={t.learningSection.headline}
          subtitle={t.learningSection.subhead}
          badgeColor="coral"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-12">
          {developmentAreas.map((area, idx) => (
            <TactileCard
              key={area.id}
              delay={idx * 0.06}
              className="p-6 sm:p-8 flex flex-col justify-between group"
            >
              <div>
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110 shadow-sm ${
                    badgePaletteById[area.id] || 'bg-pastel-mint'
                  }`}
                >
                  {iconMap[area.iconName] || <Sparkles className="w-7 h-7 text-fg" />}
                </div>

                <h3
                  className={`font-bold text-xl text-fg mb-2 group-hover:text-brand-cta transition-colors ${
                    isSinhala ? 'font-sinhala leading-sinhala' : 'font-heading'
                  }`}
                >
                  {area.title[langKey]}
                </h3>

                <p
                  className={`text-xs font-bold text-fg-muted mb-4 ${
                    isSinhala ? 'font-sinhala tracking-normal' : 'uppercase tracking-wider'
                  }`}
                >
                  {area.subtitle[langKey]}
                </p>

                <p className="font-body text-fg-secondary text-sm leading-relaxed mb-6">
                  {area.description[langKey]}
                </p>
              </div>

              <div className="pt-4 border-t border-line">
                <ul className="space-y-1.5">
                  {area.points[langKey].slice(0, 2).map((point, i) => (
                    <li key={i} className="flex items-center gap-2 text-xs text-fg font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-cta shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </TactileCard>
          ))}
        </div>

        <div className="mt-14 text-center">
          <Link
            href="/learning"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-surface text-fg font-heading font-bold text-base border-2 border-line hover:border-brand-cta hover:text-brand-cta shadow-sm hover:shadow-md transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 min-h-[44px]"
          >
            <span>{t.learningSection.viewAll}</span>
            <ArrowRight className="w-5 h-5 text-brand-cta" />
          </Link>
        </div>
      </div>
    </section>
  );
};
