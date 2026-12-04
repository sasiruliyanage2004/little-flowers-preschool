import React from 'react';

interface DecoProps {
  className?: string;
  size?: number;
  color?: string;
}

export const GoldStarSvg: React.FC<DecoProps> = ({
  className = '',
  size = 24,
  color = '#D6AD57',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`inline-block ${className}`}
    aria-hidden="true"
  >
    <path
      d="M16 2.5L19.45 11.2L28.8 11.95L21.65 18.05L23.85 27.2L16 22.3L8.15 27.2L10.35 18.05L3.2 11.95L12.55 11.2L16 2.5Z"
      fill={color}
    />
    <path
      d="M16 5.5L18.4 11.8L25 12.35L20 16.65L21.55 23.15L16 19.7L10.45 23.15L12 16.65L7 12.35L13.6 11.8L16 5.5Z"
      fill="#FFE69C"
      fillOpacity="0.65"
    />
  </svg>
);

export const SnowflakeSvg: React.FC<DecoProps> = ({
  className = '',
  size = 24,
  color = '#DCEFFA',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`inline-block ${className}`}
    aria-hidden="true"
  >
    <g stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="16" y1="3" x2="16" y2="29" />
      <line x1="4.74" y1="9.5" x2="27.26" y2="22.5" />
      <line x1="27.26" y1="9.5" x2="4.74" y2="22.5" />
      <path d="M12.5 6.5L16 10L19.5 6.5" />
      <path d="M12.5 25.5L16 22L19.5 25.5" />
      <path d="M6.5 14L10.5 12.8L9.2 8.8" />
      <path d="M25.5 18L21.5 19.2L22.8 23.2" />
      <path d="M22.8 8.8L21.5 12.8L25.5 14" />
      <path d="M9.2 23.2L10.5 19.2L6.5 18" />
    </g>
    <circle cx="16" cy="16" r="2.2" fill="#FFFFFF" />
  </svg>
);

