'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X, Phone, HeartHandshake } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { LanguageSwitcher } from './LanguageSwitcher';
import { ThemeSwitcher } from './ThemeSwitcher';
import { useLanguage } from '@/context/LanguageContext';
import { useTheme } from '@/context/ThemeContext';
import { schoolInfo } from '@/data/siteContent';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { t, isSinhala } = useLanguage();
  const { activeSeason, activeCampaign } = useTheme();
  const prefersReducedMotion = useReducedMotion();

  const isChristmas = activeSeason === 'christmas-2026' && activeCampaign.visibility.seasonalNavbar;
  const isNewYear = activeSeason === 'new-year-2027' && activeCampaign.visibility.seasonalNavbar;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const isHeroTransparent = pathname === '/' && !isScrolled;

  const navLinks = [
    { href: '/', label: t.nav.home },
    { href: '/about', label: t.nav.about },
    { href: '/learning', label: t.nav.learning },
    { href: '/gallery', label: t.nav.gallery },
    { href: '/admissions', label: t.nav.admissions },
    { href: '/contact', label: t.nav.contact },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-canvas/95 backdrop-blur-md py-3 shadow-sm border-b border-line'
          : isHeroTransparent
          ? `${
              isChristmas
                ? 'bg-gradient-to-b from-xmas-forest-deep/85 via-xmas-forest/40 to-transparent'
                : isNewYear
                ? 'bg-gradient-to-b from-[#132E22]/85 via-[#1C4231]/40 to-transparent'
                : 'bg-gradient-to-b from-black/75 via-black/35 to-transparent'
            } py-4 md:py-5 border-b-0`
          : 'bg-canvas/95 backdrop-blur-sm py-4 md:py-5 border-b border-line'
      }`}
    >
      {/* Season-Specific Top Ribbon */}
      {isChristmas && (
        <div
          className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-xmas-forest via-xmas-gold to-xmas-burgundy pointer-events-none"
          aria-hidden="true"
        />
      )}
      {isNewYear && (
        <div
          className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#245A42] via-[#D6A84B] to-[#E9A49B] pointer-events-none"
          aria-hidden="true"
        />
      )}

      <div className="max-w-7xl mx-auto px-2.5 sm:px-5 lg:px-6 xl:px-8">
        <div className="flex items-center justify-between gap-1.5 sm:gap-2">
          {/* Logo */}
          <div className="shrink-0">
            <Logo size="md" isWhite={isHeroTransparent} />
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 min-w-0" aria-label="Primary navigation">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative whitespace-nowrap py-1.5 xl:py-2 rounded-full transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent ${
                    isSinhala
                      ? 'font-sinhala font-medium px-2 xl:px-2.5 text-[12px] xl:text-[13px]'
                      : 'font-heading font-medium px-2.5 xl:px-3 text-xs xl:text-sm'
                  } ${
                    isActive
                      ? 'text-white font-bold'
                      : isHeroTransparent
                      ? 'text-white/90 hover:text-white hover:bg-white/15'
                      : 'text-fg-secondary hover:text-fg hover:bg-surface'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId={prefersReducedMotion ? undefined : 'navbar-active-pill'}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-brand-cta shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions: Language + 1-Touch Animated Theme Toggle + Call + Enquire */}
          <div className="hidden lg:flex items-center gap-1.5 xl:gap-2 shrink-0">
            <LanguageSwitcher />
            <ThemeSwitcher variant="toggle" isHeroTransparent={isHeroTransparent} />

            <a
              href={`tel:${schoolInfo.contact.phone}`}
              className={`p-2 xl:p-2.5 rounded-full border shadow-sm transition-transform duration-200 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent shrink-0 ${
                isHeroTransparent
                  ? 'bg-white/15 text-white hover:bg-white/25 border-white/25'
                  : 'bg-surface text-fg hover:text-brand-cta border-line'
              }`}
              aria-label="Call Little Flowers Preschool"
              title={schoolInfo.contact.phoneDisplay}
            >
              <Phone
                className={`w-4 h-4 ${
                  isHeroTransparent ? 'text-yellow-sunshine' : 'text-brand-cta'
                }`}
              />
            </a>

            <Link
              href="/admissions"
              className={`whitespace-nowrap inline-flex items-center gap-1.5 xl:gap-2 px-3 xl:px-4 py-2 xl:py-2.5 rounded-full bg-brand-cta hover:bg-brand-cta-hover text-white ${
                isSinhala
                  ? 'font-sinhala font-bold text-[12px] xl:text-[13px]'
                  : 'font-heading font-bold text-xs xl:text-sm'
              } shadow-md hover:shadow-lg transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent`}
            >
              <HeartHandshake className="w-4 h-4 shrink-0" />
              <span>{t.nav.enquireNow}</span>
            </Link>
          </div>

          {/* Mobile & Tablet Bar Controls (Below lg / 1024px) */}
          <div className="flex items-center gap-1 sm:gap-2 lg:hidden shrink-0">
            <LanguageSwitcher />
            <ThemeSwitcher
              variant="toggle"
              isHeroTransparent={isHeroTransparent}
            />

            <a
              href={`tel:${schoolInfo.contact.phone}`}
              className={`hidden sm:inline-flex p-2 rounded-full border shadow-sm transition-transform duration-200 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent ${
                isHeroTransparent
                  ? 'bg-white/15 text-white hover:bg-white/25 border-white/25'
                  : 'bg-surface text-fg hover:text-brand-cta border-line'
              }`}
              aria-label="Call Little Flowers Preschool"
              title={schoolInfo.contact.phoneDisplay}
            >
              <Phone
                className={`w-4 h-4 ${
                  isHeroTransparent ? 'text-yellow-sunshine' : 'text-brand-cta'
                }`}
              />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-2xl border shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent min-w-[42px] min-h-[42px] flex items-center justify-center ${
                isHeroTransparent
                  ? 'bg-white/15 text-white border-white/25'
                  : 'bg-surface text-fg border-line'
              }`}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 text-brand-cta" />
              ) : (
                <Menu className={`w-5 h-5 ${isHeroTransparent ? 'text-white' : 'text-fg'}`} />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            className="lg:hidden absolute inset-x-0 top-full z-50 bg-surface/98 backdrop-blur-xl border-b border-line shadow-xl p-5 sm:p-6 max-h-[calc(100svh-4.5rem)] overflow-y-auto"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-4 py-3 rounded-2xl text-base min-h-[44px] flex items-center ${
                      isSinhala ? 'font-sinhala font-semibold' : 'font-heading font-semibold'
                    } transition-colors ${
                      isActive
                        ? 'bg-brand-cta text-white shadow-sm'
                        : 'text-fg hover:bg-canvas-alt hover:text-brand-cta'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}

              {/* Full Accessible Segmented Theme Selector on Mobile */}
              <div className="pt-3 mt-2 border-t border-line">
                <span className="block text-[11px] font-heading font-bold uppercase tracking-wider text-fg-muted mb-2">
                  {isSinhala ? 'වෙබ් අඩවි තේමාව' : 'Theme Preference'}
                </span>
                <ThemeSwitcher variant="segmented" />
              </div>

              <div className="pt-4 mt-2 border-t border-line flex flex-col gap-3">
                <Link
                  href="/admissions"
                  className={`w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-brand-cta hover:bg-brand-cta-hover text-white ${
                    isSinhala ? 'font-sinhala font-bold' : 'font-heading font-bold'
                  } shadow-md min-h-[44px]`}
                >
                  <HeartHandshake className="w-5 h-5" />
                  <span>{t.nav.enquireNow}</span>
                </Link>

                <a
                  href={`tel:${schoolInfo.contact.phone}`}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-canvas-alt text-fg font-heading font-semibold border border-line shadow-sm min-h-[44px]"
                >
                  <Phone className="w-4 h-4 text-brand-cta" />
                  <span>{schoolInfo.contact.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
