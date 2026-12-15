import React, { useEffect, useState } from 'react';

const APPS = [
  { src: '/software/photoshop.png', alt: 'Photoshop' },
  { src: '/software/blender.png', alt: 'Blender' },
  { src: '/software/after-effects.png', alt: 'After Effects' },
  { src: '/software/fl-studio.jpg', alt: 'FL Studio' },
  { src: '/software/illustrator.png', alt: 'Illustrator' },
  { src: '/software/aseprite.png', alt: 'Aseprite' },
  { src: '/software/premiere.png', alt: 'Premiere Pro' },
  { src: '/software/indesign.png', alt: 'InDesign' },
  { src: '/software/lightroom.png', alt: 'Lightroom Classic' },
];

function sample(d, w, x, y) {
  const i = (y * w + x) * 4;
  return [d[i], d[i + 1], d[i + 2]];
}

function knockBackdrop(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const maxEdge = 256;
      const scale = Math.min(1, maxEdge / Math.max(img.naturalWidth, img.naturalHeight));
      const canvas = document.createElement('canvas');
      const w = Math.max(1, Math.round(img.naturalWidth * scale));
      const h = Math.max(1, Math.round(img.naturalHeight * scale));
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, w, h);
      const imageData = ctx.getImageData(0, 0, w, h);
      const d = imageData.data;
      const corners = [
        [1, 1],
        [w - 2, 1],
        [1, h - 2],
        [w - 2, h - 2],
      ];
      const avg = corners
        .map(([x, y]) => sample(d, w, x, y))
        .reduce((acc, c) => [acc[0] + c[0], acc[1] + c[1], acc[2] + c[2]], [0, 0, 0])
        .map((v) => v / 4);
      const lum = (avg[0] + avg[1] + avg[2]) / 3;
      const isWhite = lum > 238;
      const isBlack = lum < 24;
      if (!isWhite && !isBlack) {
        resolve(src);
        return;
      }
      const match = (i) => {
        const r = d[i];
        const g = d[i + 1];
        const b = d[i + 2];
        const l = (r + g + b) / 3;
        const sat = Math.max(r, g, b) - Math.min(r, g, b);
        if (isWhite) return l > 220 && sat < 46;
        return l < 32 && sat < 38;
      };
      const seen = new Uint8Array(w * h);
      const stack = corners.filter(([x, y]) => match((y * w + x) * 4));
      while (stack.length) {
        const [x, y] = stack.pop();
        const idx = y * w + x;
        if (seen[idx]) continue;
        seen[idx] = 1;
        const i = idx * 4;
        if (!match(i)) continue;
        d[i + 3] = 0;
        if (x > 0) stack.push([x - 1, y]);
        if (x < w - 1) stack.push([x + 1, y]);
        if (y > 0) stack.push([x, y - 1]);
        if (y < h - 1) stack.push([x, y + 1]);
      }
      ctx.putImageData(imageData, 0, 0);
      resolve(canvas.toDataURL('image/png'));
    };
    img.onerror = () => resolve(src);
    img.src = src;
  });
}

function CutoutLogo({ src, alt, className }) {
  const [cutout, setCutout] = useState('');

  useEffect(() => {
    let alive = true;
    knockBackdrop(src).then((url) => {
      if (alive) setCutout(url);
    });
    return () => {
      alive = false;
    };
  }, [src]);

  if (!cutout) return <span className={className} aria-hidden="true" />;

  return <img className={className} src={cutout} alt={alt} draggable="false" />;
}

export default function SoftwareMarks() {
  return (
    <div className="software-marks" aria-label="Software">
      {APPS.map((app) => (
        <CutoutLogo key={app.alt} src={app.src} alt={app.alt} className="software-mark" />
      ))}
    </div>
  );
}
