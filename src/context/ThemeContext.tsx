'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  ThemePreference,
  ResolvedThemeMode,
  SeasonId,
  SeasonalCampaignConfig,
  DEFAULT_THEME_PREFERENCE,
  THEME_PREFERENCE_STORAGE_KEY,
  parseSavedThemePreference,
  resolveAppearanceMode,
  resolveActiveCampaign,
  getCampaignById,
} from '@/config/seasonalCampaigns';

const IS_DEV = process.env.NODE_ENV === 'development';

interface DevPreviewOverride {
  seasonId: SeasonId | null;
  mode: ResolvedThemeMode | null;
}

interface ThemeContextType {
  /** User's persisted choice ('light' | 'dark' | 'system') */
  preference: ThemePreference;
  /** Live resolved mode ('light' | 'dark') factoring in OS/dev override */
  resolvedMode: ResolvedThemeMode;
  isDark: boolean;
  setPreference: (pref: ThemePreference) => void;
  /** Active campaign resolved from live Asia/Colombo date (or dev preview in development only) */
  activeCampaign: SeasonalCampaignConfig;
  activeSeason: SeasonId;
  /** Strictly development-only preview helpers; no-ops in production */
  isDevPreviewActive: boolean;
  devPreview: DevPreviewOverride;
  setDevPreview: (override: DevPreviewOverride) => void;
  clearDevPreview: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

function applyDomThemeAttributes(mode: ResolvedThemeMode, seasonId: SeasonId) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.classList.toggle('dark', mode === 'dark');
  root.dataset.themeMode = mode;
  root.dataset.season = seasonId;
  root.style.colorScheme = mode;
}

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [preference, setPreferenceState] = useState<ThemePreference>(DEFAULT_THEME_PREFERENCE);
  const [systemPrefersDark, setSystemPrefersDark] = useState<boolean>(true);
  const [liveCampaign, setLiveCampaign] = useState<SeasonalCampaignConfig>(() =>
    resolveActiveCampaign()
  );
  const [devPreview, setDevPreviewState] = useState<DevPreviewOverride>({
    seasonId: null,
    mode: null,
  });

  // 1. Hydrate user theme preference safely from localStorage & listen for OS system changes
  useEffect(() => {
    let savedPref: ThemePreference = DEFAULT_THEME_PREFERENCE;
    try {
      const raw = localStorage.getItem(THEME_PREFERENCE_STORAGE_KEY);
      savedPref = parseSavedThemePreference(raw);
    } catch {
      savedPref = DEFAULT_THEME_PREFERENCE;
    }
    setPreferenceState(savedPref);

    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    setSystemPrefersDark(mq.matches);

    const handleMediaChange = (event: MediaQueryListEvent) => {
      setSystemPrefersDark(event.matches);
    };

    mq.addEventListener('change', handleMediaChange);
    return () => mq.removeEventListener('change', handleMediaChange);
  }, []);

  // 2. Refresh Asia/Colombo active seasonal campaign automatically on focus / minute boundary
  useEffect(() => {
    const syncCampaign = () => {
      const next = resolveActiveCampaign();
      setLiveCampaign((prev) => (prev.id === next.id ? prev : next));
    };

    syncCampaign();
    window.addEventListener('focus', syncCampaign);
    // Re-check every 60s so crossing midnight in Asia/Colombo seamlessly updates active season
    const timer = window.setInterval(syncCampaign, 60000);

    return () => {
      window.removeEventListener('focus', syncCampaign);
      window.clearInterval(timer);
    };
  }, []);

  const baseResolvedMode = resolveAppearanceMode(preference, systemPrefersDark);

  // Strictly restrict preview overrides to NODE_ENV === 'development'
  const effectiveMode: ResolvedThemeMode =
    IS_DEV && devPreview.mode ? devPreview.mode : baseResolvedMode;
  const effectiveCampaign: SeasonalCampaignConfig =
    IS_DEV && devPreview.seasonId ? getCampaignById(devPreview.seasonId) : liveCampaign;

  // 3. Synchronize DOM tokens whenever mode or season updates
  useEffect(() => {
    applyDomThemeAttributes(effectiveMode, effectiveCampaign.id);
  }, [effectiveMode, effectiveCampaign.id]);

  const setPreference = useCallback((nextPref: ThemePreference) => {
    const validated = parseSavedThemePreference(nextPref);
    setPreferenceState(validated);
    try {
      localStorage.setItem(THEME_PREFERENCE_STORAGE_KEY, validated);
    } catch {
      // Ignore private-browsing storage restrictions
    }
  }, []);

  const setDevPreview = useCallback((override: DevPreviewOverride) => {
    if (!IS_DEV) return;
    setDevPreviewState(override);
  }, []);

  const clearDevPreview = useCallback(() => {
    if (!IS_DEV) return;
    setDevPreviewState({ seasonId: null, mode: null });
  }, []);

  const isDevPreviewActive = IS_DEV && Boolean(devPreview.mode || devPreview.seasonId);

  return (
    <ThemeContext.Provider
      value={{
        preference,
        resolvedMode: effectiveMode,
        isDark: effectiveMode === 'dark',
        setPreference,
        activeCampaign: effectiveCampaign,
        activeSeason: effectiveCampaign.id,
        isDevPreviewActive,
        devPreview: IS_DEV ? devPreview : { seasonId: null, mode: null },
        setDevPreview,
        clearDevPreview,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
};
