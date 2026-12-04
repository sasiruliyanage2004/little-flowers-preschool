'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Sun, Moon, Monitor, Check, ChevronDown, Sparkles } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useTheme } from '@/context/ThemeContext';
import { useLanguage } from '@/context/LanguageContext';
import { ThemePreference } from '@/config/seasonalCampaigns';

interface ThemeSwitcherProps {
  variant?: 'toggle' | 'dropdown' | 'segmented';
  isHeroTransparent?: boolean;
  className?: string;
}

export const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({
  variant = 'toggle',
  isHeroTransparent = false,
  className = '',
}) => {
  const { preference, resolvedMode, isDark, setPreference, activeSeason } = useTheme();
  const { isSinhala } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const isChristmas = activeSeason === 'christmas-2026';
  const isNewYear = activeSeason === 'new-year-2027';

  const options: {
    id: ThemePreference;
    label: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'light',
      label: isSinhala ? 'ආලෝක' : 'Light',
      icon: <Sun className="w-4 h-4" />,
    },
    {
      id: 'dark',
      label: isSinhala ? 'අඳුරු' : 'Dark',
      icon: <Moon className="w-4 h-4" />,
    },
    {
      id: 'system',
      label: isSinhala ? 'පද්ධති' : 'System',
      icon: <Monitor className="w-4 h-4" />,
    },
  ];

  const activeOption = options.find((opt) => opt.id === preference) || options[2];

  useEffect(() => {
    if (variant !== 'dropdown' || !isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [variant, isOpen]);

  const handleOneTouchToggle = () => {
    setPreference(isDark ? 'light' : 'dark');
  };

  // 1. Seamless 1-Touch Animated Track Toggle (Default in Header)
  if (variant === 'toggle') {
    const labelText = isDark
      ? isSinhala
        ? 'ආලෝක තේමාවට මාරු කරන්න'
        : 'Switch to Light Mode'
      : isSinhala
      ? 'අඳුරු තේමාවට මාරු කරන්න'
      : 'Switch to Dark Mode';

    const trackStyle = isDark
      ? isChristmas
        ? 'bg-gradient-to-r from-[#0B2921] via-[#123D32] to-[#1E332B] border-[#D6AD57]/60 shadow-[inset_0_1px_4px_rgba(0,0,0,0.45)]'
        : isNewYear
        ? 'bg-gradient-to-r from-[#101F1B] via-[#1B382D] to-[#245A42] border-[#D6A84B]/55 shadow-[inset_0_1px_4px_rgba(0,0,0,0.45)]'
        : 'bg-gradient-to-r from-[#101F1B] via-[#1E332B] to-[#263D34] border-[#91C5A6]/45 shadow-[inset_0_1px_4px_rgba(0,0,0,0.4)]'
      : isHeroTransparent
      ? 'bg-gradient-to-r from-[#FFE8A3]/90 via-[#FFF9F1]/95 to-[#DCEFFA]/95 border-white/60 shadow-md'
      : 'bg-gradient-to-r from-[#FFF1E8] via-[#FFE8A3]/45 to-[#DCEFFA]/75 border-line shadow-[inset_0_1px_3px_rgba(48,47,52,0.08)]';

    return (
      <button
        type="button"
        role="switch"
        aria-checked={isDark}
        aria-label={labelText}
        title={labelText}
        onClick={handleOneTouchToggle}
        className={`relative inline-flex items-center w-[58px] sm:w-[68px] h-[34px] sm:h-[38px] p-1 rounded-full border cursor-pointer select-none transition-all duration-300 active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent shrink-0 ${
          isDark ? 'justify-end' : 'justify-start'
        } ${trackStyle} ${className}`}
      >
        {/* Subtle Track Ambient Scenic Elements (Visible Opposite the Sliding Thumb) */}
        <span
          className="absolute inset-0 pointer-events-none flex items-center justify-between px-2 overflow-hidden rounded-full"
          aria-hidden="true"
        >
          {/* Left Stars / Glow (Visible when knob slides right in Dark Mode) */}
          <span
            className={`flex items-center gap-0.5 transition-all duration-300 ${
              isDark ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
            }`}
          >
            <Sparkles className="w-3 h-3 text-[#FFE69C]" />
            <span className="w-1 h-1 rounded-full bg-white/80" />
          </span>

          {/* Right Day Clouds / Warm Dot (Visible when knob is left in Light Mode) */}
          <span
            className={`flex items-center gap-0.5 transition-all duration-300 ${
              isDark ? 'opacity-0 scale-50' : 'opacity-85 scale-100'
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#E9A49B]" />
            <span className="w-2.5 h-1.5 rounded-full bg-[#245A42]/35" />
          </span>
        </span>

        {/* Animated Spring-Physics Sliding Thumb */}
        <motion.span
          layout
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { type: 'spring', stiffness: 520, damping: 30, mass: 0.85 }
          }
          className={`relative z-10 w-[24px] h-[24px] sm:w-[28px] sm:h-[28px] rounded-full flex items-center justify-center shadow-md ${
            isDark
              ? 'bg-gradient-to-br from-[#FFF7EA] via-[#FFE69C] to-[#D6AD57] text-[#101F1B] ring-1 ring-white/50'
              : isChristmas
              ? 'bg-gradient-to-br from-[#FFD66B] to-[#D6AD57] text-[#6E1B2C] ring-1 ring-[#8E263B]/20'
              : 'bg-gradient-to-br from-[#FFD66B] to-[#D6A84B] text-[#245A42] ring-1 ring-white/70'
          }`}
        >
          <AnimatePresence mode="wait" initial={false}>
            {isDark ? (
              <motion.span
                key="moon-icon"
                initial={prefersReducedMotion ? false : { rotate: -70, scale: 0.5, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                exit={prefersReducedMotion ? undefined : { rotate: 70, scale: 0.5, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="flex items-center justify-center"
              >
                <Moon className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current" />
              </motion.span>
            ) : (
              <motion.span
                key="sun-icon"
                initial={prefersReducedMotion ? false : { rotate: 75, scale: 0.5, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                exit={prefersReducedMotion ? undefined : { rotate: -75, scale: 0.5, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="flex items-center justify-center"
              >
                <Sun className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current" />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.span>
      </button>
    );
  }

  // 2. Full 3-Way Segmented Selector (Used in Mobile Drawer for explicit Light / Dark / System)
  if (variant === 'segmented') {
    return (
      <div
        role="radiogroup"
        aria-label={isSinhala ? 'තේමා මාදිලිය තෝරන්න' : 'Select appearance theme'}
        className={`grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-surface-elevated border border-line ${className}`}
      >
        {options.map((opt) => {
          const isSelected = preference === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => setPreference(opt.id)}
              className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold transition-all min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent ${
                isSelected
                  ? 'bg-brand-cta text-white shadow-sm'
                  : 'text-fg-secondary hover:text-fg hover:bg-surface'
              } ${isSinhala ? 'font-sinhala' : 'font-heading'}`}
            >
              {opt.icon}
              <span>{opt.label}</span>
            </button>
          );
        })}
      </div>
    );
  }

  // 3. Accessible 3-Way Dropdown Fallback (optional)
  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-label={
          isSinhala
            ? `තේමාව: ${activeOption.label}`
            : `Theme appearance: ${activeOption.label} (currently ${resolvedMode})`
        }
        title={isSinhala ? `තේමාව: ${activeOption.label}` : `Theme: ${activeOption.label}`}
        className={`inline-flex items-center gap-1.5 px-2.5 py-2 rounded-full border shadow-sm transition-all duration-200 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent min-h-[40px] ${
          isHeroTransparent
            ? 'bg-white/15 text-white hover:bg-white/25 border-white/30 backdrop-blur-md'
            : 'bg-surface/90 text-fg hover:text-brand border-line'
        }`}
      >
        <span className={isHeroTransparent ? 'text-yellow-sunshine' : 'text-brand-accent-text'}>
          {preference === 'system' ? (
            <Monitor className="w-4 h-4" />
          ) : resolvedMode === 'dark' ? (
            <Moon className="w-4 h-4" />
          ) : (
            <Sun className="w-4 h-4" />
          )}
        </span>
        <ChevronDown
          className={`w-3 h-3 opacity-75 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div
          role="menu"
          aria-label={isSinhala ? 'තේමා විකල්ප' : 'Appearance options'}
          className="absolute right-0 mt-2 w-44 rounded-2xl bg-surface border border-line shadow-xl py-1.5 z-50 backdrop-blur-md"
        >
          <div className="px-3 py-1.5 text-[10px] font-heading font-bold uppercase tracking-wider text-fg-muted border-b border-line/70">
            {isSinhala ? 'තේමාව' : 'Appearance'}
          </div>
          {options.map((opt) => {
            const isSelected = preference === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="menuitemradio"
                aria-checked={isSelected}
                onClick={() => {
                  setPreference(opt.id);
                  setIsOpen(false);
                }}
                className={`w-full px-3.5 py-2.5 text-left text-xs flex items-center justify-between transition-colors min-h-[40px] focus:outline-none focus-visible:bg-canvas-alt ${
                  isSelected
                    ? 'text-brand font-bold bg-canvas-alt/80'
                    : 'text-fg-secondary hover:bg-canvas-alt/50 hover:text-fg'
                } ${isSinhala ? 'font-sinhala' : 'font-heading'}`}
              >
                <span className="inline-flex items-center gap-2.5">
                  <span className={isSelected ? 'text-brand-accent-text' : 'text-fg-muted'}>
                    {opt.icon}
                  </span>
                  <span>{opt.label}</span>
                </span>
                {isSelected && <Check className="w-3.5 h-3.5 text-brand" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
