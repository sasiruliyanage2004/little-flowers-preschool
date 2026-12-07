import { z } from 'zod';

export const BUSINESS_TIMEZONE = 'Asia/Colombo';
export const THEME_PREFERENCE_STORAGE_KEY = 'lf_theme_preference';
export const DEFAULT_THEME_PREFERENCE: ThemePreference = 'dark';

export type ThemePreference = 'light' | 'dark' | 'system';
export type ResolvedThemeMode = 'light' | 'dark';

export type SeasonId =
  | 'default'
  | 'christmas-2026'
  | 'new-year-2027'
  | 'february-love'
  | 'april-avurudu'
  | 'may-vesak'
  | 'october-childrens-day';

export type CampaignCategory = 'default' | 'christmas' | 'new-year' | 'future';
export type ParticleKind = 'none' | 'snowfall' | 'petals';

const dateStringRegex = /^\d{4}-\d{2}-\d{2}$/;

const localizedTextSchema = z.object({
  en: z.string().min(1),
  si: z.string().min(1),
});

const campaignPaletteVariantSchema = z.object({
  background: z.string().min(4),
  secondaryBackground: z.string().min(4),
  surface: z.string().min(4),
  elevatedSurface: z.string().min(4),
  primary: z.string().min(4),
  secondary: z.string().min(4),
  accent: z.string().min(4),
  text: z.string().min(4),
  mutedText: z.string().min(4),
  border: z.string().min(4),
});

export const seasonalCampaignSchema = z
  .object({
    id: z.enum([
      'default',
      'christmas-2026',
      'new-year-2027',
      'february-love',
      'april-avurudu',
      'may-vesak',
      'october-childrens-day',
    ]),
    category: z.enum(['default', 'christmas', 'new-year', 'future']),
    name: localizedTextSchema,
    enabled: z.boolean(),
    priority: z.number().int().min(0).max(100),
    startDate: z.string().regex(dateStringRegex, 'startDate must be YYYY-MM-DD in Asia/Colombo'),
    endDate: z.string().regex(dateStringRegex, 'endDate must be YYYY-MM-DD in Asia/Colombo'),
    particleKind: z.enum(['none', 'snowfall', 'petals']),
    snowfall: z.object({
      enabled: z.boolean(),
      desktopCount: z.number().int().min(0).max(36),
      mobileCount: z.number().int().min(0).max(18),
    }),
    animations: z.object({
      enabled: z.boolean(),
      heroDecorations: z.boolean(),
      countdownEnabled: z.boolean(),
    }),
    visibility: z.object({
      heroTransformation: z.boolean(),
      seasonalSection: z.boolean(),
      seasonalNavbar: z.boolean(),
      seasonalFooter: z.boolean(),
      admissionsHarmony: z.boolean(),
    }),
    palettes: z.object({
      light: campaignPaletteVariantSchema,
      dark: campaignPaletteVariantSchema,
    }),
    heroContent: z.object({
      badge: localizedTextSchema,
      headlinePart1: localizedTextSchema,
      headlineHighlight: localizedTextSchema,
      fullHeadline: localizedTextSchema,
      supportingText: localizedTextSchema,
      warmNote: localizedTextSchema,
      primaryCta: localizedTextSchema,
      secondaryCta: localizedTextSchema,
    }),
  })
  .refine((data) => data.endDate >= data.startDate, {
    message: 'Campaign endDate must be on or after startDate.',
    path: ['endDate'],
  });

export type SeasonalCampaignConfig = z.infer<typeof seasonalCampaignSchema>;

/**
 * Permanent Default Little Flowers Preschool Brand Configuration.
 * Automatically active whenever no dated seasonal campaign matches the current Asia/Colombo date.
 */
