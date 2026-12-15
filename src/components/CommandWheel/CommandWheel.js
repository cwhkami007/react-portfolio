import React, { useEffect, useMemo, useRef, useState } from 'react';

export default function CommandWheel({ items, activeId, onChange, locked }) {
  const activeIndex = Math.max(
    0,
    items.findIndex((item) => item.id === activeId)
  );
  const wheelRef = useRef(null);
  const lastTick = useRef(0);
  const [compact, setCompact] = useState(false);

  const activeRef = useRef(activeIndex);
  activeRef.current = activeIndex;

  useEffect(() => {
    const onResize = () => setCompact(window.innerWidth < 900);
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const rotate = (dir) => {
    const next = (activeRef.current + dir + items.length) % items.length;
    onChange(items[next].id);
  };

  const positioned = useMemo(() => {
    const n = items.length;
    return items.map((item, i) => {
      let d = i - activeIndex;
      if (d > n / 2) d -= n;
      if (d < -n / 2) d += n;
      const slots = compact
        ? {
            [-1]: { x: -130, y: 6, scale: 0.94, rot: -8 },
            0: { x: 0, y: 0, scale: 1, rot: 3 },
            1: { x: 130, y: 8, scale: 0.94, rot: 9 },
          }
        : {
            [-2]: { x: -360, y: 10, scale: 0.9, rot: -11 },
            [-1]: { x: -196, y: -4, scale: 0.96, rot: 6 },
            0: { x: 0, y: 0, scale: 1, rot: -3 },
            1: { x: 196, y: 8, scale: 0.96, rot: 8 },
            2: { x: 360, y: -6, scale: 0.9, rot: -9 },
          };
      const slot = slots[d] || { x: 0, y: 80, scale: 0.7, rot: 0 };
      return {
        ...item,
        d,
        hidden: Math.abs(d) > (compact ? 1 : 2),
        x: slot.x,
        y: slot.y,
        scale: slot.scale,
        rot: slot.rot,
        z: 30 - Math.abs(d),
      };
    });
  }, [items, activeIndex, compact]);

  useEffect(() => {
    const onKey = (e) => {
      if (locked) return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        rotate(-1);
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        rotate(1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [locked, items, onChange]);

  useEffect(() => {
    const node = wheelRef.current;
    if (!node) return undefined;
    const onWheel = (e) => {
      if (locked) return;
      e.preventDefault();
      const now = Date.now();
      if (now - lastTick.current < 240) return;
      const delta = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(delta) < 6) return;
      lastTick.current = now;
      rotate(delta > 0 ? 1 : -1);
    };
    node.addEventListener('wheel', onWheel, { passive: false });
    return () => node.removeEventListener('wheel', onWheel);
  }, [locked, items, onChange]);

  return (
    <nav
      className={`cmd-wheel${locked ? ' is-locked' : ''}`}
      ref={wheelRef}
      aria-label="Work command wheel"
    >
      <button
        type="button"
        className="cmd-arrow cmd-arrow-left cursor-target"
        onClick={() => rotate(-1)}
        aria-label="Previous work set"
      >
        ‹
      </button>
      <div className="cmd-stage">
        {positioned.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`cmd-item cursor-target${item.d === 0 ? ' on' : ''}${item.hidden ? ' is-far' : ''}`}
            style={{
              transform: `translate(-50%, 0) translate(${item.x}px, ${item.y}px) rotate(${item.rot}deg) scale(${item.scale})`,
              zIndex: item.z,
            }}
            tabIndex={item.hidden ? -1 : 0}
            onClick={() => onChange(item.id)}
            aria-current={item.d === 0 ? 'true' : undefined}
          >
            <span className="cmd-paint" aria-hidden="true" />
            <span className="cmd-index">
              {String(items.findIndex((entry) => entry.id === item.id) + 1).padStart(2, '0')}
            </span>
            <span className="cmd-label">{item.label}</span>
          </button>
        ))}
      </div>
      <button
        type="button"
        className="cmd-arrow cmd-arrow-right cursor-target"
        onClick={() => rotate(1)}
        aria-label="Next work set"
      >
        ›
      </button>
      <div className="cmd-hint">SCROLL · ← →</div>
    </nav>
  );
}