export const ChristmasBaubleSvg: React.FC<DecoProps & { accentColor?: string }> = ({
  className = '',
  size = 32,
  color = '#8E263B',
  accentColor = '#D6AD57',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 36 42"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`inline-block ${className}`}
    aria-hidden="true"
  >
    <path d="M18 1.5V6.5" stroke={accentColor} strokeWidth="2" strokeLinecap="round" />
    <rect x="14" y="6" width="8" height="4" rx="1.5" fill={accentColor} />
    <circle cx="18" cy="24" r="14" fill={color} />
    <path
      d="M5.5 22.5C9.5 20.5 26.5 20.5 30.5 22.5"
      stroke={accentColor}
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path
      d="M6.2 27.5C10.5 29.2 25.5 29.2 29.8 27.5"
      stroke="#FFF9F0"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeOpacity="0.85"
    />
    <ellipse cx="12.5" cy="17.5" rx="3" ry="4.5" transform="rotate(-25 12.5 17.5)" fill="#FFFFFF" fillOpacity="0.28" />
  </svg>
);

export const CandyCaneSvg: React.FC<DecoProps> = ({
  className = '',
  size = 32,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`inline-block ${className}`}
    aria-hidden="true"
  >
    <path
      d="M19 27V11.5C19 7.9 16.1 5 12.5 5C8.9 5 6 7.9 6 11.5"
      stroke="#FFF9F0"
      strokeWidth="5.5"
      strokeLinecap="round"
    />
    <path
      d="M19 24.5L19 21.5M19 17.5L19 14.5M17 8.5L14.8 6.5M9.5 6.8L7.2 9"
      stroke="#8E263B"
      strokeWidth="5.5"
      strokeLinecap="butt"
    />
    <path
      d="M19 27V11.5C19 7.9 16.1 5 12.5 5C8.9 5 6 7.9 6 11.5"
      stroke="#123D32"
      strokeOpacity="0.12"
      strokeWidth="0.75"
      strokeLinecap="round"
    />
  </svg>
);

export const FairyLightsGarland: React.FC<{ className?: string }> = ({ className = '' }) => {
  const bulbs = [
    { cx: 45, cy: 20, color: '#FFD66B', delayed: false },
    { cx: 115, cy: 26, color: '#8E263B', delayed: true },
    { cx: 185, cy: 19, color: '#FFE69C', delayed: false },
    { cx: 255, cy: 25, color: '#176B48', delayed: true },
    { cx: 325, cy: 20, color: '#FFD66B', delayed: false },
    { cx: 395, cy: 27, color: '#8E263B', delayed: true },
    { cx: 465, cy: 19, color: '#FFE69C', delayed: false },
    { cx: 535, cy: 26, color: '#176B48', delayed: true },
    { cx: 605, cy: 20, color: '#FFD66B', delayed: false },
    { cx: 675, cy: 27, color: '#8E263B', delayed: true },
    { cx: 745, cy: 19, color: '#FFE69C', delayed: false },
    { cx: 815, cy: 26, color: '#176B48', delayed: true },
    { cx: 885, cy: 20, color: '#FFD66B', delayed: false },
    { cx: 955, cy: 25, color: '#8E263B', delayed: true },
    { cx: 1025, cy: 19, color: '#FFE69C', delayed: false },
    { cx: 1095, cy: 26, color: '#176B48', delayed: true },
    { cx: 1165, cy: 20, color: '#FFD66B', delayed: false },
  ];

  return (
    <svg
      viewBox="0 0 1200 42"
      fill="none"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-full h-8 sm:h-10 pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M0 8 Q 75 32, 150 14 T 300 14 T 450 14 T 600 14 T 750 14 T 900 14 T 1050 14 T 1200 8"
        stroke="#176B48"
        strokeWidth="2"
        strokeOpacity="0.6"
        fill="none"
      />
      {bulbs.map((bulb, index) => (
        <g key={index} className={bulb.delayed ? 'animate-xmas-twinkle-delayed' : 'animate-xmas-twinkle'}>
          <circle cx={bulb.cx} cy={bulb.cy} r="9" fill={bulb.color} fillOpacity="0.24" />
          <rect x={bulb.cx - 2} y={bulb.cy - 8} width="4" height="4" rx="1" fill="#123D32" />
          <circle cx={bulb.cx} cy={bulb.cy} r="4.2" fill={bulb.color} />
          <circle cx={bulb.cx - 1.2} cy={bulb.cy - 1.2} r="1.3" fill="#FFFFFF" fillOpacity="0.85" />
        </g>
      ))}
    </svg>
  );
};

export const PineGarlandCorner: React.FC<{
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
    {/* Pine Boughs */}
    <path
      d="M-5 10C30 12 68 28 96 52C62 46 30 34 -5 28Z"
      fill="#123D32"
    />
    <path
      d="M12 -4C45 10 82 14 124 14C86 30 50 32 10 18Z"
      fill="#176B48"
    />
    <path
      d="M-4 32C18 54 34 86 42 122C20 98 6 70 -4 48Z"
      fill="#176B48"
    />
    <path
      d="M28 16C52 38 72 64 84 94C58 76 38 54 20 30Z"
      fill="#123D32"
    />
    {/* Hanging Gold Bauble */}
    <line x1="68" y1="36" x2="68" y2="56" stroke="#D6AD57" strokeWidth="1.5" />
    <circle cx="68" cy="65" r="9.5" fill="#8E263B" />
    <path d="M60 65C64 63 72 63 76 65" stroke="#D6AD57" strokeWidth="1.6" />
    <circle cx="64.5" cy="61.5" r="2.2" fill="#FFFFFF" fillOpacity="0.45" />
    {/* Gold Star */}
    <path
      d="M118 22L120.2 27.2L125.8 27.6L121.5 31.3L122.9 36.8L118 33.8L113.1 36.8L114.5 31.3L110.2 27.6L115.8 27.2L118 22Z"
      fill="#D6AD57"
    />
    {/* Holly Berries */}
    <circle cx="34" cy="24" r="3.5" fill="#8E263B" />
    <circle cx="42" cy="28" r="3.2" fill="#8E263B" />
    <circle cx="37" cy="34" r="3.5" fill="#8E263B" />
    <circle cx="24" cy="62" r="3" fill="#D6AD57" />
  </svg>
);

export const ChristmasTreeIllustration: React.FC<{ className?: string }> = ({
  className = 'w-full h-full',
}) => (
  <svg
    viewBox="0 0 260 280"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Soft snowy ground mound */}
    <ellipse cx="130" cy="256" rx="102" ry="16" fill="#DCEFFA" fillOpacity="0.65" />

    {/* Trunk */}
    <rect x="115" y="216" width="30" height="36" rx="5" fill="#6E4730" />

    {/* Tree Tiers */}
    <path d="M130 98L42 224H218L130 98Z" fill="#123D32" />
    <path d="M130 64L56 174H204L130 64Z" fill="#176B48" />
    <path d="M130 34L74 122H186L130 34Z" fill="#1F7E57" />

    {/* Warm Scalloped Gold Garland */}
    <path
      d="M84 114Q130 132 176 114"
      stroke="#D6AD57"
      strokeWidth="3.5"
      strokeLinecap="round"
    />
    <path
      d="M66 162Q130 186 194 162"
      stroke="#D6AD57"
      strokeWidth="4"
      strokeLinecap="round"
    />
    <path
      d="M52 210Q130 236 208 210"
      stroke="#D6AD57"
      strokeWidth="4.5"
      strokeLinecap="round"
    />

    {/* Glowing Tree Star */}
    <circle cx="130" cy="28" r="18" fill="#FFE69C" fillOpacity="0.35" />
    <path
      d="M130 10L135.2 21.6L147.8 22.9L138.3 31.3L141.1 43.7L130 37.2L118.9 43.7L121.7 31.3L112.2 22.9L124.8 21.6L130 10Z"
      fill="#D6AD57"
    />
    <path
      d="M130 15L133.4 22.8L141.9 23.7L135.5 29.3L137.4 37.6L130 33.3L122.6 37.6L124.5 29.3L118.1 23.7L126.6 22.8L130 15Z"
      fill="#FFE69C"
    />

    {/* Baubles & Lights */}
    <circle cx="114" cy="96" r="6.5" fill="#8E263B" />
    <circle cx="148" cy="100" r="6" fill="#FFD66B" />
    <circle cx="94" cy="144" r="7.5" fill="#F28B78" />
    <circle cx="132" cy="138" r="7" fill="#D6AD57" />
    <circle cx="164" cy="148" r="7.5" fill="#8E263B" />
    <circle cx="76" cy="194" r="8.5" fill="#D6AD57" />
    <circle cx="114" cy="186" r="8" fill="#8E263B" />
    <circle cx="150" cy="196" r="8.5" fill="#FFF9F0" />
    <circle cx="182" cy="192" r="7.5" fill="#F28B78" />

    {/* Gift Boxes under tree */}
    <rect x="64" y="226" width="38" height="30" rx="5" fill="#8E263B" />
    <rect x="80" y="226" width="6" height="30" fill="#D6AD57" />
    <rect x="64" y="238" width="38" height="5" fill="#D6AD57" />

    <rect x="158" y="230" width="34" height="26" rx="5" fill="#FFF9F0" stroke="#D6AD57" strokeWidth="2" />
    <rect x="172" y="230" width="6" height="26" fill="#8E263B" />

    {/* Sparkles */}
    <circle cx="62" cy="70" r="3" fill="#FFD66B" />
    <circle cx="196" cy="78" r="3.5" fill="#FFD66B" />
    <circle cx="218" cy="142" r="2.5" fill="#DCEFFA" />
  </svg>
);

