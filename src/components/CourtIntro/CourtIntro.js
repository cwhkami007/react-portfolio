import React, { useCallback, useEffect, useLayoutEffect, useRef } from 'react';
import CourtGeometry, { COURT } from '../CourtGeometry/CourtGeometry';

function applyRect(node, rect) {
  if (!node || !rect) return;
  node.style.top = `${rect.top}px`;
  node.style.left = `${rect.left}px`;
  node.style.width = `${rect.width}px`;
  node.style.height = `${rect.height}px`;
}

export default function CourtIntro({ logoSrc, onDone }) {
  const stageRef = useRef(null);
  const logoRef = useRef(null);

  const sync = useCallback(() => {
    const court = document.querySelector('.hero-court-wrap');
    if (!court) return;
    const box = court.getBoundingClientRect();
    applyRect(stageRef.current, box);

    const scale = Math.min(box.width / COURT.vbW, box.height / COURT.vbH);
    const ox = box.left + (box.width - COURT.vbW * scale) / 2;
    const oy = box.top + (box.height - COURT.vbH * scale) / 2;
    const r = COURT.cr * scale;
    applyRect(logoRef.current, {
      top: oy + COURT.cy * scale - r,
      left: ox + COURT.cx * scale - r,
      width: r * 2,
      height: r * 2,
    });
  }, []);

  useLayoutEffect(() => {
    sync();
    const court = document.querySelector('.hero-court-wrap');
    const ro = new ResizeObserver(sync);
    if (court) ro.observe(court);
    window.addEventListener('resize', sync);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', sync);
    };
  }, [sync]);

  useEffect(() => {
    document.body.classList.add('intro-lock');
    const done = setTimeout(() => {
      document.body.classList.remove('intro-lock');
      onDone();
    }, 2900);
    return () => {
      clearTimeout(done);
      document.body.classList.remove('intro-lock');
    };
  }, [onDone]);

  return (
    <div className="court-intro" role="presentation">
      <div className="court-intro-stage" ref={stageRef}>
        <CourtGeometry animated />
      </div>
      <div className="court-intro-logo-wrap" ref={logoRef}>
        <img className="court-intro-logo" src={logoSrc} alt="" />
      </div>
    </div>
  );
}
