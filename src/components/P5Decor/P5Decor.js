import React from 'react';

export default function P5Decor() {
  return (
    <div className="p5-decor" aria-hidden="true">
      <svg className="p5-scene" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
        <defs>
          <filter id="p5-metal" x="-8%" y="-8%" width="116%" height="116%">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="5" seed="11" result="noise" />
            <feColorMatrix
              in="noise"
              type="matrix"
              values="0 0 0 0 0.93  0 0 0 0 0.91  0 0 0 0 0.86  0 0 0 0.4 0"
              result="goldNoise"
            />
            <feBlend in="SourceGraphic" in2="goldNoise" mode="overlay" />
          </filter>
          <linearGradient id="p5-gold-wash" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f4f1ea" />
            <stop offset="40%" stopColor="#ece6d8" />
            <stop offset="100%" stopColor="#8a8478" />
          </linearGradient>
          <pattern id="p5-halftone" width="10" height="10" patternUnits="userSpaceOnUse">
            <circle cx="2.2" cy="2.2" r="1.35" fill="#ece6d8" />
          </pattern>
          <pattern id="p5-zebra" width="18" height="18" patternTransform="rotate(38)" patternUnits="userSpaceOnUse">
            <rect width="18" height="18" fill="#050505" />
            <rect width="9" height="18" fill="#ece6d8" />
          </pattern>
        </defs>

        <rect width="1600" height="900" fill="#050505" />

        <g className="p5-shard p5-shard-a">
          <polygon
            fill="url(#p5-gold-wash)"
            filter="url(#p5-metal)"
            points="1180,40 1600,-10 1640,520 1320,580 1200,220"
            opacity="0.11"
          />
        </g>

        <polygon
          className="p5-plate"
          fill="#ece6d8"
          points="-40,620 280,560 340,820 -20,900"
          opacity="0.04"
        />
        <polygon
          className="p5-plate"
          fill="#ece6d8"
          points="40,40 420,10 460,160 20,210"
          opacity="0.04"
        />
        <polygon fill="url(#p5-halftone)" opacity="0.05" points="1040,60 1600,0 1620,640 1200,700" />

        <g className="p5-stars" fill="#ece6d8">
          <polygon className="p5-star p5-spin" points="148,92 158,128 196,138 158,148 148,184 138,148 100,138 138,128" />
          <polygon className="p5-star p5-spin-rev" points="1410,120 1418,146 1446,154 1418,162 1410,188 1402,162 1374,154 1402,146" />
          <polygon className="p5-star" points="1260,760 1268,786 1296,794 1268,802 1260,828 1252,802 1224,794 1252,786" />
          <polygon className="p5-star p5-spin" points="78,470 84,490 106,496 84,502 78,522 72,502 50,496 72,490" />
          <polygon className="p5-star" fill="#ece6d8" opacity="0.45" points="1520,640 1528,662 1552,670 1528,678 1520,700 1512,678 1488,670 1512,662" />
          <polygon className="p5-star p5-spin-rev" points="520,80 526,96 544,102 526,108 520,124 514,108 496,102 514,96" />
          <polygon className="p5-star" points="880,40 886,56 904,62 886,68 880,84 874,68 856,62 874,56" />
        </g>

        <g fill="none" stroke="#ece6d8" strokeWidth="2" opacity="0.1">
          <polygon points="60,240 210,210 250,360 90,410" />
          <polygon points="1320,500 1480,470 1510,620 1340,670" />
          <line x1="240" y1="80" x2="720" y2="40" />
          <line x1="40" y1="700" x2="380" y2="840" />
        </g>

        <polygon fill="url(#p5-zebra)" opacity="0.28" points="0,0 220,0 0,220" />
        <polygon fill="url(#p5-zebra)" opacity="0.22" points="1600,900 1380,900 1600,680" />
      </svg>
      <div className="p5-grain" />
    </div>
  );
}