export const DEFAULT_BRAND_CAMPAIGN: SeasonalCampaignConfig = {
  id: 'default',
  category: 'default',
  name: {
    en: 'Little Flowers Permanent Brand Theme',
    si: 'ලිට්ල් ෆ්ලවර්ස් ස්ථිර තේමාව',
  },
  enabled: true,
  priority: 0,
  startDate: '2010-01-01',
  endDate: '2099-12-31',
  particleKind: 'none',
  snowfall: {
    enabled: false,
    desktopCount: 0,
    mobileCount: 0,
  },
  animations: {
    enabled: true,
    heroDecorations: false,
    countdownEnabled: false,
  },
  visibility: {
    heroTransformation: false,
    seasonalSection: false,
    seasonalNavbar: false,
    seasonalFooter: false,
    admissionsHarmony: false,
  },
  palettes: {
    light: {
      background: '#FFF9F1',
      secondaryBackground: '#FFF1E8',
      surface: '#FFFFFF',
      elevatedSurface: '#FFFDF9',
      primary: '#245A42',
      secondary: '#E9A49B',
      accent: '#D6A84B',
      text: '#302F34',
      mutedText: '#706B70',
      border: '#E9DFD4',
    },
    dark: {
      background: '#101F1B',
      secondaryBackground: '#172923',
      surface: '#1E332B',
      elevatedSurface: '#263D34',
      primary: '#91C5A6',
      secondary: '#E6A69D',
      accent: '#E5C174',
      text: '#FFF7EA',
      mutedText: '#C1C9BF',
      border: '#385044',
    },
  },
  heroContent: {
    badge: {
      en: 'LITTLE FLOWERS PRESCHOOL • EST. 2010',
      si: 'ලිට්ල් ෆ්ලවර්ස් පෙර පාසල • EST. 2010',
    },
    headlinePart1: {
      en: 'Little Hearts,',
      si: 'පුංචි හදවත්,',
    },
    headlineHighlight: {
      en: 'Big Dreams.',
      si: 'මහා සිහින.',
    },
    fullHeadline: {
      en: 'Little Hearts, Big Dreams.',
      si: 'පුංචි හදවත්, මහා සිහින.',
    },
    supportingText: {
      en: 'Growing Together with Love, Learning and Happiness.',
      si: 'ආදරය, දැනුම සහ සතුට පිරි ළමා ලොවක්.',
    },
    warmNote: {
      en: 'At Little Flowers Preschool in Makola South, we nurture talents, confidence, and cheerful early learning since 2010.',
      si: '2010 සිට මාකොළ දකුණේ දූ දරුවන්ට සෙනෙහස, ආරක්ෂාව සහ සතුටු පිරි මුල් ළමාවිය අධ්‍යාපනයක් ලබාදෙන ආදරණීය නවාතැන.',
    },
    primaryCta: {
      en: 'Enquire Now',
      si: 'ඇතුළත් කිරීම් විමසන්න',
    },
    secondaryCta: {
      en: 'Discover Our Preschool',
      si: 'අපේ පෙරපාසල හඳුනාගන්න',
    },
  },
};

/**
 * Single Source of Truth for Dated Seasonal Campaigns (Business Timezone: Asia/Colombo).
 *
 * Adding Future Campaigns:
 * To activate a future campaign (e.g. Sinhala & Tamil New Year in April, Vesak in May, Children's Day in October),
 * set `enabled: true`, verify `startDate` & `endDate`, and add its visual section in `seasonalContent.ts`.
 * Overlapping dates resolve cleanly by `priority` (highest wins).
 */
