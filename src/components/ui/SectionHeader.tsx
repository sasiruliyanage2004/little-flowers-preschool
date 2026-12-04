'use client';

import React from 'react';
import { FlowerIcon } from './FlowerDeco';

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
    <div className={`flex flex-col max-w-3xl mb-12 md:mb-16 ${alignStyles[align]} ${className}`}>
      {badge && (
        <div
          className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs md:text-sm font-bold uppercase tracking-wider border mb-4 backdrop-blur-sm ${badgeColors[badgeColor]}`}
        >
          <FlowerIcon size={16} color="currentColor" />
          <span>{badge}</span>
        </div>
      )}
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-fg leading-tight tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base sm:text-lg lg:text-xl text-fg-secondary font-body leading-relaxed max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
};
