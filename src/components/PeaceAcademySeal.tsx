import React from 'react';

interface PeaceAcademySealProps {
  className?: string;
}

export const PeaceAcademySeal: React.FC<PeaceAcademySealProps> = ({
  className = 'w-12 h-12 sm:w-16 sm:h-16',
}) => (
  <svg viewBox="0 0 200 200" className={className} xmlns="http://www.w3.org/2000/svg">
    <defs>
      {/* Gold metallic gradient */}
      <linearGradient id="sealGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#d4af37" />
        <stop offset="25%" stopColor="#fef1aa" />
        <stop offset="50%" stopColor="#aa7c11" />
        <stop offset="75%" stopColor="#f3e387" />
        <stop offset="100%" stopColor="#7a5503" />
      </linearGradient>

      {/* Subtle drop shadow for inner emblem */}
      <filter id="sealEmblemShadow" x="-10%" y="-10%" width="120%" height="120%">
        <feDropShadow dx="0.5" dy="1" stdDeviation="0.8" floodColor="#000" floodOpacity="0.15" />
      </filter>

      {/* Text curvature arcs */}
      <path id="topSealArc" d="M 23,100 A 77,77 0 0,1 177,100" />
      <path id="bottomSealArc" d="M 177,100 A 77,77 0 0,1 23,100" />
    </defs>

    {/* Base Background Circle */}
    <circle cx="100" cy="100" r="98" fill="#f8f6f0" />

    {/* Outer Braided Gold Rope Ring */}
    <circle cx="100" cy="100" r="93" fill="none" stroke="#684702" strokeWidth="7" />
    <circle cx="100" cy="100" r="93" fill="none" stroke="url(#sealGoldGrad)" strokeWidth="5" />
    <circle
      cx="100"
      cy="100"
      r="93"
      fill="none"
      stroke="#ffffff"
      strokeWidth="1.8"
      strokeDasharray="3 3.5"
      opacity="0.7"
    />

    {/* Thin Inner Trim Lines around Outer Ring */}
    <circle cx="100" cy="100" r="85.5" fill="none" stroke="#684702" strokeWidth="1" opacity="0.6" />

    {/* Arc Text: PEACE ACADEMY */}
    <text
      fill="#0b2341"
      fontSize="16.5"
      fontWeight="900"
      fontFamily="system-ui, -apple-system, sans-serif"
      letterSpacing="2.2"
      filter="url(#sealEmblemShadow)"
    >
      <textPath href="#topSealArc" startOffset="50%" textAnchor="middle">
        PEACE ACADEMY
      </textPath>
    </text>

    {/* Arc Text: HARINAGAR-2, SUNSARI */}
    <text
      fill="#0b2341"
      fontSize="12.5"
      fontWeight="800"
      fontFamily="system-ui, -apple-system, sans-serif"
      letterSpacing="1.2"
      filter="url(#sealEmblemShadow)"
    >
      <textPath href="#bottomSealArc" startOffset="50%" textAnchor="middle">
        HARINAGAR-2, SUNSARI
      </textPath>
    </text>

    {/* Inner Braided Gold Rope Ring */}
    <circle cx="100" cy="100" r="62.5" fill="none" stroke="#684702" strokeWidth="5.5" />
    <circle cx="100" cy="100" r="62.5" fill="none" stroke="url(#sealGoldGrad)" strokeWidth="4" />
    <circle
      cx="100"
      cy="100"
      r="62.5"
      fill="none"
      stroke="#ffffff"
      strokeWidth="1.5"
      strokeDasharray="2.5 3"
      opacity="0.75"
    />

    {/* Central Field White Circle */}
    <circle cx="100" cy="100" r="58.5" fill="#f8f6f0" />

    {/* Navy Blue PA Monogram Emblem */}
    <g filter="url(#sealEmblemShadow)">
      {/* Outer Arch ('a') */}
      <path
        d="M 68 114 C 55 90, 65 54, 100 54 C 135 54, 145 90, 138 116 C 135 125, 126 122, 128 113 C 134 93, 126 67, 100 67 C 74 67, 66 93, 77 112 C 81 120, 72 121, 68 114 Z"
        fill="#0b2341"
      />
      {/* Inner Loop & Stem ('p') */}
      <path
        d="M 87 72 L 87 122 C 87 126, 99 126, 99 122 L 99 104 C 108 104, 121 98, 121 88 C 121 78, 108 72, 99 72 Z M 99 82 C 108 82, 109 94, 99 94 L 99 82 Z"
        fill="#0b2341"
      />
    </g>

    {/* ESTD: 2080 B.S. */}
    <text
      x="100"
      y="133"
      textAnchor="middle"
      fill="#0b2341"
      fontSize="9.5"
      fontWeight="900"
      fontFamily="system-ui, -apple-system, sans-serif"
      letterSpacing="0.8"
    >
      ESTD: 2080 B.S.
    </text>
  </svg>
);
