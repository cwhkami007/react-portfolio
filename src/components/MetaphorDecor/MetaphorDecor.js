import React from 'react';

export default function MetaphorDecor() {
  return (
    <div className="meta-decor" aria-hidden="true">
      <svg className="meta-scene" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
        <defs>
          <filter id="meta-soft">
            <feGaussianBlur stdDeviation="10" />
          </filter>
          <linearGradient id="meta-paper" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f4f1ea" />
            <stop offset="100%" stopColor="#d8d4cc" />
          </linearGradient>
          <linearGradient id="meta-ink" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#2a2a2a" />
            <stop offset="100%" stopColor="#0a0a0a" />
          </linearGradient>
        </defs>
        <g className="meta-wash meta-wash-a" filter="url(#meta-soft)" opacity="0.22">
          <path fill="url(#meta-paper)" d="M-80 40 C120 -40 280 80 360 220 C460 80 620 20 740 180 C620 260 480 420 300 480 C80 560 -60 420 -80 40Z" />
        </g>
        <g className="meta-wash meta-wash-b" filter="url(#meta-soft)" opacity="0.28">
          <path fill="#f4f1ea" d="M180 80 C360 20 520 90 560 210 C720 120 860 160 900 300 C760 340 620 280 520 360 C360 470 200 420 120 280 C60 180 80 110 180 80Z" />
        </g>
        <g className="meta-wash meta-wash-c" filter="url(#meta-soft)" opacity="0.16">
          <path fill="#e8e4dc" d="M1100 40 C1320 -20 1540 80 1620 240 C1500 280 1360 180 1240 260 C1120 340 980 220 1100 40Z" />
        </g>
        <g className="meta-wash meta-wash-d" filter="url(#meta-soft)" opacity="0.2">
          <path fill="#1c1c1c" d="M980 520 C1180 460 1380 540 1520 700 C1380 780 1180 720 1040 800 C860 900 780 720 980 520Z" />
        </g>
        <g fill="#f4f1ea" opacity="0.45">
          <circle className="meta-drip" cx="430" cy="210" r="18" />
          <circle className="meta-drip" cx="510" cy="160" r="9" />
          <circle className="meta-drip" cx="250" cy="300" r="7" />
          <circle className="meta-drip" cx="1280" cy="140" r="12" />
          <path d="M470 200 C474 260 468 320 476 390 C470 330 462 270 470 200Z" />
        </g>
        <g fill="#f4f1ea" opacity="0.28">
          <circle className="meta-drip" cx="140" cy="160" r="14" />
          <circle className="meta-drip" cx="90" cy="240" r="8" />
          <circle className="meta-drip" cx="1480" cy="80" r="11" />
        </g>
        <g fill="none" stroke="rgba(244,241,234,0.14)" strokeWidth="1">
          <line x1="40" y1="80" x2="760" y2="80" />
          <line x1="80" y1="40" x2="80" y2="520" />
          <line x1="980" y1="200" x2="1480" y2="620" />
        </g>
      </svg>
      <div className="meta-grain" />
    </div>
  );
}
