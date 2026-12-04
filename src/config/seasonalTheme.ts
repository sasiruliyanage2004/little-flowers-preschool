import {
  DEFAULT_BRAND_CAMPAIGN,
  SeasonalCampaignConfig,
  resolveActiveCampaign,
  getColomboDateString,
  validateSeasonalCampaigns,
  seasonalCampaigns,
} from './seasonalCampaigns';

export type ChristmasCountdownStatus = 'countdown' | 'christmas-day' | 'post-christmas';

export interface ChristmasCountdownSnapshot {
  status: ChristmasCountdownStatus;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export const CHRISTMAS_2026_TARGET_ISO = '2026-12-25T00:00:00+05:30';
export const CHRISTMAS_2026_END_ISO = '2026-12-26T00:00:00+05:30';

/**
 * Returns the active campaign according to Asia/Colombo date unless overridden explicitly in dev mode.
 */
export function getActiveSeasonalCampaign(dateInput?: Date | number | string): SeasonalCampaignConfig {
  return resolveActiveCampaign(dateInput);
}

export function isChristmasActive(dateInput?: Date | number | string): boolean {
  return resolveActiveCampaign(dateInput).id === 'christmas-2026';
}

export function isNewYearActive(dateInput?: Date | number | string): boolean {
  return resolveActiveCampaign(dateInput).id === 'new-year-2027';
}

export function isFeatureEnabled(
  feature: 'decorations' | 'snowfall' | 'countdown' | 'heroTransformation' | 'christmasSection' | 'christmasNavbar' | 'christmasFooter' | 'admissionsHarmony',
  campaign: SeasonalCampaignConfig = resolveActiveCampaign()
): boolean {
  if (campaign.id === 'default') return false;
  switch (feature) {
    case 'decorations':
      return campaign.animations.heroDecorations;
    case 'snowfall':
      return campaign.snowfall.enabled;
    case 'countdown':
      return campaign.animations.countdownEnabled;
    case 'heroTransformation':
      return campaign.visibility.heroTransformation;
    case 'christmasSection':
      return campaign.id === 'christmas-2026' && campaign.visibility.seasonalSection;
    case 'christmasNavbar':
      return campaign.visibility.seasonalNavbar;
    case 'christmasFooter':
      return campaign.visibility.seasonalFooter;
    case 'admissionsHarmony':
      return campaign.visibility.admissionsHarmony;
    default:
      return false;
  }
}

/**
 * Legacy-compatible config facade backed directly by the automatic date-driven seasonal engine.
 */
export const seasonalTheme = {
  get activeSeason() {
    return resolveActiveCampaign().id;
  },
  get todayColombo() {
    return getColomboDateString();
  },
  validation: validateSeasonalCampaigns(seasonalCampaigns),
  defaultBrand: DEFAULT_BRAND_CAMPAIGN,
};

/**
 * Computes an accurate countdown to 25 December 2026 in Sri Lanka Standard Time (UTC+05:30).
 * Automatically halts countdown and transitions to celebratory greetings on & after 25 December.
 */
export function getSriLankaChristmasCountdown(nowMs: number = Date.now()): ChristmasCountdownSnapshot {
  const targetMs = new Date(CHRISTMAS_2026_TARGET_ISO).getTime();
  const christmasEndMs = new Date(CHRISTMAS_2026_END_ISO).getTime();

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
