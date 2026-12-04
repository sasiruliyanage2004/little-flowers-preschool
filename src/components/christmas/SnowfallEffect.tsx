'use client';

import React from 'react';
import { useReducedMotion } from 'framer-motion';
import { useTheme } from '@/context/ThemeContext';
import { shouldRenderSeasonalMotion } from '@/config/seasonalCampaigns';

interface ParticleSpec {
  id: number;
  leftPercent: number;
  sizePx: number;
  durationSec: number;
  delaySec: number;
  opacity: number;
  variant: 'primary' | 'secondary' | 'accent';
  desktopOnly: boolean;
}

/**
 * Deterministic low-density particles (8 mobile / 16 desktop).
 * Renders adaptive Snowfall (December Christmas) OR Gentle Floating Petals (January New Year).
 * Automatically renders `null` when campaign ends or when `prefers-reduced-motion` is enabled.
 */
const PARTICLES: ParticleSpec[] = [
  { id: 1, leftPercent: 6, sizePx: 7, durationSec: 14, delaySec: -2, opacity: 0.62, variant: 'accent', desktopOnly: false },
  { id: 2, leftPercent: 18, sizePx: 11, durationSec: 18, delaySec: -9, opacity: 0.52, variant: 'primary', desktopOnly: false },
  { id: 3, leftPercent: 31, sizePx: 6, durationSec: 12, delaySec: -4, opacity: 0.56, variant: 'secondary', desktopOnly: false },
  { id: 4, leftPercent: 46, sizePx: 11, durationSec: 20, delaySec: -14, opacity: 0.5, variant: 'accent', desktopOnly: false },
  { id: 5, leftPercent: 59, sizePx: 7, durationSec: 15, delaySec: -6, opacity: 0.6, variant: 'primary', desktopOnly: false },
  { id: 6, leftPercent: 73, sizePx: 8, durationSec: 17, delaySec: -11, opacity: 0.52, variant: 'secondary', desktopOnly: false },
  { id: 7, leftPercent: 86, sizePx: 11, durationSec: 19, delaySec: -3, opacity: 0.58, variant: 'accent', desktopOnly: false },
  { id: 8, leftPercent: 94, sizePx: 6, durationSec: 13, delaySec: -8, opacity: 0.54, variant: 'primary', desktopOnly: false },
  // Extra depth particles rendered on tablet/desktop only
  { id: 9, leftPercent: 12, sizePx: 5, durationSec: 16, delaySec: -7, opacity: 0.45, variant: 'secondary', desktopOnly: true },
  { id: 10, leftPercent: 24, sizePx: 8, durationSec: 21, delaySec: -15, opacity: 0.48, variant: 'accent', desktopOnly: true },
  { id: 11, leftPercent: 39, sizePx: 7, durationSec: 15, delaySec: -1, opacity: 0.52, variant: 'primary', desktopOnly: true },
  { id: 12, leftPercent: 52, sizePx: 12, durationSec: 22, delaySec: -12, opacity: 0.46, variant: 'accent', desktopOnly: true },
  { id: 13, leftPercent: 66, sizePx: 6, durationSec: 13, delaySec: -5, opacity: 0.5, variant: 'secondary', desktopOnly: true },
  { id: 14, leftPercent: 79, sizePx: 8, durationSec: 18, delaySec: -10, opacity: 0.48, variant: 'primary', desktopOnly: true },
  { id: 15, leftPercent: 90, sizePx: 7, durationSec: 16, delaySec: -13, opacity: 0.5, variant: 'accent', desktopOnly: true },
  { id: 16, leftPercent: 4, sizePx: 10, durationSec: 20, delaySec: -16, opacity: 0.44, variant: 'secondary', desktopOnly: true },
];