export const seasonalCampaigns: SeasonalCampaignConfig[] = [
  {
    id: 'christmas-2026',
    category: 'christmas',
    name: {
      en: 'Christmas Wonderland 2026',
      si: '2026 නත්තල් අසිරිය',
    },
    enabled: true,
    priority: 10,
    startDate: '2026-12-01',
    endDate: '2026-12-31',
    particleKind: 'snowfall',
    snowfall: {
      enabled: true,
      desktopCount: 16,
      mobileCount: 8,
    },
    animations: {
      enabled: true,
      heroDecorations: true,
      countdownEnabled: true,
    },
    visibility: {
      heroTransformation: true,
      seasonalSection: false,
      seasonalNavbar: true,
      seasonalFooter: true,
      admissionsHarmony: true,
    },
    palettes: {
      light: {
        background: '#FFF9F1',
        secondaryBackground: '#F4F8FB',
        surface: '#FFFFFF',
        elevatedSurface: '#FFFDF9',
        primary: '#123D32',
        secondary: '#8E263B',
        accent: '#D6AD57',
        text: '#302F34',
        mutedText: '#656268',
        border: '#E4D7C5',
      },
      dark: {
        background: '#101F1B',
        secondaryBackground: '#172923',
        surface: '#1E332B',
        elevatedSurface: '#263D34',
        primary: '#91C5A6',
        secondary: '#E6A69D',
        accent: '#E5C174',
        text: '#FFF7EA',
        mutedText: '#C1C9BF',
        border: '#385044',
      },
    },
    heroContent: {
      badge: {
        en: 'Christmas Magic 2026 • Little Flowers • Est. 2010',
        si: '2026 නත්තල් අසිරිය • ලිට්ල් ෆ්ලවර්ස් • EST. 2010',
      },
      headlinePart1: {
        en: 'Christmas Magic',
        si: 'ලිට්ල් ෆ්ලවර්ස් සමඟ',
      },
      headlineHighlight: {
        en: 'at Little Flowers!',
        si: 'නත්තල් අසිරිය!',
      },
      fullHeadline: {
        en: 'Christmas Magic at Little Flowers!',
        si: 'ලිට්ල් ෆ්ලවර්ස් සමඟ නත්තල් අසිරිය!',
      },
      supportingText: {
        en: 'Celebrating love, happiness, friendship and the magic of childhood.',
        si: 'ආදරය, සතුට සහ පුංචි සිනහවන් පිරුණු නත්තලක්!',
      },
      warmNote: {
        en: 'Warm December greetings from our Makola South preschool family — nurturing happy little hearts since 2010 as 2027 admissions open.',
        si: 'ආදරය, සතුට සහ පුංචි සිනහවන් පිරුණු නත්තලක් Little Flowers සමඟ සමරමු! (2027 නවක සිසුන් බඳවා ගැනීම දැන් ඇරඹුණා).',
      },
      primaryCta: {
        en: 'Explore Our Christmas Moments',
        si: 'නත්තල් සතුට ගවේෂණය කරන්න',
      },
      secondaryCta: {
        en: '2027 Admissions Open',
        si: '2027 ඇතුළත් කිරීම්',
      },
    },
  },
  {
    id: 'new-year-2027',
    category: 'new-year',
    name: {
      en: 'Fresh Beginnings — January 2027',
      si: '2027 සුබ නව වසර — නව ඇරඹුම',
    },
    enabled: true,
    priority: 10,
    startDate: '2027-01-01',
    endDate: '2027-01-31',
    particleKind: 'petals',
    snowfall: {
      enabled: false,
      desktopCount: 12,
      mobileCount: 6,
    },
    animations: {
      enabled: true,
      heroDecorations: true,
      countdownEnabled: false,
    },
    visibility: {
      heroTransformation: true,
      seasonalSection: false,
      seasonalNavbar: true,
      seasonalFooter: true,
      admissionsHarmony: true,
    },
    palettes: {
      light: {
        background: '#FFFDF6',
        secondaryBackground: '#F4FAF5',
        surface: '#FFFFFF',
        elevatedSurface: '#FFF7F2',
        primary: '#245A42',
        secondary: '#E9A49B',
        accent: '#D6A84B',
        text: '#302F34',
        mutedText: '#6A676E',
        border: '#DFEAD9',
      },
      dark: {
        background: '#101F1B',
        secondaryBackground: '#162B23',
        surface: '#1E352C',
        elevatedSurface: '#274137',
        primary: '#98CEA8',
        secondary: '#EBB0A7',
        accent: '#E5C174',
        text: '#FFF7EA',
        mutedText: '#C1C9BF',
        border: '#395347',
      },
    },
    heroContent: {
      badge: {
        en: 'Fresh Beginnings 2027 • Little Flowers • Est. 2010',
        si: '2027 නව වසරේ ඇරඹුම • ලිට්ල් ෆ්ලවර්ස් • EST. 2010',
      },
      headlinePart1: {
        en: 'A Fresh New Year,',
        si: 'සතුට, ආදරය සහ නව බලාපොරොත්තු පිරි',
      },
      headlineHighlight: {
        en: 'A Beautiful New Beginning!',
        si: 'සුන්දර නව වසරක් වේවා!',
      },
      fullHeadline: {
        en: 'A Fresh New Year, A Beautiful New Beginning!',
        si: 'සතුට, ආදරය සහ නව බලාපොරොත්තු පිරි සුන්දර නව වසරක් වේවා!',
      },
      supportingText: {
        en: 'Fresh Beginnings at Little Flowers',
        si: 'නව වසරක සුන්දර ආරම්භයක් සමඟ Little Flowers!',
      },
      warmNote: {
        en: 'Welcoming 2027 with bright smiles, creative play, gentle friendships, and joyful growth in our Makola South garden.',
        si: 'නව වසරේ ඉගෙනුම, මිතුදම, නිර්මාණශීලීත්වය සහ සතුට පිරි සුන්දර ළමා ලොවකට පියනගමු.',
      },
      primaryCta: {
        en: 'Explore New Year 2027',
        si: 'නව වසරේ අසිරිය බලන්න',
      },
      secondaryCta: {
        en: 'Enquire for Admissions',
        si: 'ඇතුළත් කිරීම් විමසන්න',
      },
    },
  },
  // --- Future Seasonal Campaign Placeholders (Disabled until explicitly scheduled & configured) ---
  {
    id: 'february-love',
    category: 'future',
    name: {
      en: 'Love & Friendship Month',
      si: 'ආදරය හා මිතුදමේ මාසය',
    },
    enabled: false,
    priority: 8,
    startDate: '2027-02-01',
    endDate: '2027-02-28',
    particleKind: 'petals',
    snowfall: { enabled: false, desktopCount: 10, mobileCount: 5 },
    animations: { enabled: true, heroDecorations: true, countdownEnabled: false },
    visibility: {
      heroTransformation: true,
      seasonalSection: false,
      seasonalNavbar: true,
      seasonalFooter: true,
      admissionsHarmony: false,
    },
    palettes: DEFAULT_BRAND_CAMPAIGN.palettes,
    heroContent: DEFAULT_BRAND_CAMPAIGN.heroContent,
  },
  {
    id: 'april-avurudu',
    category: 'future',
    name: {
      en: 'Sinhala & Tamil New Year',
      si: 'සිංහල හා දෙමළ අලුත් අවුරුදු උළෙල',
    },
    enabled: false,
    priority: 12,
    startDate: '2027-04-01',
    endDate: '2027-04-30',
    particleKind: 'petals',
    snowfall: { enabled: false, desktopCount: 10, mobileCount: 5 },
    animations: { enabled: true, heroDecorations: true, countdownEnabled: false },
    visibility: {
      heroTransformation: true,
      seasonalSection: false,
      seasonalNavbar: true,
      seasonalFooter: true,
      admissionsHarmony: false,
    },
    palettes: DEFAULT_BRAND_CAMPAIGN.palettes,
    heroContent: DEFAULT_BRAND_CAMPAIGN.heroContent,
  },
  {
    id: 'may-vesak',
    category: 'future',
    name: {
      en: 'Vesak Season of Peace & Kindness',
      si: 'වෙසක් සාමය හා කරුණාවේ සමය',
    },
    enabled: false,
    priority: 12,
    startDate: '2027-05-01',
    endDate: '2027-05-31',
    particleKind: 'petals',
    snowfall: { enabled: false, desktopCount: 10, mobileCount: 5 },
    animations: { enabled: true, heroDecorations: true, countdownEnabled: false },
    visibility: {
      heroTransformation: true,
      seasonalSection: false,
      seasonalNavbar: true,
      seasonalFooter: true,
      admissionsHarmony: false,
    },
    palettes: DEFAULT_BRAND_CAMPAIGN.palettes,
    heroContent: DEFAULT_BRAND_CAMPAIGN.heroContent,
  },
  {
    id: 'october-childrens-day',
    category: 'future',
    name: {
      en: 'World Children’s Day Celebration',
      si: 'ලෝක ළමා දින සැමරුම',
    },
    enabled: false,
    priority: 10,
    startDate: '2027-10-01',
    endDate: '2027-10-15',
    particleKind: 'petals',
    snowfall: { enabled: false, desktopCount: 10, mobileCount: 5 },
    animations: { enabled: true, heroDecorations: true, countdownEnabled: false },
    visibility: {
      heroTransformation: true,
      seasonalSection: false,
      seasonalNavbar: true,
      seasonalFooter: true,
      admissionsHarmony: false,
    },
    palettes: DEFAULT_BRAND_CAMPAIGN.palettes,
    heroContent: DEFAULT_BRAND_CAMPAIGN.heroContent,
  },
];

