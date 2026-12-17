/**
 * Bootstrap 5 color contrast, tint/shade, and WCAG AA/AAA contrast utilities.
 * Mirrors Moodle 5+ Bootstrap 5 SCSS color-contrast(), tint-color(), and shade-color().
 */

export interface Rgb {
  r: number;
  g: number;
  b: number;
}

export function parseHex(hex: string): Rgb | null {
  const clean = hex.replace('#', '').trim();
  if (/^[0-9a-fA-F]{3}$/.test(clean)) {
    return {
      r: parseInt(clean[0] + clean[0], 16),
      g: parseInt(clean[1] + clean[1], 16),
      b: parseInt(clean[2] + clean[2], 16),
    };
  }
  if (/^[0-9a-fA-F]{6}$/.test(clean)) {
    return {
      r: parseInt(clean.slice(0, 2), 16),
      g: parseInt(clean.slice(2, 4), 16),
      b: parseInt(clean.slice(4, 6), 16),
    };
  }
  return null;
}

function toHexByte(n: number): string {
  return Math.max(0, Math.min(255, Math.round(n)))
    .toString(16)
    .padStart(2, '0');
}

export function rgbToHex({ r, g, b }: Rgb): string {
  return `#${toHexByte(r)}${toHexByte(g)}${toHexByte(b)}`;
}

export function mixColors(hexA: string, hexB: string, weightA: number): string {
  const a = parseHex(hexA);
  const b = parseHex(hexB);
  if (!a || !b) return hexA;
  const w = Math.max(0, Math.min(1, weightA));
  return rgbToHex({
    r: a.r * w + b.r * (1 - w),
    g: a.g * w + b.g * (1 - w),
    b: a.b * w + b.b * (1 - w),
  });
}

/** Bootstrap 5 tint-color($color, $weight) — mixes with white */
export function tintColor(hex: string, weightPercent: number): string {
  return mixColors('#ffffff', hex, weightPercent / 100);
}

/** Bootstrap 5 shade-color($color, $weight) — mixes with black */
export function shadeColor(hex: string, weightPercent: number): string {
  return mixColors('#000000', hex, weightPercent / 100);
}

export function relativeLuminance(hex: string): number {
  const rgb = parseHex(hex);
  if (!rgb) return 0;
  const channel = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * channel(rgb.r) + 0.7152 * channel(rgb.g) + 0.0722 * channel(rgb.b);
}

export function getContrastRatio(hexA: string, hexB: string): number {
  const l1 = relativeLuminance(hexA);
  const l2 = relativeLuminance(hexB);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

/** Bootstrap 5 color-contrast($bg): picks #ffffff or #000000 with higher WCAG contrast */
export function bsColorContrast(bgHex: string): '#ffffff' | '#000000' {
  const whiteRatio = getContrastRatio('#ffffff', bgHex);
  const blackRatio = getContrastRatio('#000000', bgHex);
  return whiteRatio >= blackRatio ? '#ffffff' : '#000000';
}

export function wcagGrade(ratio: number): 'AAA' | 'AA' | 'AA-Large' | 'Fail' {
  if (ratio >= 7) return 'AAA';
  if (ratio >= 4.5) return 'AA';
  if (ratio >= 3) return 'AA-Large';
  return 'Fail';
}