export const ChristmasWreathIllustration: React.FC<{ className?: string }> = ({
  className = 'w-full h-full',
}) => (
  <svg
    viewBox="0 0 240 240"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="120" cy="126" r="74" stroke="#123D32" strokeWidth="28" />
    <circle cx="120" cy="126" r="74" stroke="#176B48" strokeWidth="18" strokeDasharray="16 10" strokeLinecap="round" />
    <circle cx="120" cy="126" r="74" stroke="#D6AD57" strokeWidth="2.5" strokeDasharray="4 18" />

    {/* Top Burgundy Velvet Bow */}
    <path d="M120 54L88 32C78 44 82 62 98 66L120 54Z" fill="#8E263B" />
    <path d="M120 54L152 32C162 44 158 62 142 66L120 54Z" fill="#8E263B" />
    <path d="M114 58L96 92L110 88L120 62Z" fill="#6E1B2C" />
    <path d="M126 58L144 92L130 88L120 62Z" fill="#6E1B2C" />
    <circle cx="120" cy="54" r="9" fill="#D6AD57" />

    {/* Festive Berries & Golden Bells inside wreath */}
    <circle cx="60" cy="100" r="6" fill="#8E263B" />
    <circle cx="182" cy="106" r="6" fill="#8E263B" />
    <circle cx="70" cy="176" r="6" fill="#D6AD57" />
    <circle cx="170" cy="176" r="6" fill="#D6AD57" />

    {/* Musical Gold Bells in center */}
    <path d="M104 106C92 106 86 122 86 134H122C122 122 116 106 104 106Z" fill="#D6AD57" transform="rotate(-12 104 120)" />
    <path d="M138 110C126 110 120 126 120 138H156C156 126 150 110 138 110Z" fill="#EBD08B" transform="rotate(14 138 124)" />
    <circle cx="102" cy="138" r="4.5" fill="#8E263B" />
    <circle cx="138" cy="142" r="4.5" fill="#8E263B" />
  </svg>
);

