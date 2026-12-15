import React from 'react';

const FT = 8;
const LEFT = 24;
const TOP = 50;
const LENGTH = 94 * FT;
const WIDTH = 50 * FT;

export const COURT = {
  vbW: 800,
  vbH: 500,
  cx: LEFT + LENGTH / 2,
  cy: TOP + WIDTH / 2,
  cr: 6 * FT,
};

const HOOP_IN = 5.25 * FT;
const KEY_W = 16 * FT;
const KEY_D = 19 * FT;
const FT_R = 6 * FT;
const RESTRICT_R = 4 * FT;
const THREE_R = 23.75 * FT;
const CORNER_IN = 3 * FT;
const CORNER_RUN = 14 * FT;
const BOARD_FROM = 4 * FT;
const BOARD_W = 6 * FT;

const leftHoopX = LEFT + HOOP_IN;
const rightHoopX = LEFT + LENGTH - HOOP_IN;
const keyTop = COURT.cy - KEY_W / 2;
const leftKeyEnd = LEFT + KEY_D;
const rightKeyStart = LEFT + LENGTH - KEY_D;
const threeTop = TOP + CORNER_IN;
const threeBot = TOP + WIDTH - CORNER_IN;
const leftCornerX = LEFT + CORNER_RUN;
const rightCornerX = LEFT + LENGTH - CORNER_RUN;

export default function CourtGeometry({ animated = false }) {
  const draw = (delay) =>
    animated
      ? { className: `intro-draw ${delay}`, pathLength: '1' }
      : {};

  const hashes = (x0, dir) =>
    [7, 8, 11, 14].map((ft) => {
      const x = x0 + dir * ft * FT;
      return (
        <g key={`${x0}-${ft}`}>
          <line {...draw('d3')} x1={x} y1={keyTop} x2={x} y2={keyTop + 10} />
          <line {...draw('d3')} x1={x} y1={keyTop + KEY_W} x2={x} y2={keyTop + KEY_W - 10} />
        </g>
      );
    });

  return (
    <svg
      className={animated ? 'hero-court court-intro-svg' : 'hero-court'}
      viewBox={`0 0 ${COURT.vbW} ${COURT.vbH}`}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      <rect {...draw('d1')} x={LEFT} y={TOP} width={LENGTH} height={WIDTH} />

      {animated ? (
        <>
          <line {...draw('d2')} x1={COURT.cx} y1={TOP} x2={COURT.cx} y2={COURT.cy - COURT.cr} />
          <line {...draw('d2')} x1={COURT.cx} y1={COURT.cy + COURT.cr} x2={COURT.cx} y2={TOP + WIDTH} />
        </>
      ) : (
        <line x1={COURT.cx} y1={TOP} x2={COURT.cx} y2={TOP + WIDTH} />
      )}
      <circle {...draw('d2')} cx={COURT.cx} cy={COURT.cy} r={COURT.cr} />

      <rect {...draw('d3')} x={LEFT} y={keyTop} width={KEY_D} height={KEY_W} />
      <rect {...draw('d3')} x={rightKeyStart} y={keyTop} width={KEY_D} height={KEY_W} />
      {hashes(LEFT, 1)}
      {hashes(LEFT + LENGTH, -1)}

      <line
        {...draw('d3')}
        x1={LEFT + BOARD_FROM}
        y1={COURT.cy - BOARD_W / 2}
        x2={LEFT + BOARD_FROM}
        y2={COURT.cy + BOARD_W / 2}
      />
      <line
        {...draw('d3')}
        x1={LEFT + LENGTH - BOARD_FROM}
        y1={COURT.cy - BOARD_W / 2}
        x2={LEFT + LENGTH - BOARD_FROM}
        y2={COURT.cy + BOARD_W / 2}
      />
      <circle {...draw('d3')} cx={leftHoopX} cy={COURT.cy} r={5} />
      <circle {...draw('d3')} cx={rightHoopX} cy={COURT.cy} r={5} />

      <path
        {...draw('d4')}
        d={`M${leftKeyEnd} ${keyTop} A${FT_R} ${FT_R} 0 0 1 ${leftKeyEnd} ${keyTop + KEY_W}`}
      />
      <path
        {...draw('d4')}
        d={`M${rightKeyStart} ${keyTop} A${FT_R} ${FT_R} 0 0 0 ${rightKeyStart} ${keyTop + KEY_W}`}
      />
      <path
        {...draw('d4')}
        d={`M${leftHoopX} ${COURT.cy - RESTRICT_R} A${RESTRICT_R} ${RESTRICT_R} 0 0 1 ${leftHoopX} ${COURT.cy + RESTRICT_R}`}
      />
      <path
        {...draw('d4')}
        d={`M${rightHoopX} ${COURT.cy - RESTRICT_R} A${RESTRICT_R} ${RESTRICT_R} 0 0 0 ${rightHoopX} ${COURT.cy + RESTRICT_R}`}
      />
      <path
        {...draw('d4')}
        d={`M${LEFT} ${threeTop} H${leftCornerX} A${THREE_R} ${THREE_R} 0 0 1 ${leftCornerX} ${threeBot} H${LEFT}`}
      />
      <path
        {...draw('d4')}
        d={`M${LEFT + LENGTH} ${threeTop} H${rightCornerX} A${THREE_R} ${THREE_R} 0 0 0 ${rightCornerX} ${threeBot} H${LEFT + LENGTH}`}
      />
    </svg>
  );
}