/**
 * Validates seasonal campaign configuration arrays using Zod.
 * Ensures unique IDs and valid YYYY-MM-DD bounds with no broken definitions.
 */
export function validateSeasonalCampaigns(
  campaigns: SeasonalCampaignConfig[] = seasonalCampaigns
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  const seenIds = new Set<string>();

  for (const camp of campaigns) {
    if (seenIds.has(camp.id)) {
      errors.push(`Duplicate seasonal campaign ID: ${camp.id}`);
    }
    seenIds.add(camp.id);

    const parsed = seasonalCampaignSchema.safeParse(camp);
    if (!parsed.success) {
      errors.push(`Campaign "${camp.id}": ${parsed.error.message}`);
    }
  }

  return { valid: errors.length === 0, errors };
}

/**
 * Formats any Date / timestamp / calendar date string strictly in Asia/Colombo timezone ('YYYY-MM-DD').
 * Prevents UTC rollover discrepancies during late-night / early-morning SLST transitions.
 */
export function getColomboDateString(dateInput: Date | number | string = Date.now()): string {
  if (typeof dateInput === 'string' && dateStringRegex.test(dateInput.trim())) {
    return dateInput.trim();
  }

  const parsedDate =
    typeof dateInput === 'string' || typeof dateInput === 'number'
      ? new Date(dateInput)
      : dateInput;

  if (Number.isNaN(parsedDate.getTime())) {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: BUSINESS_TIMEZONE,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date());
  }

  return new Intl.DateTimeFormat('en-CA', {
    timeZone: BUSINESS_TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(parsedDate);
}

/**
 * Computes inclusive duration length in days between two YYYY-MM-DD strings.
 */
function calendarSpanDays(startDate: string, endDate: string): number {
  const start = new Date(`${startDate}T00:00:00Z`).getTime();
  const end = new Date(`${endDate}T00:00:00Z`).getTime();
  return Math.max(1, Math.round((end - start) / 86400000) + 1);
}

/**
 * Resolves the currently active seasonal campaign for a given Asia/Colombo date.
 * Automatically falls back to DEFAULT_BRAND_CAMPAIGN outside campaign windows.
 */
export function resolveActiveCampaign(
  dateInput: Date | number | string = Date.now(),
  campaigns: SeasonalCampaignConfig[] = seasonalCampaigns
): SeasonalCampaignConfig {
  const colomboDate = getColomboDateString(dateInput);

  const matching = campaigns.filter(
    (c) => c.enabled && colomboDate >= c.startDate && colomboDate <= c.endDate
  );

  if (matching.length === 0) {
    return DEFAULT_BRAND_CAMPAIGN;
  }

  if (matching.length === 1) {
    return matching[0];
  }

  // Deterministic conflict resolution rule:
  // 1) Highest explicit priority wins
  // 2) Narrower campaign duration wins over broad fallback campaigns
  // 3) More recent start date wins as tie-breaker
  return [...matching].sort((a, b) => {
    if (b.priority !== a.priority) return b.priority - a.priority;
    const spanDiff = calendarSpanDays(a.startDate, a.endDate) - calendarSpanDays(b.startDate, b.endDate);
    if (spanDiff !== 0) return spanDiff;
    return b.startDate.localeCompare(a.startDate);
  })[0];
}

export function getCampaignById(seasonId: SeasonId): SeasonalCampaignConfig {
  if (seasonId === 'default') return DEFAULT_BRAND_CAMPAIGN;
  return seasonalCampaigns.find((c) => c.id === seasonId) || DEFAULT_BRAND_CAMPAIGN;
}

/**
 * Resolves user appearance preference ('light' | 'dark' | 'system') into a concrete UI mode.
 */
export function resolveAppearanceMode(
  preference: ThemePreference,
  systemPrefersDark: boolean
): ResolvedThemeMode {
  if (preference === 'dark') return 'dark';
  if (preference === 'light') return 'light';
  return systemPrefersDark ? 'dark' : 'light';
}

/**
 * Safely parses stored theme preference from localStorage.
 * Defaults first-time visitors and corrupt values to Dark Mode ('dark').
 */
export function parseSavedThemePreference(raw: unknown): ThemePreference {
  if (raw === 'light' || raw === 'dark' || raw === 'system') {
    return raw;
  }
  return DEFAULT_THEME_PREFERENCE;
}

/**
 * Determines whether seasonal ambient motion/particles should render.
 */
export function shouldRenderSeasonalMotion(
  prefersReducedMotion: boolean,
  animationEnabled: boolean
): boolean {
  return !prefersReducedMotion && animationEnabled;
}
