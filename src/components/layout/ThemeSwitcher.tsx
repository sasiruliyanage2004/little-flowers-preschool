'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Sun, Moon, Monitor, Check, ChevronDown } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { useLanguage } from '@/context/LanguageContext';
import { ThemePreference } from '@/config/seasonalCampaigns';

interface ThemeSwitcherProps {
  variant?: 'dropdown' | 'segmented';
  isHeroTransparent?: boolean;
  className?: string;
}

export const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({
  variant = 'dropdown',
  isHeroTransparent = false,
  className = '',
}) => {
  const { preference, resolvedMode, setPreference } = useTheme();
  const { isSinhala } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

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
    if (!isOpen) return;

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
  }, [isOpen]);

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
