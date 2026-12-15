import React from 'react';

function Ball({ cx, cy, r, stroke }) {
  return (
    <g fill="none" stroke={stroke} strokeWidth={r * 0.05} transform={`translate(${cx} ${cy})`}>
      <circle r={r} />
      <line x1={0} y1={-r} x2={0} y2={r} />
      <path d={`M${-r} 0 Q 0 ${-r * 0.62} ${r} 0`} />
      <path d={`M${-r} 0 Q 0 ${r * 0.62} ${r} 0`} />
    </g>
  );
}

function Hoop({ x, y, scale = 1, flip = false }) {
  const s = flip ? -scale : scale;
  return (
    <g transform={`translate(${x} ${y}) scale(${s} ${scale})`} fill="none">
      <rect x="-70" y="-86" width="28" height="172" stroke="#00e7ff" strokeWidth="4" />
      <rect x="-62" y="-44" width="12" height="88" stroke="#7af6ff" strokeWidth="2.4" />
      <line x1="-42" y1="0" x2="-8" y2="0" stroke="#ff3d8a" strokeWidth="3" />
      <ellipse cx="10" cy="0" rx="26" ry="8" stroke="#ff3d8a" strokeWidth="4" />
      <g stroke="#7af6ff" strokeWidth="1.6" opacity="0.85">
        <path d="M-10 6 L-18 78 L-2 78 L6 6" />
        <path d="M10 8 L4 80 L20 78 L24 8" />
        <path d="M-16 28 H22 M-17 48 H20 M-16 64 H18" />
      </g>
    </g>
  );
}

export default function P3Decor() {
  return (
    <div className="p3-decor" aria-hidden="true">
      <svg className="p3-scene" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="p3-sea" x1="0" y1="0" x2="0.15" y2="1">
            <stop offset="0%" stopColor="#00e7ff" stopOpacity="0.5" />
            <stop offset="45%" stopColor="#0a6a9a" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#070b1c" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="p3-sun" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ff3d8a" stopOpacity="0.58" />
            <stop offset="55%" stopColor="#a040dc" stopOpacity="0.26" />
            <stop offset="100%" stopColor="#ff3d8a" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="p3-glow" cx="50%" cy="18%" r="60%">
            <stop offset="0%" stopColor="#ff3d8a" stopOpacity="0.3" />
            <stop offset="45%" stopColor="#00e7ff" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#070b1c" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="1600" height="900" fill="url(#p3-glow)" />
        <ellipse cx="1280" cy="60" rx="460" ry="280" fill="url(#p3-sun)" />
        <ellipse cx="220" cy="180" rx="400" ry="300" fill="url(#p3-sea)" />

        <g fill="none" stroke="#00e7ff" strokeWidth="2.4" opacity="0.22">
          <path d="M-20 760 A420 420 0 0 1 520 760" />
          <path d="M1080 760 A420 420 0 0 0 1620 760" />
        </g>

        <g opacity="0.42">
          <Hoop x={90} y={210} scale={1.15} />
          <Hoop x={1510} y={240} scale={0.92} flip />
        </g>

        <g opacity="0.55">
          <Ball cx={210} cy={620} r={118} stroke="#00e7ff" />
        </g>
        <g opacity="0.4">
          <Ball cx={1380} cy={680} r={86} stroke="#ff3d8a" />
        </g>
        <g opacity="0.28">
          <Ball cx={980} cy={90} r={54} stroke="#7af6ff" />
        </g>

        <g fill="none" stroke="#ff3d8a" strokeWidth="3" opacity="0.28">
          <path d="M240 430 C 360 300 520 260 640 390" />
          <path d="M980 500 C 1100 360 1240 340 1360 470" />
        </g>
      </svg>
      <div className="p3-grain" />
      <div className="p3-caustic" />
    </div>
  );
}
