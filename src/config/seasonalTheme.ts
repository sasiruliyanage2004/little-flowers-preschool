export interface SeasonalThemeConfig {
  activeSeason: 'christmas-2026' | 'default';
  christmas: {
    /**
     * Master switch for the seasonal transformation.
     * Set to `false` (or change activeSeason to 'default') after the festive
     * period to restore standard Little Flowers Preschool branding immediately.
     */
    enabled: boolean;
    campaignYear: number;
    campaignPeriodLabel: {
      en: string;
      si: string;
    };
    /**
     * Christmas Day start & end boundaries in Sri Lanka Standard Time (UTC+05:30).
     */
    targetDateIso: string;
    christmasDayEndIso: string;
    features: {
      decorations: boolean;
      snowfall: boolean;
      countdown: boolean;
      heroTransformation: boolean;
      christmasSection: boolean;
      christmasNavbar: boolean;
      christmasFooter: boolean;
      admissionsHarmony: boolean;
    };
    snowfall: {
      desktopCount: number;
      mobileCount: number;
    };
    gallery: {
      /**
       * Set to true once the school adds genuine December 2026 Christmas event photos
       * in `src/data/christmasContent.ts`.
       */
      hasUploadedChristmasPhotos: boolean;
    };
  };
}

export const seasonalTheme: SeasonalThemeConfig = {
  activeSeason: 'christmas-2026',
  christmas: {
    enabled: true,
    campaignYear: 2026,
    campaignPeriodLabel: {
      en: 'December 2026',
      si: '2026 දෙසැම්බර්',
    },
    targetDateIso: '2026-12-25T00:00:00+05:30',
    christmasDayEndIso: '2026-12-26T00:00:00+05:30',
    features: {
      decorations: true,
      snowfall: true,
      countdown: true,
      heroTransformation: true,
      christmasSection: true,
      christmasNavbar: true,
      christmasFooter: true,
      admissionsHarmony: true,
    },
    snowfall: {
      desktopCount: 16,
      mobileCount: 8,
    },
    gallery: {
      hasUploadedChristmasPhotos: false,
    },
  },
};

export function isChristmasActive(): boolean {
  return seasonalTheme.activeSeason === 'christmas-2026' && seasonalTheme.christmas.enabled;
}

export function isFeatureEnabled(
  feature: keyof SeasonalThemeConfig['christmas']['features']
): boolean {
  return isChristmasActive() && seasonalTheme.christmas.features[feature];
}

export type ChristmasCountdownStatus = 'countdown' | 'christmas-day' | 'post-christmas';

export interface ChristmasCountdownSnapshot {
  status: ChristmasCountdownStatus;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

/**
 * Computes an accurate countdown to 25 December 2026 in Sri Lanka Standard Time (UTC+05:30).
 * Stops automatically once Christmas Day arrives and transitions cleanly to greetings.
 */
export function getSriLankaChristmasCountdown(nowMs: number = Date.now()): ChristmasCountdownSnapshot {
  const targetMs = new Date(seasonalTheme.christmas.targetDateIso).getTime();
  const christmasEndMs = new Date(seasonalTheme.christmas.christmasDayEndIso).getTime();

  if (nowMs >= christmasEndMs) {
    return {
      status: 'post-christmas',
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  if (nowMs >= targetMs) {
    return {
      status: 'christmas-day',
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  const diffMs = targetMs - nowMs;
  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    status: 'countdown',
    days,
    hours,
    minutes,
    seconds,
  };
}
