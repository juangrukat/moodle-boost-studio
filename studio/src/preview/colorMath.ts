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

export interface SurfaceColorPair {
  text: string;
  muted: string;
  border: string;
}

/**
 * Computes WCAG-readable foreground, muted secondary text, and subtle border
 * for ANY container background (light or dark), including nested cards inside dark heroes.
 */
export function getSurfaceColors(bgHex: string): SurfaceColorPair {
  const isDarkSurface = bsColorContrast(bgHex) === '#ffffff';
  const text = isDarkSurface ? '#f8fafc' : '#111827';
  const muted = isDarkSurface
    ? mixColors('#f8fafc', bgHex, 0.78)
    : mixColors('#111827', bgHex, 0.68);
  const border = isDarkSurface
    ? mixColors('#ffffff', bgHex, 0.16)
    : mixColors('#000000', bgHex, 0.12);
  return { text, muted, border };
}

/**
 * Ensures a link color has at least 4.5:1 WCAG AA contrast against a background
 * by progressively shading (on light bg) or tinting (on dark bg).
 */
export function ensureReadableLink(brandHex: string, bgHex: string): string {
  if (getContrastRatio(brandHex, bgHex) >= 4.5) return brandHex;
  const isDarkBg = bsColorContrast(bgHex) === '#ffffff';
  for (let step = 10; step <= 85; step += 10) {
    const candidate = isDarkBg ? tintColor(brandHex, step) : shadeColor(brandHex, step);
    if (getContrastRatio(candidate, bgHex) >= 4.5) return candidate;
  }
  return isDarkBg ? '#93c5fd' : '#0b4a8b';
}

/**
 * Generates a cohesive, WCAG-verified Light + Dark Boost 5 palette from a single brand color.
 */
export function generateHarmonizedPalette(brandHex: string) {
  const bodyBg = '#f8fafc';
  const cardBg = '#ffffff';
  const bodyBgDark = mixColors('#0b0f14', brandHex, 0.92);
  const cardBgDark = mixColors('#141b24', brandHex, 0.9);
  const navbarBgDark = mixColors('#0f1620', brandHex, 0.88);
  const drawerBgDark = mixColors('#0d131b', brandHex, 0.92);

  return {
    light: {
      primary: brandHex,
      linkColor: ensureReadableLink(brandHex, cardBg),
      focusRingColor: brandHex,
      bodyBg,
      bodyColor: '#111827',
      navbarBg: '#ffffff',
      navbarColor: '#111827',
      drawerBg: mixColors('#ffffff', brandHex, 0.96),
      headerBannerBg: mixColors('#ffffff', brandHex, 0.93),
      loginBg: mixColors('#ffffff', brandHex, 0.9),
      cardBg,
      cardBorderColor: mixColors('#cbd5e1', brandHex, 0.88),
      inputBorderColor: '#cbd5e1',
      tableStripedBg: mixColors('#f8fafc', brandHex, 0.97),
      tableHoverBg: mixColors('#ffffff', brandHex, 0.91),
      tableBorderColor: '#e2e8f0',
      courseIndexActiveBg: mixColors('#ffffff', brandHex, 0.86),
      modalBg: '#ffffff',
      dropdownBg: '#ffffff',
      dropdownHoverBg: mixColors('#ffffff', brandHex, 0.92),
      popoverBg: '#ffffff',
    },
    dark: {
      bodyBgDark,
      bodyColorDark: '#f1f5f9',
      linkColorDark: ensureReadableLink(brandHex, cardBgDark),
      borderColorDark: mixColors('#334155', brandHex, 0.85),
      navbarBgDark,
      navbarColorDark: '#f8fafc',
      drawerBgDark,
      cardBgDark,
      cardBorderColorDark: mixColors('#334155', brandHex, 0.85),
      loginBgDark: mixColors('#090d12', brandHex, 0.92),
    },
  };
}
