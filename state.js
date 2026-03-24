/* ══════════════════════════════════════════════════════════
   DELNORE Brand Engine — State Manager
   localStorage CRUD for brands, drafts, and settings
   ══════════════════════════════════════════════════════════ */

const State = {

  STORAGE_KEY: 'brand_engine_data',
  ACTIVE_KEY: 'brand_engine_active',
  DRAFT_KEY: 'brand_engine_draft',

  /* ── Core Data ── */

  getData() {
    try {
      return JSON.parse(localStorage.getItem(this.STORAGE_KEY)) || { brands: {} };
    } catch {
      return { brands: {} };
    }
  },

  setData(data) {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
  },

  /* ── Brand CRUD ── */

  getBrands() {
    return this.getData().brands || {};
  },

  getBrandList() {
    const brands = this.getBrands();
    return Object.entries(brands)
      .map(([slug, data]) => ({ slug, ...data }))
      .sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''));
  },

  getBrand(slug) {
    return this.getBrands()[slug] || null;
  },

  saveBrand(slug, brandData) {
    const data = this.getData();
    if (!data.brands) data.brands = {};
    data.brands[slug] = {
      ...brandData,
      updatedAt: new Date().toISOString(),
    };
    this.setData(data);
    return data.brands[slug];
  },

  deleteBrand(slug) {
    const data = this.getData();
    if (data.brands && data.brands[slug]) {
      delete data.brands[slug];
      this.setData(data);
    }
  },

  /* ── Active Brand ── */

  getActiveBrand() {
    return localStorage.getItem(this.ACTIVE_KEY) || null;
  },

  setActiveBrand(slug) {
    localStorage.setItem(this.ACTIVE_KEY, slug);
  },

  clearActiveBrand() {
    localStorage.removeItem(this.ACTIVE_KEY);
  },

  /* ── Draft (wizard in-progress) ── */

  getDraft() {
    try {
      return JSON.parse(localStorage.getItem(this.DRAFT_KEY));
    } catch {
      return null;
    }
  },

  saveDraft(draft) {
    localStorage.setItem(this.DRAFT_KEY, JSON.stringify({
      ...draft,
      draftUpdatedAt: new Date().toISOString(),
    }));
  },

  clearDraft() {
    localStorage.removeItem(this.DRAFT_KEY);
  },

  hasDraft() {
    return localStorage.getItem(this.DRAFT_KEY) !== null;
  },

  /* ── First Run: Load KoreDNA Demo ── */

  async loadDemoIfEmpty() {
    const brands = this.getBrands();
    if (Object.keys(brands).length > 0) return false;

    try {
      const res = await fetch('data/koredna.json');
      if (!res.ok) return false;
      const koredna = await res.json();
      this.saveBrand('koredna', koredna);
      return true;
    } catch {
      return false;
    }
  },

  /* ── Utilities ── */

  generateId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  },

  slugify(text) {
    return text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 60);
  },

  formatDate(iso) {
    if (!iso) return '—';
    const d = new Date(iso);
    return d.toLocaleDateString('en-AU', {
      day: 'numeric', month: 'short', year: 'numeric',
    });
  },

  timeAgo(iso) {
    if (!iso) return '';
    const diff = Date.now() - new Date(iso).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return 'just now';
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    const days = Math.floor(hrs / 24);
    if (days < 30) return `${days}d ago`;
    return State.formatDate(iso);
  },
};
