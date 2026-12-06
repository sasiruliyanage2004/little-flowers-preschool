'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Globe } from 'lucide-react';

interface LanguageSwitcherProps {
  className?: string;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ className = '' }) => {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      className={`inline-flex items-center bg-surface/90 backdrop-blur-md p-0.5 sm:p-1 rounded-full border border-line shadow-sm ${className}`}
      role="group"
      aria-label="Language selection"
    >
      <div className="pl-1.5 sm:pl-2 pr-1 text-fg-muted hidden sm:block">
        <Globe className="w-3.5 h-3.5" />
      </div>

      <button
        type="button"
        onClick={() => setLanguage('en')}
        className={`px-1.5 sm:px-2.5 py-1 text-[11px] sm:text-xs font-heading font-semibold rounded-full transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent ${
          language === 'en'
            ? 'bg-brand-cta text-white shadow-sm'
            : 'text-fg-secondary hover:text-fg hover:bg-canvas-alt'
        }`}
        aria-pressed={language === 'en'}
      >
        EN
      </button>

      <button
        type="button"
        onClick={() => setLanguage('si')}
        className={`px-1.5 sm:px-2.5 py-1 text-[11px] sm:text-xs font-sinhala font-medium rounded-full transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent ${
          language === 'si'
            ? 'bg-brand-cta text-white shadow-sm'
            : 'text-fg-secondary hover:text-fg hover:bg-canvas-alt'
        }`}
        aria-pressed={language === 'si'}
      >
        සිංහල
      </button>
    </div>
  );
};
