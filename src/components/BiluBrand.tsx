import React from 'react';

interface PawIconProps {
  className?: string;
}

export function PawIcon({ className = 'w-6 h-6' }: PawIconProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <ellipse cx="15" cy="24" rx="6" ry="8" transform="rotate(-18 15 24)" />
      <ellipse cx="26" cy="14" rx="6" ry="8.5" transform="rotate(-6 26 14)" />
      <ellipse cx="38" cy="14" rx="6" ry="8.5" transform="rotate(6 38 14)" />
      <ellipse cx="49" cy="24" rx="6" ry="8" transform="rotate(18 49 24)" />
      <path d="M32 25c-9.5 0-17 7.8-17 16.5 0 6.8 4.4 11.5 10.2 11.5 2.7 0 4.8-1.4 6.8-1.4s4.1 1.4 6.8 1.4c5.8 0 10.2-4.7 10.2-11.5C49 32.8 41.5 25 32 25z" />
    </svg>
  );
}

interface BiluLogoProps {
  size?: 'sm' | 'md';
  className?: string;
}

export function BiluLogoBadge({ size = 'md', className = '' }: BiluLogoProps) {
  const dimensions = size === 'sm' ? 'w-14 h-14' : 'w-20 h-20';
  return (
    <div
      className={`relative shrink-0 rounded-full bilu-glow-logo ${dimensions} ${className}`}
      aria-label="Bilu Bilu - Mais que uma Petshop!"
    >
      <svg viewBox="0 0 200 200" className="w-full h-full">
        {/* Outer yellow ring */}
        <circle cx="100" cy="100" r="96" fill="#FFD21E" stroke="#04142E" strokeWidth="6" />
        {/* Inner cyan base */}
        <circle cx="100" cy="100" r="84" fill="#00B8F0" />
        {/* Playful yellow organic corner blobs matching original logo */}
        <path
          d="M28 58c16-22 40-34 62-36-22 14-28 34-44 48-8 7-15 8-18-12z"
          fill="#FFD21E"
        />
        <path
          d="M142 30c22 14 36 36 40 60-14-12-26-26-44-34-10-4-10-18 4-26z"
          fill="#FFD21E"
        />
        <path
          d="M42 154c22 20 56 30 92 22 14-3 24-12 20-20-16-8-38 4-62 2-20-2-36-10-50-4z"
          fill="#FFD21E"
        />
        {/* Dog-in-suitcase minimal dark emblem */}
        <g fill="none" stroke="#04142E" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M84 44h32v14H84z" />
          <rect x="64" y="56" width="72" height="50" rx="10" fill="#00B8F0" />
          {/* Ears */}
          <path d="M74 72c-4-4-7 4-6 12" />
          <path d="M126 72c4-4 7 4 6 12" />
          {/* Closed happy eyes */}
          <path d="M84 78c2.5-3 6.5-3 9 0" />
          <path d="M107 78c2.5-3 6.5-3 9 0" />
          {/* Nose & smile */}
          <ellipse cx="100" cy="87" rx="5.5" ry="4" fill="#04142E" />
          <path d="M93 95c2.5 3.5 5.5 3.5 7 0 1.5 3.5 4.5 3.5 7 0" />
        </g>
        {/* Brand name text */}
        <text
          x="100"
          y="132"
          textAnchor="middle"
          fill="#04142E"
          fontFamily="Outfit, sans-serif"
          fontWeight="900"
          fontSize="31"
          letterSpacing="-0.5"
        >
          Bilu Bilu
        </text>
        <text
          x="100"
          y="150"
          textAnchor="middle"
          fill="#04142E"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="700"
          fontSize="11.5"
          fontStyle="italic"
        >
          Mais que uma Petshop!
        </text>
      </svg>
    </div>
  );
}

interface WaveDividerProps {
  flip?: boolean;
  topColor?: string;
  bottomColor?: string;
}

export function BiluWaveDivider({
  flip = false,
  topColor = 'transparent',
  bottomColor = '#04142E',
}: WaveDividerProps) {
  return (
    <div
      className={`w-full overflow-hidden leading-none pointer-events-none select-none ${
        flip ? 'rotate-180' : ''
      }`}
      style={{ backgroundColor: topColor }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 110"
        preserveAspectRatio="none"
        className="block w-full h-12 sm:h-16 md:h-20 lg:h-24"
      >
        {/* Yellow rear swoosh */}
        <path
          d="M0,48 C220,10 420,96 720,56 C1020,16 1230,2 1440,36 L1440,110 L0,110 Z"
          fill="#FFD21E"
        />
        {/* Cyan middle wave */}
        <path
          d="M0,62 C260,18 470,104 780,60 C1060,22 1260,24 1440,56 L1440,110 L0,110 Z"
          fill="#00B8F0"
        />
        {/* Deep navy foreground */}
        <path
          d="M0,78 C290,34 540,108 860,72 C1120,42 1290,46 1440,74 L1440,110 L0,110 Z"
          fill={bottomColor}
        />
      </svg>
    </div>
  );
}
