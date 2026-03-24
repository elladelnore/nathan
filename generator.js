/* ══════════════════════════════════════════════════════════
   DELNORE Brand Engine — Generator
   Input Analysis + Draft Assembly from Presets
   ══════════════════════════════════════════════════════════ */

const Generator = {

  /* ── Pass 1: Analyze Input ── */

  analyzeInput(brief, brandName = '') {
    const text = (brief || '').trim();
    const analysis = {
      brief: text,
      brandName: brandName || this._extractBrandName(text),
      industry: Presets.detectIndustry(text),
      colourHints: this._detectColours(text),
      toneHints: this._detectTone(text),
      urls: this._extractUrls(text),
    };
    return analysis;
  },

  /* ── Pass 2: Assemble Draft ── */

  assembleDraft(analysis, mode = 'independent') {
    const preset = Presets.get(analysis.industry);
    const name = analysis.brandName || 'New Brand';
    const slug = State.slugify(name);

    // Determine colours
    let colours;
    if (mode === 'ecosystem') {
      const core = Config.cores[preset.ecosystemCore] || Config.cores[0];
      colours = ColourEngine.deriveFromCore(core.hex);
      colours.coreIndex = preset.ecosystemCore;
    } else {
      const seed = analysis.colourHints.length > 0
        ? analysis.colourHints[0]
        : preset.colourSeed;
      colours = ColourEngine.generatePalette(seed);
    }

    // Determine fonts
    const fonts = mode === 'ecosystem'
      ? { heading: Config.ecosystemFonts.heading, body: Config.ecosystemFonts.body }
      : { heading: preset.fontPair.heading, body: preset.fontPair.body };

    // Adjust voice based on tone hints
    let voice = preset.voice;
    if (analysis.toneHints.length > 0) {
      voice = analysis.toneHints.join(', ') + '. ' + voice;
    }

    // Build reference accounts from URLs
    const references = analysis.urls.map(url => ({
      url,
      note: 'Extracted from brief',
    }));

    // Assemble the brand object
    const brand = {
      name,
      code: mode === 'ecosystem' ? String(colours.coreIndex || 0) : slug.slice(0, 6).toUpperCase(),
      mode,
      industry: analysis.industry,
      colours: {
        primary: colours.primary,
        secondary: colours.secondary,
        accent: colours.accent,
      },
      typography: {
        heading: fonts.heading,
        body: fonts.body,
      },
      logoText: name,
      designNotes: '',
      voice: {
        description: voice,
        dos: [...preset.dos],
        donts: [...preset.donts],
        references,
      },
      strategy: {
        platforms: [...preset.platforms],
        contentTypes: preset.contentMix.map(ct => ({ ...ct })),
        pillars: [...preset.pillars],
        captionRange: { ...preset.captionRange },
        fixedHashtags: [...preset.hashtagStems],
      },
      team: [],
      approvalRule: 'any',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    // If ecosystem mode, store core index
    if (mode === 'ecosystem') {
      brand.coreIndex = colours.coreIndex;
    }

    return brand;
  },

  /* ── Full Generate (Pass 1 + Pass 2) ── */

  generate(brief, brandName, mode) {
    const analysis = this.analyzeInput(brief, brandName);
    const draft = this.assembleDraft(analysis, mode);
    return draft;
  },

  /* ── Internal: Extract Brand Name ── */

  _extractBrandName(text) {
    // Look for patterns like "called X", "named X", "brand X", or quoted names
    const patterns = [
      /(?:called|named|brand|for)\s+"([^"]+)"/i,
      /(?:called|named|brand|for)\s+(\S+)/i,
      /"([^"]+)"/,
    ];
    for (const pattern of patterns) {
      const match = text.match(pattern);
      if (match) return match[1];
    }
    return '';
  },

  /* ── Internal: Detect Colour Hints ── */

  _detectColours(text) {
    const colours = [];

    // Hex codes
    const hexMatches = text.match(/#[0-9a-fA-F]{3,6}/g);
    if (hexMatches) colours.push(...hexMatches.map(h => ColourEngine.safeguard(h)));

    // Named colours
    const colourMap = {
      'red': '#ef4444', 'blue': '#3b82f6', 'green': '#22c55e',
      'orange': '#f97316', 'yellow': '#facc15', 'pink': '#ec4899',
      'teal': '#14b8a6', 'coral': '#fb7185', 'amber': '#d97706',
      'gold': '#ca8a04', 'black': '#09090b', 'white': '#f5f5f5',
      'navy': '#1e40af', 'rust': '#c2410c', 'mint': '#2dd4bf',
    };

    const lower = text.toLowerCase();
    for (const [name, hex] of Object.entries(colourMap)) {
      if (lower.includes(name)) colours.push(hex);
    }

    return colours;
  },

  /* ── Internal: Detect Tone ── */

  _detectTone(text) {
    const tones = [];
    const toneWords = {
      'bold': 'Bold', 'minimal': 'Minimal', 'playful': 'Playful',
      'corporate': 'Corporate', 'friendly': 'Friendly', 'serious': 'Serious',
      'edgy': 'Edgy', 'luxurious': 'Luxurious', 'professional': 'Professional',
      'casual': 'Casual', 'warm': 'Warm', 'clean': 'Clean',
      'modern': 'Modern', 'classic': 'Classic', 'fun': 'Fun',
    };

    const lower = text.toLowerCase();
    for (const [word, label] of Object.entries(toneWords)) {
      if (lower.includes(word)) tones.push(label);
    }

    return tones;
  },

  /* ── Internal: Extract URLs ── */

  _extractUrls(text) {
    const urlPattern = /https?:\/\/[^\s<>"{}|\\^`\[\]]+/g;
    return (text.match(urlPattern) || []);
  },
};
