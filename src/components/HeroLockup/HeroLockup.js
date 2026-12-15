import React, { useEffect, useState } from 'react';

function cutBlack(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const d = imageData.data;
      const w = canvas.width;
      const h = canvas.height;
      const isBg = (i) => {
        const r = d[i];
        const g = d[i + 1];
        const b = d[i + 2];
        const l = (r + g + b) / 3;
        const sat = Math.max(r, g, b) - Math.min(r, g, b);
        return l < 28 && sat < 22;
      };
      const seen = new Uint8Array(w * h);
      const stack = [
        [0, 0],
        [w - 1, 0],
        [0, h - 1],
        [w - 1, h - 1],
      ];
      while (stack.length) {
        const [x, y] = stack.pop();
        const idx = y * w + x;
        if (seen[idx]) continue;
        seen[idx] = 1;
        const i = idx * 4;
        if (!isBg(i)) continue;
        d[i + 3] = 0;
        if (x > 0) stack.push([x - 1, y]);
        if (x < w - 1) stack.push([x + 1, y]);
        if (y > 0) stack.push([x, y - 1]);
        if (y < h - 1) stack.push([x, y + 1]);
      }
      let minX = w;
      let minY = h;
      let maxX = 0;
      let maxY = 0;
      for (let y = 0; y < h; y += 1) {
        for (let x = 0; x < w; x += 1) {
          if (d[(y * w + x) * 4 + 3] < 12) continue;
          if (x < minX) minX = x;
          if (y < minY) minY = y;
          if (x > maxX) maxX = x;
          if (y > maxY) maxY = y;
        }
      }
      ctx.putImageData(imageData, 0, 0);
      if (maxX <= minX || maxY <= minY) {
        resolve({ src: canvas.toDataURL('image/png'), width: canvas.width });
        return;
      }
      const pad = 8;
      const sx = Math.max(0, minX - pad);
      const sy = Math.max(0, minY - pad);
      const sw = Math.min(w - sx, maxX - minX + 1 + pad * 2);
      const sh = Math.min(h - sy, maxY - minY + 1 + pad * 2);
      const cropped = document.createElement('canvas');
      cropped.width = sw;
      cropped.height = sh;
      const cropCtx = cropped.getContext('2d');
      cropCtx.imageSmoothingEnabled = false;
      cropCtx.drawImage(canvas, sx, sy, sw, sh, 0, 0, sw, sh);
      resolve({ src: cropped.toDataURL('image/png'), width: sw });
    };
    img.onerror = () => resolve({ src, width: 744 });
    img.src = src;
  });
}

export default function HeroLockup() {
  const [cut, setCut] = useState(null);

  useEffect(() => {
    let alive = true;
    cutBlack('/hero/lockup.png?v=2').then((next) => {
      if (alive) setCut(next);
    });
    return () => {
      alive = false;
    };
  }, []);

  return (
    <h1 className="hero-lockup" style={cut ? { width: `min(${cut.width}px, 86vw)` } : undefined}>
      {cut ? <img src={cut.src} alt="Christian Hui, Double Bang Designs" /> : null}
    </h1>
  );
}
