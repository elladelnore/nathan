/* ══════════════════════════════════════════════════════════
   DELNORE Brand Engine — Export: Guidelines HTML
   Generates standalone brand guidelines page
   ══════════════════════════════════════════════════════════ */

const ExportGuidelines = {

  /* ── Generate Full HTML ── */

  generate(brand) {
    const c = brand.colours || {};
    const t = brand.typography || {};
    const v = brand.voice || {};
    const s = brand.strategy || {};
    const isEco = brand.mode === 'ecosystem';
    const textOnPrimary = ColourEngine.textColourFor(c.primary || '#09090b');
    const textOnAccent = ColourEngine.textColourFor(c.accent || '#f97316');

    const fontUrl = Config.buildFontUrl([t.heading || 'Poppins', t.body || 'Inter']);

    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${this._esc(brand.name)} — Brand Guidelines</title>
  <link rel="stylesheet" href="${fontUrl}">
  <style>
    *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
    html { font-size: 16px; -webkit-font-smoothing: antialiased; scroll-behavior: smooth; }
    body {
      font-family: '${t.body || 'Inter'}', -apple-system, BlinkMacSystemFont, sans-serif;
      color: #f5f5f5;
      background: #09090b;
      line-height: 1.6;
    }
    h1, h2, h3, h4 {
      font-family: '${t.heading || 'Poppins'}', sans-serif;
      font-weight: 700;
      line-height: 1.2;
    }
    a { color: ${c.accent || '#f97316'}; text-decoration: none; }

    /* Nav */
    .guide-nav {
      position: sticky; top: 0; z-index: 100;
      background: #0f0f0f;
      border-bottom: 1px solid rgba(255,255,255,0.06);
      padding: 0 24px;
      height: 56px;
      display: flex; align-items: center; justify-content: space-between;
      backdrop-filter: blur(12px);
    }
    .guide-nav-brand {
      font-family: '${t.heading || 'Poppins'}', sans-serif;
      font-weight: 800; font-size: 16px; letter-spacing: 0.04em;
    }
    ${isEco ? `.guide-nav-badge {
      font-size: 11px; font-weight: 600;
      padding: 3px 10px; border-radius: 999px;
      background: rgba(59,130,246,0.1); color: #3b82f6;
      font-family: '${t.heading || 'Poppins'}', sans-serif;
    }` : ''}

    /* Hero */
    .guide-hero {
      padding: 80px 24px;
      text-align: center;
      background: linear-gradient(135deg, ${c.primary || '#09090b'} 0%, #141414 100%);
      border-bottom: 3px solid ${c.accent || '#f97316'};
    }
    .guide-hero h1 { font-size: 48px; margin-bottom: 8px; color: ${textOnPrimary}; }
    .guide-hero p { font-size: 16px; color: rgba(255,255,255,0.6); }

    /* Sections */
    .guide-section {
      max-width: 900px; margin: 0 auto;
      padding: 48px 24px;
    }
    .guide-section h2 {
      font-size: 24px; margin-bottom: 24px;
      padding-bottom: 12px;
      border-bottom: 2px solid rgba(255,255,255,0.06);
    }

    /* Colour Cards */
    .colour-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); gap: 12px; }
    .colour-card {
      border-radius: 10px; overflow: hidden;
      border: 1px solid rgba(255,255,255,0.06);
    }
    .colour-card-swatch { height: 80px; }
    .colour-card-info { padding: 12px; background: #1a1a1a; }
    .colour-card-label { font-weight: 600; font-size: 13px; }
    .colour-card-hex { font-size: 12px; color: #a0a0a0; margin-top: 2px; font-family: monospace; }

    /* Font Specimen */
    .specimen { background: #141414; border: 1px solid rgba(255,255,255,0.06); border-radius: 10px; padding: 24px; margin-bottom: 16px; }
    .specimen-label { font-size: 12px; color: #a0a0a0; text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 8px; font-weight: 600; }
    .specimen-heading { font-family: '${t.heading || 'Poppins'}', sans-serif; font-size: 28px; font-weight: 700; }
    .specimen-body { font-family: '${t.body || 'Inter'}', sans-serif; font-size: 15px; color: #a0a0a0; line-height: 1.7; }

    /* Voice */
    .voice-block { font-style: italic; color: #a0a0a0; font-size: 17px; line-height: 1.7; padding: 20px; background: #141414; border-radius: 10px; border-left: 3px solid ${c.accent || '#f97316'}; margin-bottom: 24px; }
    .do-dont { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    .do-col, .dont-col { padding: 16px; border-radius: 10px; }
    .do-col { background: rgba(34,197,94,0.06); }
    .dont-col { background: rgba(239,68,68,0.06); }
    .do-col h4 { color: #22c55e; margin-bottom: 12px; font-size: 14px; text-transform: uppercase; letter-spacing: 0.06em; }
    .dont-col h4 { color: #ef4444; margin-bottom: 12px; font-size: 14px; text-transform: uppercase; letter-spacing: 0.06em; }
    .do-col li, .dont-col li { font-size: 14px; color: #a0a0a0; margin-bottom: 6px; list-style: none; padding-left: 16px; position: relative; }
    .do-col li::before { content: '✓'; position: absolute; left: 0; color: #22c55e; }
    .dont-col li::before { content: '✗'; position: absolute; left: 0; color: #ef4444; }

    /* Strategy */
    .pill { display: inline-block; padding: 4px 14px; border-radius: 999px; font-size: 13px; font-weight: 500; background: rgba(255,255,255,0.06); color: #a0a0a0; margin: 3px; }
    .pill-accent { background: rgba(${this._hexToRGBStr(c.accent || '#f97316')}, 0.12); color: ${c.accent || '#f97316'}; }
    .content-table { width: 100%; border-collapse: collapse; margin-top: 16px; }
    .content-table th { text-align: left; font-size: 12px; color: #666; text-transform: uppercase; letter-spacing: 0.06em; padding: 8px 12px; border-bottom: 1px solid rgba(255,255,255,0.06); }
    .content-table td { font-size: 14px; padding: 10px 12px; border-bottom: 1px solid rgba(255,255,255,0.04); }

    /* Footer */
    .guide-footer { text-align: center; padding: 32px; font-size: 12px; color: #666; border-top: 1px solid rgba(255,255,255,0.06); }

    @media (max-width: 640px) {
      .guide-hero h1 { font-size: 32px; }
      .do-dont { grid-template-columns: 1fr; }
      .colour-grid { grid-template-columns: repeat(2, 1fr); }
    }
    @media print {
      body { background: white; color: #1a1a1a; }
      .guide-nav { display: none; }
      .guide-hero { background: ${c.primary}; }
    }
  </style>
</head>
<body>

  <nav class="guide-nav">
    <span class="guide-nav-brand">${this._esc(brand.name)}</span>
    ${isEco ? '<span class="guide-nav-badge">DELNORE Ecosystem</span>' : ''}
  </nav>

  <header class="guide-hero">
    <h1>${this._esc(brand.logoText || brand.name)}</h1>
    <p>Brand Guidelines${brand.designNotes ? ' — ' + this._esc(brand.designNotes) : ''}</p>
  </header>

  <!-- Colours -->
  <section class="guide-section">
    <h2>Colour Palette</h2>
    <div class="colour-grid">
      ${this._colourCard('Primary', c.primary)}
      ${this._colourCard('Secondary', c.secondary)}
      ${this._colourCard('Accent', c.accent)}
    </div>
  </section>

  <!-- Typography -->
  <section class="guide-section">
    <h2>Typography</h2>
    <div class="specimen">
      <div class="specimen-label">Heading — ${t.heading || 'Poppins'}</div>
      <div class="specimen-heading">The Quick Brown Fox Jumps Over The Lazy Dog</div>
    </div>
    <div class="specimen">
      <div class="specimen-label">Body — ${t.body || 'Inter'}</div>
      <div class="specimen-body">Typography is the art and technique of arranging type to make written language legible, readable and appealing when displayed. The arrangement of type involves selecting typefaces, point sizes, line lengths, line-spacing, and letter-spacing.</div>
    </div>
  </section>

  <!-- Voice & Tone -->
  <section class="guide-section">
    <h2>Voice & Tone</h2>
    <div class="voice-block">${this._esc(v.description)}</div>
    <div class="do-dont">
      <div class="do-col">
        <h4>Do</h4>
        <ul>${(v.dos || []).map(d => `<li>${this._esc(d)}</li>`).join('')}</ul>
      </div>
      <div class="dont-col">
        <h4>Don't</h4>
        <ul>${(v.donts || []).map(d => `<li>${this._esc(d)}</li>`).join('')}</ul>
      </div>
    </div>
  </section>

  <!-- Strategy -->
  <section class="guide-section">
    <h2>Content Strategy</h2>

    <h3 style="font-size:16px;margin-bottom:12px;color:#a0a0a0">Platforms</h3>
    <div style="margin-bottom:24px">
      ${(s.platforms || []).map(p => `<span class="pill pill-accent">${p}</span>`).join('')}
    </div>

    <h3 style="font-size:16px;margin-bottom:12px;color:#a0a0a0">Content Types</h3>
    <table class="content-table">
      <thead><tr><th>Type</th><th>Per Week</th></tr></thead>
      <tbody>${(s.contentTypes || []).map(ct => `<tr><td>${this._esc(ct.label)}</td><td>${ct.perWeek}</td></tr>`).join('')}</tbody>
    </table>

    <h3 style="font-size:16px;margin:24px 0 12px;color:#a0a0a0">Content Pillars</h3>
    <div>${(s.pillars || []).map(p => `<span class="pill">${this._esc(p)}</span>`).join('')}</div>

    <h3 style="font-size:16px;margin:24px 0 12px;color:#a0a0a0">Hashtags</h3>
    <div>${(s.fixedHashtags || []).map(h => `<span class="pill pill-accent">${this._esc(h)}</span>`).join('')}</div>

    <p style="margin-top:16px;font-size:14px;color:#666">Caption range: ${s.captionRange?.min || 80}–${s.captionRange?.max || 220} words</p>
  </section>

  <footer class="guide-footer">
    ${this._esc(brand.name)} Brand Guidelines — Generated by DELNORE Brand Engine — ${new Date().toLocaleDateString('en-AU', { day: 'numeric', month: 'long', year: 'numeric' })}
  </footer>

</body>
</html>`;
  },

  /* ── Download HTML File ── */

  download(brand) {
    const html = this.generate(brand);
    const slug = State.slugify(brand.name || 'brand');
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${slug}-brand-guidelines.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  },

  /* ── Get Blob URL for Preview ── */

  getPreviewUrl(brand) {
    const html = this.generate(brand);
    const blob = new Blob([html], { type: 'text/html' });
    return URL.createObjectURL(blob);
  },

  /* ── Helpers ── */

  _esc(str) {
    const div = document.createElement('div');
    div.textContent = str || '';
    return div.innerHTML;
  },

  _colourCard(label, hex) {
    hex = hex || '#333333';
    return `
      <div class="colour-card">
        <div class="colour-card-swatch" style="background:${hex}"></div>
        <div class="colour-card-info">
          <div class="colour-card-label">${label}</div>
          <div class="colour-card-hex">${hex.toUpperCase()}</div>
        </div>
      </div>`;
  },

  _hexToRGBStr(hex) {
    const rgb = ColourEngine.hexToRGB(hex || '#f97316');
    return `${rgb.r}, ${rgb.g}, ${rgb.b}`;
  },
};
