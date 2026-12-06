'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Heart, Shield, Sparkles } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { FlowerIcon } from '@/components/ui/FlowerDeco';
import {
  BeveledMediaFrame,
  RevealBlock,
  TactileCard,
} from '@/components/ui/MotionPrimitives';

export const WelcomeSection: React.FC = () => {
  const { t, isSinhala } = useLanguage();

  const pillarIcons = [
    <Heart key="heart" className="w-6 h-6 text-brand-cta" />,
    <Shield key="shield" className="w-6 h-6 text-brand" />,
    <Sparkles key="sparkles" className="w-6 h-6 text-brand-accent-text" />,
  ];

  return (
    <section className="py-20 lg:py-28 bg-canvas-alt relative overflow-hidden transition-colors duration-300">
      <div className="absolute top-1/2 left-0 w-72 h-72 rounded-full bg-pastel-pink/40 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-pastel-sky/40 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Visual Collage (Authentic School Photos Untouched) */}
          <RevealBlock className="lg:col-span-5 relative order-2 lg:order-1">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <BeveledMediaFrame
                showAura
                roundedClassName="rounded-4xl"
                innerRoundedClassName="rounded-[calc(2rem-1.5px)]"
                innerClassName="aspect-[4/3]"
              >
                <Image
                  src="/images/opt-happy-learning-group.jpg"
                  alt="Little Flowers Preschool children posing playfully with cheerful smiles"
                  fill
                  sizes="(max-width: 768px) 100vw, 500px"
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </BeveledMediaFrame>

              <BeveledMediaFrame
                className="mt-4 -mr-4 sm:-mt-8 sm:ml-auto w-4/5 z-10"
                roundedClassName="rounded-3xl"
                innerRoundedClassName="rounded-[calc(1.5rem-1.5px)]"
                innerClassName="aspect-[16/10]"
              >
                <Image
                  src="/images/opt-preschool-entrance-sign.jpg"
                  alt="Little Flowers Preschool welcoming entrance sign and garden swing"
                  fill
                  sizes="(max-width: 768px) 80vw, 400px"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 text-white text-xs font-semibold">
                  {isSinhala
                    ? '“දිනෙන් දින දියුණු වේවා!” — අපේ පාසල් දොරටුව'
                    : '“May It Flourish Day by Day” — School Entrance'}
                </div>
              </BeveledMediaFrame>

              <div className="absolute -top-4 -left-4 z-20 pointer-events-none">
                <FlowerIcon size={36} color="#E9A49B" />
              </div>
            </div>
          </RevealBlock>

          {/* Right Content */}
          <div className="lg:col-span-7 flex flex-col items-start order-1 lg:order-2">
            <SectionHeader
              badge={t.welcome.badge}
              title={t.welcome.headline}
              subtitle={t.welcome.subhead}
              align="left"
              badgeColor="pink"
              className="mb-6 md:mb-8"
            />

            <div className="space-y-4 text-fg-secondary font-body text-base sm:text-lg leading-relaxed">
              <p>{t.welcome.p1}</p>
              <p>{t.welcome.p2}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 w-full">
              {t.welcome.keyPillars.map((pillar, idx) => (
                <TactileCard
                  key={idx}
                  delay={idx * 0.07}
                  className="rounded-2xl p-4 sm:p-5"
                >
                  <div className="mb-3">{pillarIcons[idx]}</div>
                  <h4
                    className={`font-bold text-sm sm:text-base text-fg mb-1 ${
                      isSinhala ? 'font-sinhala leading-sinhala' : 'font-heading'
                    }`}
                  >
                    {pillar.title}
                  </h4>
                  <p className="text-xs text-fg-muted leading-relaxed">
                    {pillar.desc}
                  </p>
                </TactileCard>
              ))}
            </div>

            <div className="mt-8">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-surface text-fg font-heading font-bold text-sm border-2 border-line hover:border-brand-cta hover:text-brand-cta shadow-sm transition-all duration-200 transform hover:translate-x-1 min-h-[44px]"
              >
                <span>{t.welcome.learnMore}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
