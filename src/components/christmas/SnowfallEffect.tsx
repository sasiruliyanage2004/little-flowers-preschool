'use client';

import React from 'react';
import { useReducedMotion } from 'framer-motion';
import { isFeatureEnabled } from '@/config/seasonalTheme';

interface FlakeSpec {
  id: number;
  leftPercent: number;
  sizePx: number;
  durationSec: number;
  delaySec: number;
  opacity: number;
  isStarCrystal: boolean;
  desktopOnly: boolean;
}

/**
 * Deterministic low-overhead particle array (8 visible on mobile, 16 on desktop).
 * Pure CSS transform animations ensure 0 JS timers and 0 blocking interactivity.
 */
const FLAKES: FlakeSpec[] = [
  { id: 1, leftPercent: 6, sizePx: 6, durationSec: 14, delaySec: -2, opacity: 0.55, isStarCrystal: false, desktopOnly: false },
  { id: 2, leftPercent: 18, sizePx: 11, durationSec: 18, delaySec: -9, opacity: 0.45, isStarCrystal: true, desktopOnly: false },
  { id: 3, leftPercent: 31, sizePx: 5, durationSec: 12, delaySec: -4, opacity: 0.5, isStarCrystal: false, desktopOnly: false },
  { id: 4, leftPercent: 46, sizePx: 10, durationSec: 20, delaySec: -14, opacity: 0.4, isStarCrystal: true, desktopOnly: false },
  { id: 5, leftPercent: 59, sizePx: 6, durationSec: 15, delaySec: -6, opacity: 0.55, isStarCrystal: false, desktopOnly: false },
  { id: 6, leftPercent: 73, sizePx: 7, durationSec: 17, delaySec: -11, opacity: 0.45, isStarCrystal: false, desktopOnly: false },
  { id: 7, leftPercent: 86, sizePx: 11, durationSec: 19, delaySec: -3, opacity: 0.5, isStarCrystal: true, desktopOnly: false },
  { id: 8, leftPercent: 94, sizePx: 5, durationSec: 13, delaySec: -8, opacity: 0.5, isStarCrystal: false, desktopOnly: false },
  // Extra atmospheric depth flakes enabled on tablet/desktop only
  { id: 9, leftPercent: 12, sizePx: 4, durationSec: 16, delaySec: -7, opacity: 0.4, isStarCrystal: false, desktopOnly: true },
  { id: 10, leftPercent: 24, sizePx: 8, durationSec: 21, delaySec: -15, opacity: 0.42, isStarCrystal: false, desktopOnly: true },
  { id: 11, leftPercent: 39, sizePx: 6, durationSec: 15, delaySec: -1, opacity: 0.48, isStarCrystal: false, desktopOnly: true },
  { id: 12, leftPercent: 52, sizePx: 12, durationSec: 22, delaySec: -12, opacity: 0.38, isStarCrystal: true, desktopOnly: true },
  { id: 13, leftPercent: 66, sizePx: 5, durationSec: 13, delaySec: -5, opacity: 0.46, isStarCrystal: false, desktopOnly: true },
  { id: 14, leftPercent: 79, sizePx: 8, durationSec: 18, delaySec: -10, opacity: 0.44, isStarCrystal: false, desktopOnly: true },
  { id: 15, leftPercent: 90, sizePx: 6, durationSec: 16, delaySec: -13, opacity: 0.45, isStarCrystal: false, desktopOnly: true },
  { id: 16, leftPercent: 4, sizePx: 9, durationSec: 20, delaySec: -16, opacity: 0.36, isStarCrystal: true, desktopOnly: true },
];

export const SnowfallEffect: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  if (!isFeatureEnabled('snowfall') || prefersReducedMotion) {
    return null;
  }

  return (
    <div
      className="xmas-snowfall-layer fixed inset-0 pointer-events-none select-none overflow-hidden z-30"
      aria-hidden="true"
    >
      {FLAKES.map((flake) => (
        <span
          key={flake.id}
          style={{
            left: `${flake.leftPercent}%`,
            width: `${flake.sizePx}px`,
            height: `${flake.sizePx}px`,
            opacity: flake.opacity,
            animationDuration: `${flake.durationSec}s`,
            animationDelay: `${flake.delaySec}s`,
          }}
          className={`absolute -top-6 ${
            flake.desktopOnly ? 'hidden md:block' : 'block'
          } ${
            flake.isStarCrystal ? 'animate-xmas-snow' : 'animate-xmas-snow-gentle'
          }`}
        >
          {flake.isStarCrystal ? (
            <svg
              viewBox="0 0 16 16"
              fill="none"
              className="w-full h-full drop-shadow-[0_1px_2px_rgba(18,61,50,0.2)]"
            >
              <path
                d="M8 1V15M2 4.5L14 11.5M14 4.5L2 11.5"
                stroke="#FFFFFF"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <span className="block w-full h-full rounded-full bg-white shadow-[0_0_6px_rgba(220,239,250,0.85),0_0_2px_rgba(18,61,50,0.18)]" />
          )}
        </span>
      ))}
    </div>
  );
};
