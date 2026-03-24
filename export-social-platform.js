/* ══════════════════════════════════════════════════════════
   DELNORE Brand Engine — Export: Social Platform
   Builds SMP-compatible client object + localStorage injection
   ══════════════════════════════════════════════════════════ */

const ExportSocialPlatform = {

  /* ── Build SMP Client Object ── */

  buildClientObject(brand) {
    return {
      name: brand.name || '',
      code: brand.code || '',
      brand: {
        primaryColor: brand.colours?.primary || '#09090b',
        secondaryColor: brand.colours?.secondary || '#f5f5f5',
        accentColor: brand.colours?.accent || '#3b82f6',
        fontHeading: brand.typography?.heading || 'Poppins',
        fontBody: brand.typography?.body || 'Inter',
        logoText: brand.logoText || brand.name || '',
        designNotes: brand.designNotes || '',
        voiceDescription: brand.voice?.description || '',
        dos: brand.voice?.dos || [],
        donts: brand.voice?.donts || [],
        referenceAccounts: (brand.voice?.references || []).map(r => ({
          url: r.url || '',
          note: r.note || '',
        })),
      },
      strategy: {
        platforms: brand.strategy?.platforms || [],
        contentTypes: (brand.strategy?.contentTypes || []).map(ct => ({
          id: ct.id,
          label: ct.label,
          perWeek: ct.perWeek,
        })),
        pillars: brand.strategy?.pillars || [],
        captionRange: brand.strategy?.captionRange || { min: 80, max: 220 },
        fixedHashtags: brand.strategy?.fixedHashtags || [],
      },
      team: (brand.team || []).map(m => ({
        name: m.name,
        role: m.role,
      })),
      approvalRule: brand.approvalRule || 'any',
      updatedAt: new Date().toISOString(),
    };
  },

  /* ── Get JSON String ── */

  toJSON(brand) {
    return JSON.stringify(this.buildClientObject(brand), null, 2);
  },

  /* ── Copy to Clipboard ── */

  async copyToClipboard(brand) {
    const json = this.toJSON(brand);
    try {
      await navigator.clipboard.writeText(json);
      return true;
    } catch {
      // Fallback
      const textarea = document.createElement('textarea');
      textarea.value = json;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      return true;
    }
  },

  /* ── Push to Social Platform localStorage ── */

  pushToSocialPlatform(brand) {
    const slug = State.slugify(brand.name || 'brand');
    const clientObj = this.buildClientObject(brand);
    const SMP_KEY = 'smp_data';

    try {
      // Read existing SMP data
      let smpData;
      try {
        smpData = JSON.parse(localStorage.getItem(SMP_KEY)) || {};
      } catch {
        smpData = {};
      }

      if (!smpData.clients) smpData.clients = {};

      // Inject client
      smpData.clients[slug] = clientObj;
      smpData.lastSync = new Date().toISOString();

      // Write back
      localStorage.setItem(SMP_KEY, JSON.stringify(smpData));

      return { success: true, slug, message: `"${brand.name}" pushed to Social Platform as client "${slug}"` };
    } catch (err) {
      return { success: false, slug, message: `Failed to push: ${err.message}. Use clipboard JSON instead.` };
    }
  },

  /* ── Generate Paste Instructions ── */

  getPasteInstructions(brand) {
    const slug = State.slugify(brand.name || 'brand');
    return `// Open the DELNORE Social Platform in a browser tab
// Open DevTools Console (Cmd+Option+J / Ctrl+Shift+J)
// Paste the following:

const data = JSON.parse(localStorage.getItem('smp_data') || '{"clients":{}}');
data.clients['${slug}'] = ${this.toJSON(brand)};
data.lastSync = new Date().toISOString();
localStorage.setItem('smp_data', JSON.stringify(data));
console.log('Client "${brand.name}" added. Refresh the page.');`;
  },
};
