import { memo, useMemo } from 'react';
import { PALETTE } from './sprites';

// Gabungkan pixel sewarna yang berurutan jadi satu <rect> supaya DOM tetap ringan.
function buildRects(rows, palette) {
  const rects = [];
  rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const ch = row[x];
      if (ch === '.' || !palette[ch]) {
        x += 1;
        continue;
      }
      let end = x + 1;
      while (end < row.length && row[end] === ch) end += 1;
      rects.push({ x, y, w: end - x, fill: palette[ch] });
      x = end;
    }
  });
  return rects;
}

function PixelSprite({ rows, scale = 4, palette, title, className, style }) {
  const rects = useMemo(
    () => buildRects(rows, palette ? { ...PALETTE, ...palette } : PALETTE),
    [rows, palette]
  );
  const w = rows[0].length;
  const h = rows.length;

  return (
    <svg
      className={className}
      style={style}
      width={w * scale}
      height={h * scale}
      viewBox={`0 0 ${w} ${h}`}
      shapeRendering="crispEdges"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {rects.map((r, i) => (
        <rect key={i} x={r.x} y={r.y} width={r.w} height={1.02} fill={r.fill} />
      ))}
    </svg>
  );
}

export default memo(PixelSprite);
