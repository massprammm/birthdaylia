/**
 * Pixel Art System
 * Render sprite dari string array ke SVG dengan outline konsisten
 */

// Palet warna maksimal 8 warna (sesuai AGENTS.md requirement)
export const PALETTE = {
  0: 'transparent',      // Kosong
  1: '#4A2E35',         // Outline/text (color-text)
  2: '#6B4A3A',         // Rambut coklat / kopi
  3: '#FFD6E5',         // Pink pastel
  4: '#FF8FBA',         // Pink dark
  5: '#FFF7F0',         // Cream / kulit
  6: '#FFFFFF',         // Putih
  7: '#B8D8A8',         // Matcha hijau
};

/**
 * Render pixel art sprite ke SVG
 * @param {string[]} sprite - Array of strings, setiap char = 1 pixel
 * @param {number} scale - Integer scale (1 = 1px, 2 = 2px, dst)
 * @param {object} options - { outline: boolean, shadow: boolean }
 * @returns {string} SVG markup
 */
export function renderSprite(sprite, scale = 4, options = {}) {
  const { outline = true, shadow = false } = options;
  
  const height = sprite.length;
  const width = sprite[0]?.length || 0;
  
  const svgWidth = width * scale;
  const svgHeight = height * scale;
  
  let pixels = '';
  
  // Render pixels
  sprite.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      const colorKey = row[x];
      const color = PALETTE[colorKey] || PALETTE[0];
      
      if (color !== 'transparent') {
        pixels += `<rect x="${x * scale}" y="${y * scale}" width="${scale}" height="${scale}" fill="${color}" />`;
        
        // Add outline untuk non-transparent pixels
        if (outline && colorKey !== '0') {
          pixels += `<rect x="${x * scale}" y="${y * scale}" width="${scale}" height="${scale}" fill="none" stroke="${PALETTE[1]}" stroke-width="0.5" />`;
        }
      }
    }
  });
  
  return `
    <svg width="${svgWidth}" height="${svgHeight}" viewBox="0 0 ${svgWidth} ${svgHeight}" xmlns="http://www.w3.org/2000/svg">
      ${shadow ? `<filter id="pixelShadow"><feDropShadow dx="2" dy="2" stdDeviation="1" flood-opacity="0.2"/></filter>` : ''}
      <g ${shadow ? 'filter="url(#pixelShadow)"' : ''}>
        ${pixels}
      </g>
    </svg>
  `;
}

/**
 * Sprite library (akan dipopulate setelah P0 selesai)
 */
export const SPRITES = {
  // Character Lia 16x24 (akan dibuat setelah P0)
  lia_idle: [],
  
  // Items (akan dibuat setelah P0)
  coffee_cup: [],
  matcha_cup: [],
  jar: [],
  stool: [],
  heart_empty: [],
  heart_filled: [],
  
  // UI elements
  checkmark: [
    '00011000',
    '00011100',
    '00111100',
    '01111000',
    '11110000',
    '11100000',
    '01000000',
  ],
};

/**
 * Helper: convert sprite string to React component
 */
export function SpriteComponent({ sprite, scale = 4, ...props }) {
  const svgMarkup = renderSprite(sprite, scale);
  return <div dangerouslySetInnerHTML={{ __html: svgMarkup }} {...props} />;
}
