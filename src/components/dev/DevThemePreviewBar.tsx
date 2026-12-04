'use client';

import React, { useState } from 'react';
import { Sliders, X, RotateCcw } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { ResolvedThemeMode, SeasonId } from '@/config/seasonalCampaigns';

const PRESETS: {
  id: string;
  label: string;
  seasonId: SeasonId;
  mode: ResolvedThemeMode;
}[] = [
  { id: 'def-light', label: 'Permanent Light', seasonId: 'default', mode: 'light' },
  { id: 'def-dark', label: 'Permanent Dark', seasonId: 'default', mode: 'dark' },
  { id: 'xmas-light', label: 'Christmas Light', seasonId: 'christmas-2026', mode: 'light' },
  { id: 'xmas-dark', label: 'Christmas Dark', seasonId: 'christmas-2026', mode: 'dark' },
  { id: 'ny-light', label: 'January Light', seasonId: 'new-year-2027', mode: 'light' },
  { id: 'ny-dark', label: 'January Dark', seasonId: 'new-year-2027', mode: 'dark' },
];

/**
 * Strictly development-only seasonal theme preview controller.
 * Compiled out cleanly in production builds (`NODE_ENV !== 'development'`),
 * never alters real campaign dates or overwrites saved localStorage preferences.
 */
export const DevThemePreviewBar: React.FC = () => {
  const {
    activeSeason,
    resolvedMode,
    isDevPreviewActive,
    setDevPreview,
    clearDevPreview,
  } = useTheme();
  const [expanded, setExpanded] = useState(false);

  if (process.env.NODE_ENV !== 'development') {
    return null;
  }

  return (
    <div className="fixed bottom-4 left-4 z-50 font-sans">
      {!expanded ? (
        <button
          type="button"
          onClick={() => setExpanded(true)}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-surface text-fg border-2 border-brand-accent shadow-xl text-xs font-bold hover:scale-105 transition-transform"
        >
          <Sliders className="w-3.5 h-3.5 text-brand-accent-text" />
          <span>
            Dev Preview: {activeSeason} ({resolvedMode})
          </span>
        </button>
      ) : (
        <div className="w-72 rounded-2xl bg-surface border-2 border-brand-accent shadow-2xl p-4 text-fg">
          <div className="flex items-center justify-between pb-2 mb-3 border-b border-line">
            <span className="text-xs font-extrabold uppercase tracking-wider text-brand-accent-text">
              Dev Seasonal Preview
            </span>
            <button
              type="button"
              onClick={() => setExpanded(false)}
              aria-label="Collapse dev preview"
              className="p-1 rounded-lg hover:bg-canvas-alt text-fg-muted"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            {PRESETS.map((preset) => {
              const isCurrent =
                activeSeason === preset.seasonId && resolvedMode === preset.mode;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() =>
                    setDevPreview({ seasonId: preset.seasonId, mode: preset.mode })
                  }
                  className={`px-2.5 py-2 rounded-xl text-[11px] font-semibold border text-left transition-colors ${
                    isCurrent
                      ? 'bg-brand-cta text-white border-brand-accent'
                      : 'bg-canvas-alt/70 text-fg-secondary border-line hover:bg-canvas-alt'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>

          {isDevPreviewActive && (
            <button
              type="button"
              onClick={clearDevPreview}
              className="mt-3 w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-xl bg-surface-elevated border border-line text-xs font-bold text-fg hover:bg-canvas-alt"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset to Live Colombo Date</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
};
