'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useTheme } from '@/context/ThemeContext';
import { GoldStarSvg } from '@/components/christmas/ChristmasIllustrations';
import { PastelButterflySvg } from '@/components/christmas/NewYearIllustrations';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showEst?: boolean;
  isWhite?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  size = 'md',
  showEst = true,
  isWhite = false,
}) => {
  const { activeSeason, activeCampaign } = useTheme();
  const isChristmas = activeSeason === 'christmas-2026' && activeCampaign.animations.heroDecorations;
  const isNewYear = activeSeason === 'new-year-2027' && activeCampaign.animations.heroDecorations;

  const iconSizes = {
    sm: 'w-8 h-8',
    md: 'w-8 h-8 sm:w-10 sm:h-10 md:w-11 md:h-11',
    lg: 'w-14 h-14 md:w-16 md:h-16',
  };

  const imagePixelSizes = {
    sm: 32,
    md: 44,
    lg: 64,
  };

  const textSizes = {
    sm: 'text-sm sm:text-base font-extrabold',
    md: 'text-sm sm:text-lg md:text-xl font-extrabold',
    lg: 'text-2xl md:text-3xl font-extrabold',
  };

  const subTextSizes = {
    sm: 'text-[9px]',
    md: 'text-[9px] sm:text-[10px] tracking-wider',
    lg: 'text-xs tracking-widest',
  };

  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2 sm:gap-3 group select-none transition-transform duration-200 active:scale-95 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent rounded-full ${className}`}
      aria-label="Little Flowers Preschool Homepage"
    >
      {/* Official School Emblem Badge with season-appropriate subtle pin */}
      <div className="relative flex-shrink-0">
        <div
          className={`relative ${iconSizes[size]} rounded-full overflow-hidden shadow-sm ring-2 ${
            isChristmas || isNewYear
              ? isWhite
                ? 'ring-xmas-gold/90 shadow-md'
                : 'ring-brand-accent/80 group-hover:ring-brand-cta shadow-sm'
              : isWhite
              ? 'ring-white/80 shadow-md'
              : 'ring-brand-secondary/70 group-hover:ring-brand shadow-sm'
          } transition-all duration-300 group-hover:scale-105 bg-[#C3986B]`}
        >
          <Image
            src="/images/little-flowers-logo-badge.png"
            alt="Little Flowers Preschool Official Logo Emblem"
            width={imagePixelSizes[size]}
            height={imagePixelSizes[size]}
            priority
            className="w-full h-full object-cover"
          />
        </div>
        {isChristmas && (
          <span className="absolute -top-1 -right-1 drop-shadow-sm pointer-events-none" aria-hidden="true">
            <GoldStarSvg size={size === 'lg' ? 18 : 13} color="#D6AD57" />
          </span>
        )}
        {isNewYear && (
          <span className="absolute -top-1 -right-1 drop-shadow-sm pointer-events-none" aria-hidden="true">
            <PastelButterflySvg size={size === 'lg' ? 18 : 14} />
          </span>
        )}
      </div>

      {/* Brand Typographic Wordmark */}
      <div className="flex flex-col leading-tight">
        <span
          className={`font-heading tracking-tight transition-colors duration-200 ${
            isWhite ? 'text-white' : 'text-fg group-hover:text-brand-cta'
          } ${textSizes[size]}`}
        >
          Little Flowers
        </span>
        <div className="flex items-center gap-1.5 font-bold uppercase">
          <span
            className={`${
              isWhite
                ? 'text-yellow-sunshine/95'
                : 'text-brand-accent-text'
            } ${subTextSizes[size]}`}
          >
            Preschool
          </span>
          {showEst && (
            <>
              <span
                className={`hidden xs:inline-block w-1 h-1 rounded-full ${
                  isWhite ? 'bg-white/50' : 'bg-fg-muted/40'
                }`}
              />
              <span
                className={`hidden sm:inline font-semibold ${
                  isWhite ? 'text-white/75' : 'text-fg-muted'
                } ${subTextSizes[size]}`}
              >
                Est. 2010
              </span>
            </>
          )}
        </div>
      </div>
    </Link>
  );
};
