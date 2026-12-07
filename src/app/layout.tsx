import type { Metadata, Viewport } from 'next';
import { Outfit, Nunito, Noto_Sans_Sinhala } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/context/ThemeContext';
import { LanguageProvider } from '@/context/LanguageContext';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { SeasonalOverlayEffect } from '@/components/christmas/SnowfallEffect';
import { DevThemePreviewBar } from '@/components/dev/DevThemePreviewBar';
import {
  DEFAULT_THEME_PREFERENCE,
  resolveActiveCampaign,
  seasonalCampaigns,
  THEME_PREFERENCE_STORAGE_KEY,
} from '@/config/seasonalCampaigns';

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
});

const nunito = Nunito({
  subsets: ['latin'],
  variable: '--font-nunito',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700', '800'],
});

const notoSinhala = Noto_Sans_Sinhala({
  subsets: ['sinhala'],
  variable: '--font-noto-sinhala',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FFF9F1' },
    { media: '(prefers-color-scheme: dark)', color: '#101F1B' },
  ],
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://little-flowers-preschool.vercel.app'),
  title: {
    default: 'Little Flowers Preschool | Makola, Sri Lanka (Est. 2010)',
    template: '%s | Little Flowers Preschool',
  },
  description:
    'Established in 2010, Little Flowers Preschool in Makola South provides a loving, cheerful, safe, and nurturing early learning sanctuary for young children. Under the leadership of Mrs. Indrani Wettasinghe.',
  keywords: [
    'Little Flowers Preschool',
    'Little Flowers Pre School Makola',
    'Preschool Makola Sri Lanka',
    'Early Childhood Education Sri Lanka',
    'Montessori Makola',
    'ලිට්ල් ෆ්ලවර්ස් පෙර පාසල',
    'මාකොළ පෙරපාසල්',
    'Kindergarten Sri Lanka',
    'Indrani Wettasinghe preschool',
  ],
  authors: [{ name: 'Little Flowers Preschool' }],
  creator: 'Little Flowers Preschool',
  openGraph: {
    title: 'Little Flowers Preschool | Little Hearts, Big Dreams',
    description:
      'Growing together with love, learning and happiness since 2010 in Makola, Sri Lanka.',
    url: 'https://little-flowers-preschool.vercel.app',
    siteName: 'Little Flowers Preschool',
    images: [
      {
        url: '/images/hero-running-children.jpg',
        width: 1920,
        height: 1080,
        alt: 'Little Flowers Preschool children running happily together across courtyard',
      },
    ],
    locale: 'en_LK',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Little Flowers Preschool | Makola, Sri Lanka (Est. 2010)',
    description:
      'Growing together with love, learning and happiness since 2010 in Makola South under the guidance of Mrs. Indrani Wettasinghe.',
    images: ['/images/hero-running-children.jpg'],
  },
  alternates: {
    canonical: 'https://little-flowers-preschool.vercel.app',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
      { url: '/favicon-16x16.png', type: 'image/png', sizes: '16x16' },
      { url: '/images/icon-192.png', type: 'image/png', sizes: '192x192' },
      { url: '/images/little-flowers-logo-badge.png', type: 'image/png', sizes: '512x512' },
    ],
    shortcut: '/favicon-32x32.png',
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
      { url: '/images/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
  },
};

const ACTIVE_CAMPAIGN_RANGES_JSON = JSON.stringify(
  seasonalCampaigns
    .filter((c) => c.enabled)
    .map((c) => ({ id: c.id, s: c.startDate, e: c.endDate, p: c.priority }))
);

/**
 * Synchronous bootstrap script injected into <head> to prevent theme & seasonal flash (FOUC).
 * Derives campaign windows directly from the single source of truth `seasonalCampaigns`.
 */
const THEME_BOOTSTRAP_SCRIPT = `
(function() {
  try {
    var raw = localStorage.getItem('${THEME_PREFERENCE_STORAGE_KEY}');
    var pref = (raw === 'light' || raw === 'dark' || raw === 'system') ? raw : '${DEFAULT_THEME_PREFERENCE}';
    var sysDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    var mode = pref === 'dark' ? 'dark' : (pref === 'light' ? 'light' : (sysDark ? 'dark' : 'light'));
    var root = document.documentElement;
    root.classList.toggle('dark', mode === 'dark');
    root.dataset.themeMode = mode;
    root.style.colorScheme = mode;
    var colombo = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Colombo', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
    var list = ${ACTIVE_CAMPAIGN_RANGES_JSON};
    var season = 'default';
    var bestP = -1;
    for (var i = 0; i < list.length; i++) {
      var item = list[i];
      if (colombo >= item.s && colombo <= item.e && item.p > bestP) {
        bestP = item.p;
        season = item.id;
      }
    }
    root.dataset.season = season;
  } catch (e) {}
})();
`.trim();

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const ssrCampaign = resolveActiveCampaign();
  const isDev = process.env.NODE_ENV === 'development';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': ['Preschool', 'EducationalOrganization', 'ChildCare'],
    name: 'Little Flowers Preschool',
    alternateName: 'ලිට්ල් ෆ්ලවර්ස් පෙර පාසල',
    description:
      'Established in 2010 in Makola South, Sri Lanka. Nurturing young minds through holistic play, love, and early childhood education under the leadership of Mrs. Indrani Wettasinghe.',
    foundingDate: '2010',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '96/2 Makola South',
      addressLocality: 'Makola',
      postalCode: '11640',
      addressCountry: 'LK',
    },
    telephone: '+94719606126',
    url: 'https://little-flowers-preschool.vercel.app',
    image: 'https://little-flowers-preschool.vercel.app/images/hero-running-children.jpg',
    sameAs: [
      'https://youtube.com/@littleflowerspreschool3677',
      'https://share.google/v0ygYpIB2YPst12Nd',
    ],
    employee: {
      '@type': 'Person',
      name: 'Indrani Wettasinghe',
      jobTitle: 'Principal & Early Childhood Educator',
    },
  };

  return (
    <html
      lang="en"
      data-theme-mode="dark"
      data-season={ssrCampaign.id}
      suppressHydrationWarning
      className={`dark ${outfit.variable} ${nunito.variable} ${notoSinhala.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOTSTRAP_SCRIPT }} />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-body text-fg bg-canvas min-h-screen flex flex-col antialiased">
        <ThemeProvider>
          <LanguageProvider>
            <SeasonalOverlayEffect />
            <Navbar />
            <main className="flex-grow">{children}</main>
            <Footer />
            {isDev && <DevThemePreviewBar />}
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
