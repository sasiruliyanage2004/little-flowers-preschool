'use client';

import React, { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { CalendarHeart, Sparkles } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useTheme } from '@/context/ThemeContext';
import {
  ChristmasCountdownSnapshot,
  getSriLankaChristmasCountdown,
} from '@/config/seasonalTheme';
import { christmasContent } from '@/data/christmasContent';
import { GoldStarSvg } from './ChristmasIllustrations';

interface ChristmasCountdownProps {
  variant?: 'card' | 'compact';
  className?: string;
}

export const ChristmasCountdown: React.FC<ChristmasCountdownProps> = ({
  variant = 'card',
  className = '',
}) => {
  const { language, isSinhala } = useLanguage();
  const { activeSeason, activeCampaign } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const content = christmasContent[language].countdown;

  const isCountdownAllowed =
    activeSeason === 'christmas-2026' && activeCampaign.animations.countdownEnabled;

  const [snapshot, setSnapshot] = useState<ChristmasCountdownSnapshot | null>(null);

  useEffect(() => {
    if (!isCountdownAllowed) {
      setSnapshot(null);
      return;
    }

    const initial = getSriLankaChristmasCountdown();
    setSnapshot(initial);

    // Stop live interval automatically when Christmas Day arrives
    if (initial.status !== 'countdown') {
      return;
    }

    const intervalMs = prefersReducedMotion ? 60000 : 1000;
    const timer = window.setInterval(() => {
      const next = getSriLankaChristmasCountdown();
      setSnapshot(next);
      if (next.status !== 'countdown') {
        window.clearInterval(timer);
      }
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isCountdownAllowed]);

  // Never render Christmas countdown outside the Christmas campaign (e.g., strictly hidden in January!)
  if (!isCountdownAllowed) {
    return null;
  }

  if (!snapshot) {
    if (variant === 'compact') return null;
    return (
      <div
        className={`rounded-3xl bg-gradient-to-br from-xmas-forest via-xmas-forest-light to-xmas-forest-deep p-5 sm:p-7 border border-xmas-gold/40 min-h-[164px] lg:min-h-[116px] shadow-xl ${className}`}
        aria-hidden="true"
      />
    );
  }

  if (snapshot.status === 'christmas-day' || snapshot.status === 'post-christmas') {
    const title =
      snapshot.status === 'christmas-day'
        ? content.christmasDayGreeting
        : content.postChristmasGreeting;
    const sub =
      snapshot.status === 'christmas-day'
        ? content.christmasDaySub
        : content.postChristmasSub;

    if (variant === 'compact') {
      return (
        <div
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-xmas-forest/90 backdrop-blur-md border border-xmas-gold/50 text-white shadow-lg ${className}`}
        >
          <GoldStarSvg size={16} />
          <span className={`text-xs font-bold ${isSinhala ? 'font-sinhala' : 'font-heading'}`}>
            {title}
          </span>
        </div>
      );
    }

    return (
      <div
        className={`rounded-3xl bg-gradient-to-r from-xmas-forest via-xmas-forest-light to-xmas-forest p-6 sm:p-7 border border-xmas-gold/40 text-white shadow-xl text-center ${className}`}
        role="status"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-xmas-gold/40 text-xmas-gold-light text-xs font-bold mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{content.badge}</span>
        </div>
        <h3 className={`text-xl sm:text-2xl font-extrabold text-white ${isSinhala ? 'font-sinhala' : 'font-heading'}`}>
          {title}
        </h3>
        <p className="mt-1.5 text-sm text-xmas-winter/90 font-body">{sub}</p>
      </div>
    );
  }

  const units = [
    { value: snapshot.days, label: content.days },
    { value: snapshot.hours, label: content.hours },
    { value: snapshot.minutes, label: content.minutes },
    ...(!prefersReducedMotion || variant === 'card'
      ? [{ value: snapshot.seconds, label: content.seconds }]
      : []),
  ];

  const pad = (val: number) => String(val).padStart(2, '0');

  if (variant === 'compact') {
    return (
      <div
        className={`inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-xmas-forest/85 backdrop-blur-md border border-xmas-gold/45 text-white shadow-xl ${className}`}
        aria-label={`${content.title}: ${snapshot.days} ${content.days}, ${snapshot.hours} ${content.hours}, ${snapshot.minutes} ${content.minutes}`}
      >
        <div className="flex items-center gap-1.5 text-xmas-gold shrink-0">
          <GoldStarSvg size={16} />
          <span className={`text-[11px] font-bold uppercase tracking-wide text-xmas-gold-light ${isSinhala ? 'font-sinhala normal-case tracking-normal' : 'font-heading'}`}>
            25 Dec
          </span>
        </div>
        <div className="flex items-center gap-2 font-heading font-extrabold tabular-nums text-sm">
          <span className="bg-white/10 px-2 py-0.5 rounded-lg">
            {snapshot.days}
            <span className="text-[10px] font-semibold text-xmas-winter/80 ml-0.5">{isSinhala ? 'දි' : 'd'}</span>
          </span>
          <span className="bg-white/10 px-2 py-0.5 rounded-lg">
            {pad(snapshot.hours)}
            <span className="text-[10px] font-semibold text-xmas-winter/80 ml-0.5">{isSinhala ? 'පැ' : 'h'}</span>
          </span>
          <span className="bg-white/10 px-2 py-0.5 rounded-lg">
            {pad(snapshot.minutes)}
            <span className="text-[10px] font-semibold text-xmas-winter/80 ml-0.5">{isSinhala ? 'මි' : 'm'}</span>
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`rounded-3xl bg-gradient-to-br from-xmas-forest via-xmas-forest-light to-xmas-forest-deep p-5 sm:p-7 border border-xmas-gold/40 text-white shadow-xl relative overflow-hidden ${className}`}
      aria-label={`${content.title}: ${snapshot.days} ${content.days}, ${snapshot.hours} ${content.hours}, ${snapshot.minutes} ${content.minutes}`}
    >
      <div className="absolute -top-10 -right-10 w-36 h-36 bg-xmas-gold/15 rounded-full blur-2xl pointer-events-none" />

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-xmas-burgundy border border-xmas-gold/50 flex items-center justify-center shrink-0 shadow-md">
            <CalendarHeart className="w-5 h-5 text-xmas-gold-light" />
          </div>
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-xmas-gold-light">
              <GoldStarSvg size={12} />
              <span>{content.badge}</span>
            </span>
            <h3 className={`text-lg sm:text-xl font-extrabold text-white mt-0.5 ${isSinhala ? 'font-sinhala' : 'font-heading'}`}>
              {content.title}
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2 sm:gap-3" aria-live="off">
          {units.map((item) => (
            <div
              key={item.label}
              className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl px-2.5 py-2.5 sm:px-4 sm:py-3 text-center min-w-[60px] sm:min-w-[74px]"
            >
              <span className="block font-heading font-extrabold text-xl sm:text-2xl text-xmas-gold-glow tabular-nums leading-none">
                {pad(item.value)}
              </span>
              <span className={`block mt-1.5 text-[10px] sm:text-xs text-xmas-winter/90 font-semibold ${isSinhala ? 'font-sinhala' : 'font-body'}`}>
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
