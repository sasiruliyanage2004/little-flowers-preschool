'use client';

import React from 'react';
import { Calendar, Heart, Sparkles, MapPin } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { schoolInfo } from '@/data/siteContent';
import { FlowerIcon } from '@/components/ui/FlowerDeco';
import { ShowcaseFrame, TactileCard } from '@/components/ui/MotionPrimitives';

export const EstablishedSection: React.FC = () => {
  const { t, isSinhala } = useLanguage();

  return (
    <section id="established" className="py-20 lg:py-28 bg-canvas relative overflow-hidden transition-colors duration-300">
      <div className="absolute top-0 right-0 w-80 h-80 bg-pastel-yellow/35 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-pastel-mint/35 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge={t.established.badge}
          title={t.established.headline}
          subtitle={t.established.description}
          badgeColor="yellow"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {t.established.milestones.map((milestone, idx) => {
            const icons = [
              <Calendar key="cal" className="w-6 h-6" />,
              <Heart key="heart" className="w-6 h-6" />,
              <Sparkles key="sparkle" className="w-6 h-6" />,
            ];

            const badgeStyles = [
              'bg-pastel-pink text-fg border border-brand-secondary/40',
              'bg-pastel-mint text-fg border border-brand/25',
              'bg-pastel-yellow text-fg border border-brand-accent/40',
            ];

            return (
              <TactileCard
                key={idx}
                delay={idx * 0.08}
                className="p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span
                      className={`inline-flex items-center justify-center p-3 rounded-2xl ${badgeStyles[idx]}`}
                    >
                      {icons[idx]}
                    </span>
                    <span className="font-heading font-extrabold text-2xl sm:text-3xl text-fg">
                      {milestone.year}
                    </span>
                  </div>

                  <h3
                    className={`font-bold text-xl text-fg mb-3 ${
                      isSinhala ? 'font-sinhala leading-sinhala' : 'font-heading'
                    }`}
                  >
                    {milestone.title}
                  </h3>

                  <p className="font-body text-fg-secondary text-sm sm:text-base leading-relaxed">
                    {milestone.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-line flex items-center gap-2 text-xs font-semibold text-fg-muted">
                  <MapPin className="w-3.5 h-3.5 text-brand-cta" />
                  <span>{isSinhala ? 'මාකොළ දකුණ, ශ්‍රී ලංකාව' : 'Makola South, Sri Lanka'}</span>
                </div>
              </TactileCard>
            );
          })}
        </div>

        {/* Trust Continuity Banner */}
        <ShowcaseFrame
          className="mt-14 max-w-4xl mx-auto"
          innerClassName="p-6 sm:p-8 text-center"
          showDotGrid={false}
        >
          <p
            className={`text-base sm:text-lg font-bold text-fg inline-flex items-center justify-center gap-2 flex-wrap ${
              isSinhala ? 'font-sinhala leading-sinhala' : 'font-heading leading-relaxed'
            }`}
          >
            <FlowerIcon size={20} color="#E9A49B" />
            <span>{t.established.trustMessage}</span>
          </p>
          <p className="mt-2 text-xs sm:text-sm text-fg-muted font-body">
            {isSinhala
              ? `ප්‍රධාන ආචාරිණී ${schoolInfo.principal.name.si} මියගේ (${schoolInfo.principal.qualifications.si}) සෙනෙහෙබර මගපෙන්වීම යටතේ.`
              : `Under the experienced early childhood leadership of ${schoolInfo.principal.name.en} (${schoolInfo.principal.qualifications.en}).`}
          </p>
        </ShowcaseFrame>
      </div>
    </section>
  );
};
