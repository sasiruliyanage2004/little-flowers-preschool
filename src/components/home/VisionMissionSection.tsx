'use client';

import React from 'react';
import { Eye, Target, CheckCircle2, Quote } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { officialStatements } from '@/data/siteContent';
import { FlowerIcon } from '@/components/ui/FlowerDeco';
import { ShowcaseFrame } from '@/components/ui/MotionPrimitives';

export const VisionMissionSection: React.FC = () => {
  const { t, isSinhala } = useLanguage();
  const langKey = isSinhala ? 'si' : 'en';

  return (
    <section className="py-20 lg:py-28 bg-canvas relative overflow-hidden transition-colors duration-300">
      <div className="absolute top-1/4 -right-20 w-80 h-80 rounded-full bg-pastel-yellow/35 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -left-20 w-80 h-80 rounded-full bg-pastel-mint/35 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge={t.visionMission.badge}
          title={t.visionMission.headline}
          subtitle={t.visionMission.subhead}
          badgeColor="mint"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 mt-12">
          {/* VISION CARD */}
          <ShowcaseFrame innerClassName="p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div
                  className={`inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-pastel-pink text-fg text-xs sm:text-sm font-bold border border-brand-secondary/35 ${
                    isSinhala ? 'font-sinhala tracking-normal' : 'font-heading uppercase tracking-wider'
                  }`}
                >
                  <Eye className="w-4 h-4 text-brand-cta" />
                  <span>{t.visionMission.visionTab}</span>
                </div>
                <FlowerIcon size={28} color="#E9A49B" className="opacity-75 group-hover:rotate-45 transition-transform duration-500" />
              </div>

              <h3
                className={`text-2xl sm:text-3xl font-bold text-fg mb-4 ${
                  isSinhala ? 'font-sinhala leading-sinhala' : 'font-heading'
                }`}
              >
                {t.visionMission.visionTitle}
              </h3>

              {/* Official Sinhala Statement */}
              <div className="p-6 rounded-2xl bg-surface-elevated/90 border border-brand-accent/25 shadow-inner mb-6 relative">
                <Quote className="w-8 h-8 text-brand-accent/30 absolute -top-3 -left-2" />
                <span className="block text-[11px] uppercase tracking-wider font-bold text-brand-accent-text mb-2">
                  {t.visionMission.officialTextLabel}
                </span>
                <p className="font-sinhala text-fg text-base sm:text-lg leading-relaxed whitespace-pre-line font-medium">
                  {officialStatements.vision.si}
                </p>
              </div>

              {/* English Translation */}
              <div className="p-5 rounded-2xl bg-canvas-alt/65 border border-line mb-6">
                <span className="block text-[11px] uppercase tracking-wider font-bold text-fg-muted mb-2">
                  {t.visionMission.englishTextLabel}
                </span>
                <p className="font-body text-fg-secondary text-sm sm:text-base leading-relaxed">
                  Our vision is to nurture and develop children who are prosperous, emotionally healthy, socially well-adjusted, and equipped with radiant personalities ready to become valuable members of tomorrow’s world.
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-line">
              <h4
                className={`text-xs font-bold text-fg-muted mb-3 ${
                  isSinhala ? 'font-sinhala tracking-normal' : 'uppercase tracking-wider'
                }`}
              >
                {isSinhala ? 'ප්‍රධාන ලක්ෂණ' : 'Core Developmental Aspirations'}
              </h4>
              <ul className="space-y-2">
                {officialStatements.vision.bulletPoints[langKey].map((pt, idx) => (
                  <li key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-fg font-medium">
                    <CheckCircle2 className="w-4 h-4 text-brand-cta shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ShowcaseFrame>

          {/* MISSION CARD */}
          <ShowcaseFrame delay={0.1} innerClassName="p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div
                  className={`inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-pastel-mint text-fg text-xs sm:text-sm font-bold border border-brand/25 ${
                    isSinhala ? 'font-sinhala tracking-normal' : 'font-heading uppercase tracking-wider'
                  }`}
                >
                  <Target className="w-4 h-4 text-brand" />
                  <span>{t.visionMission.missionTab}</span>
                </div>
                <FlowerIcon size={28} color="#8EC6A0" className="opacity-75 group-hover:rotate-45 transition-transform duration-500" />
              </div>

              <h3
                className={`text-2xl sm:text-3xl font-bold text-fg mb-4 ${
                  isSinhala ? 'font-sinhala leading-sinhala' : 'font-heading'
                }`}
              >
                {t.visionMission.missionTitle}
              </h3>

              {/* Official Sinhala Statement */}
              <div className="p-6 rounded-2xl bg-surface-elevated/90 border border-brand/25 shadow-inner mb-6 relative">
                <Quote className="w-8 h-8 text-brand/25 absolute -top-3 -left-2" />
                <span className="block text-[11px] uppercase tracking-wider font-bold text-brand mb-2">
                  {t.visionMission.officialTextLabel}
                </span>
                <p className="font-sinhala text-fg text-base sm:text-lg leading-relaxed whitespace-pre-line font-medium">
                  {officialStatements.mission.si}
                </p>
              </div>

              {/* English Translation */}
              <div className="p-5 rounded-2xl bg-canvas-alt/65 border border-line mb-6">
                <span className="block text-[11px] uppercase tracking-wider font-bold text-fg-muted mb-2">
                  {t.visionMission.englishTextLabel}
                </span>
                <p className="font-body text-fg-secondary text-sm sm:text-base leading-relaxed">
                  Our mission is to provide children who come under our care with love, protection and happiness. Through appropriate activities that uncover their hidden talents, we cultivate their knowledge, skills and attitudes, promoting their overall development.
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-line">
              <h4
                className={`text-xs font-bold text-fg-muted mb-3 ${
                  isSinhala ? 'font-sinhala tracking-normal' : 'uppercase tracking-wider'
                }`}
              >
                {isSinhala ? 'ක්‍රියාකාරී මෙහෙවර' : 'Actionable Pillars of Care'}
              </h4>
              <ul className="space-y-2">
                {officialStatements.mission.bulletPoints[langKey].map((pt, idx) => (
                  <li key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-fg font-medium">
                    <CheckCircle2 className="w-4 h-4 text-brand shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ShowcaseFrame>
        </div>
      </div>
    </section>
  );
};
