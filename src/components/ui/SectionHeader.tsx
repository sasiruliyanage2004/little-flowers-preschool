'use client';

import React from 'react';
import { FlowerIcon } from './FlowerDeco';
import { RevealBlock } from './MotionPrimitives';
import { useLanguage } from '@/context/LanguageContext';

interface SectionHeaderProps {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center' | 'right';
  badgeColor?: 'coral' | 'yellow' | 'mint' | 'pink' | 'sky';
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  badge,
  title,
  subtitle,
  align = 'center',
  badgeColor = 'coral',
  className = '',
}) => {
  const { isSinhala } = useLanguage();

  const badgeColors = {
    coral: 'bg-pastel-pink/80 text-fg border-brand-cta/30',
    yellow: 'bg-pastel-yellow/80 text-fg border-brand-accent/40',
    mint: 'bg-pastel-mint/80 text-fg border-brand/30',
    pink: 'bg-pastel-pink/85 text-fg border-brand-secondary/50',
    sky: 'bg-pastel-sky/85 text-fg border-brand/25',
  };

  const alignStyles = {
    left: 'text-left items-start',
    center: 'text-center items-center mx-auto',
    right: 'text-right items-end ml-auto',
  };

  return (
    <RevealBlock y={16} className={`flex flex-col max-w-3xl mb-12 md:mb-16 ${alignStyles[align]} ${className}`}>
      {badge && (
        <div
          className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs md:text-sm border mb-4 backdrop-blur-sm shadow-sm ${
            isSinhala
              ? 'font-sinhala font-bold tracking-normal'
              : 'font-heading font-bold uppercase tracking-wider'
          } ${badgeColors[badgeColor]}`}
        >
          <span
            aria-hidden="true"
            className="w-1.5 h-1.5 rounded-full bg-brand-accent shadow-[0_0_6px_rgb(var(--brand-accent))]"
          />
          <FlowerIcon size={16} color="currentColor" />
          <span>{badge}</span>
        </div>
      )}
      <h2
        className={`text-2xl sm:text-3xl lg:text-[2.65rem] text-fg ${
          isSinhala
            ? 'font-sinhala font-bold leading-sinhala'
            : 'font-heading font-bold lg:text-5xl leading-tight tracking-tight'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base sm:text-lg lg:text-xl text-fg-secondary max-w-2xl ${
            isSinhala ? 'font-sinhala leading-[1.75]' : 'font-body leading-relaxed'
          }`}
        >
          {subtitle}
        </p>
      )}
    </RevealBlock>
  );
};