export const CuteSnowmanIllustration: React.FC<{ className?: string }> = ({
  className = 'w-full h-full',
}) => (
  <svg
    viewBox="0 0 260 260"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Ground */}
    <ellipse cx="130" cy="236" rx="95" ry="14" fill="#DCEFFA" />

    {/* Snowman Body (Left/Center) */}
    <circle cx="106" cy="182" r="46" fill="#FFFFFF" stroke="#DCEFFA" strokeWidth="3" />
    <circle cx="106" cy="124" r="32" fill="#FFFFFF" stroke="#DCEFFA" strokeWidth="3" />

    {/* Cozy Green Beanie */}
    <path d="M76 106C78 82 134 82 136 106Z" fill="#176B48" />
    <rect x="74" y="102" width="64" height="10" rx="5" fill="#8E263B" />
    <circle cx="106" cy="78" r="8" fill="#D6AD57" />

    {/* Cute Face */}
    <circle cx="96" cy="118" r="3" fill="#123D32" />
    <circle cx="116" cy="118" r="3" fill="#123D32" />
    <circle cx="90" cy="126" r="4.5" fill="#F28B78" fillOpacity="0.55" />
    <circle cx="122" cy="126" r="4.5" fill="#F28B78" fillOpacity="0.55" />
    <path d="M106 122L122 126L106 129Z" fill="#F28B78" />
    <path d="M98 134Q106 141 114 134" stroke="#123D32" strokeWidth="2.5" strokeLinecap="round" />

    {/* Burgundy & Gold Scarf */}
    <rect x="82" y="146" width="48" height="12" rx="6" fill="#8E263B" />
    <path d="M114 154L126 184L114 186L106 156Z" fill="#6E1B2C" />
    <circle cx="106" cy="176" r="3.5" fill="#123D32" />
    <circle cx="106" cy="194" r="3.5" fill="#123D32" />

    {/* Twig Arms */}
    <path d="M62 174L40 156" stroke="#6E4730" strokeWidth="4" strokeLinecap="round" />
    <path d="M150 174L168 158" stroke="#6E4730" strokeWidth="4" strokeLinecap="round" />

    {/* Friendly Small Reindeer Peeking (Right) */}
    <ellipse cx="194" cy="186" rx="28" ry="34" fill="#9E6B47" />
    <ellipse cx="194" cy="192" rx="16" ry="22" fill="#FFF9F0" fillOpacity="0.85" />
    <circle cx="194" cy="144" r="24" fill="#B57E56" />
    {/* Antlers */}
    <path d="M180 122L172 100M176 112L166 108" stroke="#6E4730" strokeWidth="4" strokeLinecap="round" />
    <path d="M208 122L216 100M212 112L222 108" stroke="#6E4730" strokeWidth="4" strokeLinecap="round" />
    {/* Reindeer Face */}
    <circle cx="185" cy="140" r="3" fill="#123D32" />
    <circle cx="203" cy="140" r="3" fill="#123D32" />
    <circle cx="194" cy="149" r="5" fill="#8E263B" />
    {/* Gold Collar & Bell */}
    <path d="M174 165Q194 172 214 165" stroke="#176B48" strokeWidth="6" strokeLinecap="round" />
    <circle cx="194" cy="173" r="5.5" fill="#D6AD57" />
  </svg>
);

export const GiftBoxClusterIllustration: React.FC<{ className?: string }> = ({
  className = 'w-full h-full',
}) => (
  <svg
    viewBox="0 0 260 240"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <ellipse cx="130" cy="212" rx="100" ry="14" fill="#DCEFFA" fillOpacity="0.7" />

    {/* Back Tall Forest Green Gift */}
    <rect x="116" y="72" width="78" height="128" rx="10" fill="#123D32" />
    <rect x="110" y="64" width="90" height="18" rx="6" fill="#176B48" />
    <rect x="150" y="64" width="10" height="136" fill="#D6AD57" />
    <path d="M155 64C142 46 126 52 134 64Z" fill="#D6AD57" />
    <path d="M155 64C168 46 184 52 176 64Z" fill="#D6AD57" />

    {/* Left Burgundy Square Gift */}
    <rect x="48" y="122" width="84" height="82" rx="10" fill="#8E263B" />
    <rect x="44" y="114" width="92" height="16" rx="6" fill="#A63249" />
    <rect x="84" y="114" width="12" height="90" fill="#FFF9F0" />
    <rect x="48" y="156" width="84" height="10" fill="#FFF9F0" />
    <circle cx="90" cy="112" r="7" fill="#D6AD57" />

    {/* Front Cream & Gold Gift */}
    <rect x="128" y="150" width="76" height="58" rx="8" fill="#FFF9F0" stroke="#D6AD57" strokeWidth="2.5" />
    <rect x="160" y="150" width="12" height="58" fill="#8E263B" />
    <rect x="128" y="174" width="76" height="10" fill="#8E263B" />
    <path d="M166 150C156 136 142 142 150 150Z" fill="#8E263B" />
    <path d="M166 150C176 136 190 142 182 150Z" fill="#8E263B" />

    {/* Floating Sparkles */}
    <path d="M68 78L71 86L79 89L71 92L68 100L65 92L57 89L65 86L68 78Z" fill="#D6AD57" />
    <path d="M214 96L216.5 102.5L223 105L216.5 107.5L214 114L211.5 107.5L205 105L211.5 102.5L214 96Z" fill="#D6AD57" />
  </svg>
);
