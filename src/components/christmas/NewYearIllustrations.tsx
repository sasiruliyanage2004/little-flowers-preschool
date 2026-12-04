import React from 'react';

interface DecoProps {
  className?: string;
  size?: number;
}

export const PastelButterflySvg: React.FC<DecoProps & { wingColor?: string; accentColor?: string }> = ({
  className = '',
  size = 28,
  wingColor = '#E9A49B',
  accentColor = '#D6A84B',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`inline-block ${className}`}
    aria-hidden="true"
  >
    {/* Upper Wings */}
    <path
      d="M17.5 16.5C12.5 8 4 8.5 5 16C5.6 20 12 20.5 17.5 18.5Z"
      fill={wingColor}
      fillOpacity="0.92"
    />
    <path
      d="M18.5 16.5C23.5 8 32 8.5 31 16C30.4 20 24 20.5 18.5 18.5Z"
      fill={wingColor}
      fillOpacity="0.92"
    />
    {/* Lower Wings */}
    <path
      d="M17.5 18.8C13 20.5 8.5 23.5 10.5 27C12.5 30.2 16.5 26 17.5 20.5Z"
      fill={accentColor}
      fillOpacity="0.82"
    />
    <path
      d="M18.5 18.8C23 20.5 27.5 23.5 25.5 27C23.5 30.2 19.5 26 18.5 20.5Z"
      fill={accentColor}
      fillOpacity="0.82"
    />
    {/* Body & Antennae */}
    <rect x="17" y="13" width="2" height="11" rx="1" fill="#245A42" />
    <path d="M17.5 13C16 10 14.5 9.5 13.5 9.8" stroke="#245A42" strokeWidth="1.3" strokeLinecap="round" />
    <path d="M18.5 13C20 10 21.5 9.5 22.5 9.8" stroke="#245A42" strokeWidth="1.3" strokeLinecap="round" />
    <circle cx="11" cy="14" r="1.5" fill="#FFF9F1" fillOpacity="0.8" />
    <circle cx="25" cy="14" r="1.5" fill="#FFF9F1" fillOpacity="0.8" />
  </svg>
);