export const SeasonalOverlayEffect: React.FC = () => {
  const { activeCampaign, isDark } = useTheme();
  const prefersReducedMotion = useReducedMotion();

  if (
    activeCampaign.particleKind === 'none' ||
    !shouldRenderSeasonalMotion(Boolean(prefersReducedMotion), activeCampaign.animations.enabled)
  ) {
    return null;
  }

  // Respect per-campaign snowfall toggle
  if (activeCampaign.particleKind === 'snowfall' && !activeCampaign.snowfall.enabled) {
    return null;
  }

  const isSnow = activeCampaign.particleKind === 'snowfall';

  return (
    <div
      className="seasonal-particles-layer xmas-snowfall-layer fixed inset-0 pointer-events-none select-none overflow-hidden z-30"
      aria-hidden="true"
    >
      {PARTICLES.map((p) => {
        if (!isSnow && p.id > 12) {
          // Lighter density for January floating petals (12 desktop, 8 -> 6 mobile)
          return null;
        }

        // Light vs Dark Adaptive Christmas Snowfall Palette:
        // Light Mode: Champagne Gold (#D6A84B), Silver-Grey (#8C97A4), Balanced White
        // Dark Mode: Crisp White (#FFFFFF), Silver (#DCEFFA), Subtle Glow
        const snowDotColor = isDark
          ? p.variant === 'secondary'
            ? 'bg-sky-soft shadow-[0_0_8px_rgba(220,239,250,0.85)]'
            : 'bg-white shadow-[0_0_8px_rgba(255,255,255,0.85)]'
          : p.variant === 'accent'
          ? 'bg-[#D6A84B] shadow-[0_1px_4px_rgba(143,107,31,0.35)]'
          : p.variant === 'secondary'
          ? 'bg-[#94A3B8] shadow-[0_1px_3px_rgba(48,47,52,0.22)]'
          : 'bg-white shadow-[0_1px_4px_rgba(18,61,50,0.24)] border border-[#DCEFFA]/70';

        const crystalStroke = isDark
          ? p.variant === 'secondary'
            ? '#DCEFFA'
            : '#FFFFFF'
          : p.variant === 'accent'
          ? '#D6A84B'
          : '#94A3B8';

        // January Pastel Floating Petals Palette
        const petalFill = isDark
          ? p.variant === 'accent'
            ? '#E5C174'
            : p.variant === 'secondary'
            ? '#EBB0A7'
            : '#98CEA8'
          : p.variant === 'accent'
          ? '#D6A84B'
          : p.variant === 'secondary'
          ? '#E9A49B'
          : '#8EC6A0';

        return (
          <span
            key={p.id}
            style={{
              left: `${p.leftPercent}%`,
              width: `${isSnow ? p.sizePx : p.sizePx + 4}px`,
              height: `${isSnow ? p.sizePx : p.sizePx + 4}px`,
              opacity: isDark ? p.opacity : Math.min(p.opacity + 0.08, 0.72),
              animationDuration: `${p.durationSec}s`,
              animationDelay: `${p.delaySec}s`,
            }}
            className={`absolute -top-6 ${
              p.desktopOnly ? 'hidden md:block' : !isSnow && p.id > 6 ? 'hidden md:block' : 'block'
            } ${
              isSnow
                ? p.variant === 'accent'
                  ? 'animate-xmas-snow'
                  : 'animate-xmas-snow-gentle'
                : 'animate-seasonal-petal'
            }`}
          >
            {isSnow ? (
              p.variant === 'accent' && p.sizePx >= 10 ? (
                <svg viewBox="0 0 16 16" fill="none" className="w-full h-full">
                  <path
                    d="M8 1V15M2 4.5L14 11.5M14 4.5L2 11.5"
                    stroke={crystalStroke}
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              ) : (
                <span className={`block w-full h-full rounded-full ${snowDotColor}`} />
              )
            ) : (
              <svg viewBox="0 0 20 20" fill="none" className="w-full h-full">
                <path
                  d="M10 2C14.5 5 16 11 10 18C4 11 5.5 5 10 2Z"
                  fill={petalFill}
                  fillOpacity="0.88"
                />
              </svg>
            )}
          </span>
        );
      })}
    </div>
  );
};

// Backwards-compatible alias export
export const SnowfallEffect = SeasonalOverlayEffect;
