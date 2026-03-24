/* ══════════════════════════════════════════════════════════
   DELNORE Brand Engine — Colour Engine
   HSL Math, Purple Filter, Palette Generation, Contrast
   ══════════════════════════════════════════════════════════ */

const ColourEngine = {

  /* ── Hex ↔ HSL Conversion ── */

  hexToRGB(hex) {
    hex = hex.replace('#', '');
    if (hex.length === 3) hex = hex.split('').map(c => c + c).join('');
    const n = parseInt(hex, 16);
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
  },

  rgbToHex(r, g, b) {
    return '#' + [r, g, b].map(v =>
      Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')
    ).join('');
  },

  hexToHSL(hex) {
    const { r, g, b } = this.hexToRGB(hex);
    const r1 = r / 255, g1 = g / 255, b1 = b / 255;
    const max = Math.max(r1, g1, b1), min = Math.min(r1, g1, b1);
    const l = (max + min) / 2;
    let h = 0, s = 0;

    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r1: h = ((g1 - b1) / d + (g1 < b1 ? 6 : 0)) / 6; break;
        case g1: h = ((b1 - r1) / d + 2) / 6; break;
        case b1: h = ((r1 - g1) / d + 4) / 6; break;
      }
    }

    return {
      h: Math.round(h * 360),
      s: Math.round(s * 100),
      l: Math.round(l * 100),
    };
  },

  hslToHex(h, s, l) {
    h = ((h % 360) + 360) % 360;
    s = Math.max(0, Math.min(100, s)) / 100;
    l = Math.max(0, Math.min(100, l)) / 100;

    const c = (1 - Math.abs(2 * l - 1)) * s;
    const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
    const m = l - c / 2;
    let r = 0, g = 0, b = 0;

    if (h < 60)       { r = c; g = x; }
    else if (h < 120) { r = x; g = c; }
    else if (h < 180) { g = c; b = x; }
    else if (h < 240) { g = x; b = c; }
    else if (h < 300) { r = x; b = c; }
    else              { r = c; b = x; }

    return this.rgbToHex(
      Math.round((r + m) * 255),
      Math.round((g + m) * 255),
      Math.round((b + m) * 255)
    );
  },

  /* ── Purple Filter ── */
  /* DELNORE rule: no purple ever. Hue 260-310 is rejected. */

  filterPurple(hue) {
    hue = ((hue % 360) + 360) % 360;
    if (hue >= 260 && hue <= 310) {
      return hue < 285 ? 259 : 311;
    }
    return hue;
  },

  isPurple(hex) {
    const { h, s } = this.hexToHSL(hex);
    return s > 10 && h >= 260 && h <= 310;
  },

  safeguard(hex) {
    const { h, s, l } = this.hexToHSL(hex);
    if (s <= 10) return hex; // achromatic, skip
    const safeH = this.filterPurple(h);
    if (safeH === h) return hex;
    return this.hslToHex(safeH, s, l);
  },

  /* ── Palette Generation (Independent Mode) ── */

  generatePalette(seedHex) {
    const safe = this.safeguard(seedHex);
    const { h, s, l } = this.hexToHSL(safe);

    return {
      primary:   safe,
      secondary: this.hslToHex(h, Math.max(s - 30, 5), Math.min(l + 40, 95)),
      accent:    this.hslToHex(this.filterPurple((h + 30) % 360), Math.min(s + 5, 100), Math.max(Math.min(l, 60), 40)),
      light:     this.hslToHex(h, Math.max(s - 40, 5), 95),
      dark:      this.hslToHex(h, Math.max(s - 10, 5), 10),
    };
  },

  /* ── Ecosystem Mode: Derive from Core ── */

  deriveFromCore(coreHex) {
    const { h, s, l } = this.hexToHSL(coreHex);
    return {
      primary:   coreHex,
      secondary: '#09090b', // SOUL black
      accent:    this.hslToHex(h, Math.max(s - 15, 10), Math.min(l + 15, 70)),
    };
  },

  /* ── Contrast & Accessibility ── */

  relativeLuminance(hex) {
    const { r, g, b } = this.hexToRGB(hex);
    const [rs, gs, bs] = [r, g, b].map(c => {
      c = c / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
  },

  contrastRatio(hex1, hex2) {
    const l1 = this.relativeLuminance(hex1);
    const l2 = this.relativeLuminance(hex2);
    const lighter = Math.max(l1, l2);
    const darker = Math.min(l1, l2);
    return (lighter + 0.05) / (darker + 0.05);
  },

  textColourFor(bgHex) {
    return this.contrastRatio(bgHex, '#ffffff') > 4.5 ? '#ffffff' : '#0a0a0a';
  },

  /* ── Harmony Suggestions ── */

  complementary(hex) {
    const { h, s, l } = this.hexToHSL(hex);
    return this.hslToHex(this.filterPurple((h + 180) % 360), s, l);
  },

  analogous(hex) {
    const { h, s, l } = this.hexToHSL(hex);
    return [
      this.hslToHex(this.filterPurple((h + 30) % 360), s, l),
      this.hslToHex(this.filterPurple((h - 30 + 360) % 360), s, l),
    ];
  },

  splitComplementary(hex) {
    const { h, s, l } = this.hexToHSL(hex);
    return [
      this.hslToHex(this.filterPurple((h + 150) % 360), s, l),
      this.hslToHex(this.filterPurple((h + 210) % 360), s, l),
    ];
  },

  /* ── Tints & Shades ── */

  tint(hex, amount = 20) {
    const { h, s, l } = this.hexToHSL(hex);
    return this.hslToHex(h, s, Math.min(l + amount, 97));
  },

  shade(hex, amount = 20) {
    const { h, s, l } = this.hexToHSL(hex);
    return this.hslToHex(h, s, Math.max(l - amount, 3));
  },
};
