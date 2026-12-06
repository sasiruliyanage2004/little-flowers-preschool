'use client';

import React from 'react';
import { FlowerIcon } from '@/components/ui/FlowerDeco';
import { RevealBlock } from '@/components/ui/MotionPrimitives';
import { useLanguage } from '@/context/LanguageContext';

interface PageHeroBannerProps {
  badge: string;
  title: string;
  subtitle: string;
  icon?: React.ReactNode;
  children?: React.ReactNode;
}

/**
 * Shared architectural hero header for secondary routes with ambient pastel depth,
 * micro-dot lattice, crisp bilingual typography, and spring entrance.
 */
export const PageHeroBanner: React.FC<PageHeroBannerProps> = ({
  badge,
  title,
  subtitle,
  icon,
  children,
}) => {
  const { isSinhala } = useLanguage();

  return (
    <section className="bg-gradient-to-b from-canvas-alt via-canvas-alt/80 to-canvas pt-28 sm:pt-36 lg:pt-40 pb-16 sm:pb-24 relative overflow-hidden border-b border-line">
      {/* Subtle Ambient Aura & Architectural Lattice */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 bg-pastel-pink/40 rounded-full blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 bg-pastel-yellow/35 rounded-full blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.03] dark:opacity-[0.05] [background-image:radial-gradient(rgb(var(--brand-accent))_1px,transparent_1px)] [background-size:26px_26px]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <RevealBlock y={14}>
          <div
            className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface/90 backdrop-blur-sm border border-brand-accent/35 shadow-sm text-xs sm:text-sm font-bold text-brand-accent-text mb-6 ${
              isSinhala
                ? 'font-sinhala tracking-normal'
                : 'font-heading uppercase tracking-wider'
            }`}
          >
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full bg-brand-accent shadow-[0_0_8px_rgb(var(--brand-accent))]"
            />
            {icon || <FlowerIcon size={16} color="currentColor" />}
            <span>{badge}</span>
          </div>

          <h1
            className={`text-3xl sm:text-4xl lg:text-5xl text-fg max-w-4xl mx-auto ${
              isSinhala
                ? 'font-sinhala font-bold leading-sinhala'
                : 'font-heading font-extrabold sm:text-5xl lg:text-6xl leading-tight tracking-tight'
            }`}
          >
            {title}
          </h1>

          <p
            className={`mt-6 text-lg sm:text-xl text-fg-secondary max-w-2xl mx-auto ${
              isSinhala ? 'font-sinhala leading-[1.8]' : 'font-body leading-relaxed'
            }`}
          >
            {subtitle}
          </p>

          {children && <div className="mt-8">{children}</div>}
        </RevealBlock>
      </div>
    </section>
  );
};