export const BlossomBranchCorner: React.FC<{
  side?: 'left' | 'right';
  className?: string;
}> = ({ side = 'left', className = '' }) => (
  <svg
    viewBox="0 0 180 140"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none select-none ${side === 'right' ? '-scale-x-100' : ''} ${className}`}
    aria-hidden="true"
  >
    {/* Fresh Mint Leaves */}
    <path d="M-4 14C34 16 74 34 102 62C64 52 28 38 -4 28Z" fill="#8EC6A0" />
    <path d="M18 -4C52 14 90 18 130 16C94 34 56 36 16 20Z" fill="#CBE8D5" />
    <path d="M-2 38C20 62 36 92 44 124C22 100 8 74 -2 50Z" fill="#245A42" fillOpacity="0.72" />

    {/* Storybook Blossoms */}
    <g transform="translate(58, 34)">
      <circle cx="0" cy="-9" r="6" fill="#F9DCE5" />
      <circle cx="9" cy="0" r="6" fill="#F9DCE5" />
      <circle cx="0" cy="9" r="6" fill="#F9DCE5" />
      <circle cx="-9" cy="0" r="6" fill="#F9DCE5" />
      <circle cx="0" cy="0" r="4.5" fill="#D6A84B" />
    </g>

    <g transform="translate(106, 20) scale(0.75)">
      <circle cx="0" cy="-9" r="6" fill="#E9A49B" />
      <circle cx="9" cy="0" r="6" fill="#E9A49B" />
      <circle cx="0" cy="9" r="6" fill="#E9A49B" />
      <circle cx="-9" cy="0" r="6" fill="#E9A49B" />
      <circle cx="0" cy="0" r="4.5" fill="#FFD66B" />
    </g>

    <g transform="translate(26, 72) scale(0.7)">
      <circle cx="0" cy="-9" r="6" fill="#DCEFFA" />
      <circle cx="9" cy="0" r="6" fill="#DCEFFA" />
      <circle cx="0" cy="9" r="6" fill="#DCEFFA" />
      <circle cx="-9" cy="0" r="6" fill="#DCEFFA" />
      <circle cx="0" cy="0" r="4.5" fill="#D6A84B" />
    </g>
  </svg>
);

export const SpringBuntingGarland: React.FC<{ className?: string }> = ({ className = '' }) => {
  const pennants = [
    { x: 40, color: '#E9A49B' },
    { x: 120, color: '#CBE8D5' },
    { x: 200, color: '#D6A84B' },
    { x: 280, color: '#DCEFFA' },
    { x: 360, color: '#F9DCE5' },
    { x: 440, color: '#E9A49B' },
    { x: 520, color: '#CBE8D5' },
    { x: 600, color: '#D6A84B' },
    { x: 680, color: '#DCEFFA' },
    { x: 760, color: '#F9DCE5' },
    { x: 840, color: '#E9A49B' },
    { x: 920, color: '#CBE8D5' },
    { x: 1000, color: '#D6A84B' },
    { x: 1080, color: '#DCEFFA' },
    { x: 1160, color: '#F9DCE5' },
  ];

  return (
    <svg
      viewBox="0 0 1200 44"
      fill="none"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-full h-8 sm:h-10 pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M0 6 Q 300 22, 600 10 T 1200 6"
        stroke="#D6A84B"
        strokeWidth="2"
        strokeOpacity="0.65"
        fill="none"
      />
      {pennants.map((p, idx) => (
        <g key={idx}>
          <path
            d={`M${p.x - 16} 11 L${p.x + 16} 11 L${p.x} 32 Z`}
            fill={p.color}
            fillOpacity="0.88"
          />
          <circle cx={p.x} cy="16" r="2.2" fill="#FFFDF6" fillOpacity="0.85" />
        </g>
      ))}
    </svg>
  );
};

export const SunriseSunIllustration: React.FC<{ className?: string }> = ({
  className = 'w-full h-full',
}) => (
  <svg
    viewBox="0 0 260 240"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Sky Glow */}
    <circle cx="130" cy="110" r="64" fill="#FFE8A3" fillOpacity="0.4" />
    <circle cx="130" cy="110" r="44" fill="#FFD66B" />
    <circle cx="130" cy="110" r="34" fill="#FFE69C" />
    {/* Smiling Sunshine */}
    <circle cx="118" cy="105" r="3" fill="#245A42" />
    <circle cx="142" cy="105" r="3" fill="#245A42" />
    <path d="M122 117Q130 124 138 117" stroke="#245A42" strokeWidth="2.5" strokeLinecap="round" />

    {/* Rays */}
    <g stroke="#D6A84B" strokeWidth="4" strokeLinecap="round">
      <line x1="130" y1="36" x2="130" y2="52" />
      <line x1="78" y1="58" x2="89" y2="69" />
      <line x1="182" y1="58" x2="171" y2="69" />
      <line x1="56" y1="110" x2="72" y2="110" />
      <line x1="204" y1="110" x2="188" y2="110" />
    </g>

    {/* Rolling Green Meadow Hills */}
    <path d="M16 205C65 155 130 165 180 205Z" fill="#8EC6A0" />
    <path d="M85 205C140 150 205 160 244 205Z" fill="#CBE8D5" />
    <ellipse cx="130" cy="212" rx="108" ry="14" fill="#245A42" fillOpacity="0.16" />

    {/* Blooming Foreground Flowers */}
    <g transform="translate(75, 178)">
      <path d="M0 0V24" stroke="#245A42" strokeWidth="3" strokeLinecap="round" />
      <circle cx="0" cy="-7" r="5" fill="#E9A49B" />
      <circle cx="7" cy="0" r="5" fill="#E9A49B" />
      <circle cx="0" cy="7" r="5" fill="#E9A49B" />
      <circle cx="-7" cy="0" r="5" fill="#E9A49B" />
      <circle cx="0" cy="0" r="4" fill="#FFD66B" />
    </g>

    <g transform="translate(178, 174)">
      <path d="M0 0V26" stroke="#245A42" strokeWidth="3" strokeLinecap="round" />
      <circle cx="0" cy="-7" r="5" fill="#F9DCE5" />
      <circle cx="7" cy="0" r="5" fill="#F9DCE5" />
      <circle cx="0" cy="7" r="5" fill="#F9DCE5" />
      <circle cx="-7" cy="0" r="5" fill="#F9DCE5" />
      <circle cx="0" cy="0" r="4" fill="#D6A84B" />
    </g>

    {/* Butterfly */}
    <g transform="translate(170, 88) scale(0.9)">
      <PastelButterflySvg size={38} />
    </g>
  </svg>
);

export const NewYearFloraIllustration: React.FC<{ className?: string }> = ({
  className = 'w-full h-full',
}) => (
  <svg
    viewBox="0 0 260 240"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <ellipse cx="130" cy="212" rx="92" ry="14" fill="#CBE8D5" fillOpacity="0.6" />
    {/* Soft Botanical Wreath Ring */}
    <circle cx="130" cy="118" r="68" stroke="#8EC6A0" strokeWidth="18" strokeOpacity="0.55" />
    <circle cx="130" cy="118" r="68" stroke="#245A42" strokeWidth="2.5" strokeDasharray="8 12" />

    {/* Center Flower Crown Bouquet */}
    <g transform="translate(130, 118)">
      <circle cx="0" cy="-22" r="14" fill="#E9A49B" />
      <circle cx="21" cy="-7" r="14" fill="#F9DCE5" />
      <circle cx="13" cy="18" r="14" fill="#DCEFFA" />
      <circle cx="-13" cy="18" r="14" fill="#FFE8A3" />
      <circle cx="-21" cy="-7" r="14" fill="#F9DCE5" />
      <circle cx="0" cy="0" r="13" fill="#D6A84B" />
      <circle cx="0" cy="0" r="7" fill="#FFFDF6" />
    </g>

    {/* Butterflies & Leaves */}
    <g transform="translate(56, 58) rotate(-14)">
      <PastelButterflySvg size={34} wingColor="#9BCBF0" />
    </g>
    <g transform="translate(176, 56) rotate(16)">
      <PastelButterflySvg size={32} wingColor="#E9A49B" />
    </g>
  </svg>
);

export const GardenFriendshipIllustration: React.FC<{ className?: string }> = ({
  className = 'w-full h-full',
}) => (
  <svg
    viewBox="0 0 260 240"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <ellipse cx="130" cy="208" rx="98" ry="14" fill="#DCEFFA" fillOpacity="0.7" />
    {/* Two Blooming Stems Leaning Together */}
    <path d="M98 200Q94 140 82 104" stroke="#245A42" strokeWidth="4.5" strokeLinecap="round" />
    <path d="M162 200Q166 140 178 104" stroke="#245A42" strokeWidth="4.5" strokeLinecap="round" />
    <path d="M92 152C72 146 68 128 84 128" fill="#8EC6A0" />
    <path d="M168 152C188 146 192 128 176 128" fill="#CBE8D5" />

    {/* Left Coral Blossom */}
    <g transform="translate(82, 96)">
      <circle cx="0" cy="-14" r="10" fill="#E9A49B" />
      <circle cx="14" cy="-3" r="10" fill="#E9A49B" />
      <circle cx="9" cy="13" r="10" fill="#E9A49B" />
      <circle cx="-9" cy="13" r="10" fill="#E9A49B" />
      <circle cx="-14" cy="-3" r="10" fill="#E9A49B" />
      <circle cx="0" cy="0" r="8" fill="#FFD66B" />
    </g>

    {/* Right Floral Pink Blossom */}
    <g transform="translate(178, 96)">
      <circle cx="0" cy="-14" r="10" fill="#F9DCE5" />
      <circle cx="14" cy="-3" r="10" fill="#F9DCE5" />
      <circle cx="9" cy="13" r="10" fill="#F9DCE5" />
      <circle cx="-9" cy="13" r="10" fill="#F9DCE5" />
      <circle cx="-14" cy="-3" r="10" fill="#F9DCE5" />
      <circle cx="0" cy="0" r="8" fill="#D6A84B" />
    </g>

    {/* Butterfly Bridge Between Friends */}
    <g transform="translate(110, 46)">
      <PastelButterflySvg size={42} wingColor="#9BCBF0" accentColor="#E9A49B" />
    </g>
    <circle cx="130" cy="138" r="4" fill="#D6A84B" />
    <circle cx="116" cy="146" r="2.5" fill="#E9A49B" />
    <circle cx="144" cy="146" r="2.5" fill="#8EC6A0" />
  </svg>
);
