/* ══════════════════════════════════════════════════════════
   DELNORE Brand Engine — Wizard Controller
   Step Navigation, Validation, Live Preview, Data Binding
   ══════════════════════════════════════════════════════════ */

const Wizard = {

  currentStep: 1,
  totalSteps: 7,
  draft: null,
  editSlug: null, // set if editing existing brand

  /* ── Init ── */

  init() {
    // Load draft or redirect
    this.draft = State.getDraft();
    this.editSlug = Router.getParam('brand') || null;

    if (!this.draft && this.editSlug) {
      const existing = State.getBrand(this.editSlug);
      if (existing) {
        this.draft = { ...existing };
        State.saveDraft(this.draft);
      }
    }

    if (!this.draft) {
      Router.navigate('generate.html');
      return;
    }

    this.renderStepIndicator();
    this.populateAllSteps();
    this.goToStep(1);
  },

  /* ── Step Navigation ── */

  goToStep(n) {
    if (n < 1 || n > this.totalSteps) return;
    this.currentStep = n;

    // Update panels
    document.querySelectorAll('.wizard-panel').forEach(p => {
      p.classList.toggle('active', parseInt(p.dataset.step) === n);
    });

    // Update step indicator
    document.querySelectorAll('.wizard-step').forEach(s => {
      const stepNum = parseInt(s.dataset.stepNum);
      s.classList.toggle('active', stepNum === n);
      s.classList.toggle('completed', stepNum < n);
    });

    // Update nav buttons
    const prevBtn = document.getElementById('wizard-prev');
    const nextBtn = document.getElementById('wizard-next');
    if (prevBtn) prevBtn.style.visibility = n === 1 ? 'hidden' : 'visible';
    if (nextBtn) {
      if (n === this.totalSteps) {
        nextBtn.classList.add('hidden');
      } else {
        nextBtn.classList.remove('hidden');
        nextBtn.textContent = 'Next →';
      }
    }

    // Show/hide save button on last step
    const saveBtn = document.getElementById('wizard-save');
    if (saveBtn) saveBtn.classList.toggle('hidden', n !== this.totalSteps);

    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  next() {
    this.collectCurrentStep();
    State.saveDraft(this.draft);
    if (this.currentStep < this.totalSteps) {
      if (this.currentStep === this.totalSteps - 1) {
        this.populateReview();
      }
      this.goToStep(this.currentStep + 1);
    }
  },

  prev() {
    this.collectCurrentStep();
    State.saveDraft(this.draft);
    if (this.currentStep > 1) {
      this.goToStep(this.currentStep - 1);
    }
  },

  /* ── Render Step Indicator ── */

  renderStepIndicator() {
    const labels = ['Overview', 'Colours', 'Type', 'Voice', 'Strategy', 'Team', 'Review'];
    const container = document.getElementById('wizard-steps');
    if (!container) return;

    container.innerHTML = labels.map((label, i) => {
      const num = i + 1;
      const line = i > 0 ? '<div class="wizard-step-line"></div>' : '';
      return `
        ${line}
        <div class="wizard-step" data-step-num="${num}" onclick="Wizard.jumpTo(${num})">
          <div class="wizard-step-wrap">
            <div class="wizard-step-dot">${num}</div>
          </div>
        </div>
      `;
    }).join('');
  },

  jumpTo(n) {
    this.collectCurrentStep();
    State.saveDraft(this.draft);
    if (n === this.totalSteps) this.populateReview();
    this.goToStep(n);
  },

  /* ── Populate Steps from Draft ── */

  populateAllSteps() {
    const d = this.draft;

    // Step 1: Overview
    this._setVal('brand-name-input', d.name || '');
    this._setVal('brand-code-input', d.code || '');
    this._setVal('brand-tagline-input', d.designNotes || '');
    const modeBadge = document.getElementById('mode-badge');
    if (modeBadge) {
      modeBadge.textContent = d.mode === 'ecosystem' ? 'Ecosystem' : 'Independent';
      modeBadge.className = d.mode === 'ecosystem' ? 'badge badge-accent' : 'badge badge-neutral';
    }

    // Step 2: Colours
    this.populateColours();

    // Step 3: Typography
    this.populateTypography();

    // Step 4: Voice
    this._setVal('voice-desc', d.voice?.description || '');
    this.populateDynamicList('dos-list', d.voice?.dos || []);
    this.populateDynamicList('donts-list', d.voice?.donts || []);
    this.populateRefList(d.voice?.references || []);

    // Step 5: Strategy
    this.populatePlatforms();
    this.populateContentTypes();
    this.populateDynamicList('pillars-list', d.strategy?.pillars || []);
    this._setVal('caption-min', d.strategy?.captionRange?.min || 80);
    this._setVal('caption-max', d.strategy?.captionRange?.max || 220);
    this._setVal('hashtags-input', (d.strategy?.fixedHashtags || []).join(', '));

    // Step 6: Team
    this.populateTeam();
    this._setVal('approval-rule', d.approvalRule || 'any');
  },

  /* ── Colour Population ── */

  populateColours() {
    const d = this.draft;
    const ecosystemSection = document.getElementById('colour-ecosystem');
    const independentSection = document.getElementById('colour-independent');

    if (d.mode === 'ecosystem') {
      if (ecosystemSection) ecosystemSection.classList.remove('hidden');
      if (independentSection) independentSection.classList.add('hidden');
      this.renderCoreGrid();
    } else {
      if (ecosystemSection) ecosystemSection.classList.add('hidden');
      if (independentSection) independentSection.classList.remove('hidden');
      this._setVal('colour-primary', d.colours?.primary || '#3b82f6');
      this._setVal('colour-secondary', d.colours?.secondary || '#09090b');
      this._setVal('colour-accent', d.colours?.accent || '#f97316');
      this._setVal('hex-primary', d.colours?.primary || '#3b82f6');
      this._setVal('hex-secondary', d.colours?.secondary || '#09090b');
      this._setVal('hex-accent', d.colours?.accent || '#f97316');
    }
    this.updatePalettePreview();
  },

  renderCoreGrid() {
    const grid = document.getElementById('core-grid');
    if (!grid) return;

    grid.innerHTML = Config.cores.map(core => `
      <div class="core-chip ${this.draft.coreIndex === core.index ? 'selected' : ''}"
           data-core="${core.index}"
           onclick="Wizard.selectCore(${core.index})">
        <div class="core-chip-swatch" style="background:${core.hex}"></div>
        <span class="core-chip-name">${core.name}</span>
        <span class="core-chip-index">${core.index}</span>
      </div>
    `).join('');
  },

  selectCore(index) {
    const core = Config.cores[index];
    if (!core) return;

    this.draft.coreIndex = index;
    this.draft.code = String(index);
    const colours = ColourEngine.deriveFromCore(core.hex);
    this.draft.colours = {
      primary: colours.primary,
      secondary: colours.secondary,
      accent: colours.accent,
    };

    // Update UI
    document.querySelectorAll('.core-chip').forEach(c => {
      c.classList.toggle('selected', parseInt(c.dataset.core) === index);
    });
    this.updatePalettePreview();
    State.saveDraft(this.draft);
  },

  updatePalettePreview() {
    const preview = document.getElementById('palette-preview');
    if (!preview) return;
    const c = this.draft.colours || {};

    preview.innerHTML = [
      { label: 'Primary', hex: c.primary },
      { label: 'Secondary', hex: c.secondary },
      { label: 'Accent', hex: c.accent },
    ].map(s => `
      <div class="palette-swatch" style="background:${s.hex || '#333'}; color:${ColourEngine.textColourFor(s.hex || '#333')}">
        ${s.label}<br>${(s.hex || '').toUpperCase()}
      </div>
    `).join('');
  },

  /* ── Typography ── */

  populateTypography() {
    const d = this.draft;
    const isEco = d.mode === 'ecosystem';

    ['heading', 'body'].forEach(type => {
      const select = document.getElementById(`font-${type}`);
      if (!select) return;
      select.innerHTML = Config.fonts.map(f =>
        `<option value="${f}" ${d.typography?.[type] === f ? 'selected' : ''}>${f}</option>`
      ).join('');

      const wrapper = select.closest('.form-group');
      if (wrapper && isEco) {
        wrapper.classList.add('locked-field');
      }
    });

    this.updateFontSpecimen();
  },

  updateFontSpecimen() {
    const heading = document.getElementById('font-heading')?.value || 'Poppins';
    const body = document.getElementById('font-body')?.value || 'Inter';
    const hEl = document.getElementById('specimen-heading');
    const bEl = document.getElementById('specimen-body');
    if (hEl) hEl.style.fontFamily = `'${heading}', sans-serif`;
    if (bEl) bEl.style.fontFamily = `'${body}', sans-serif`;

    // Load fonts dynamically
    const link = document.getElementById('dynamic-fonts');
    if (link) link.href = Config.buildFontUrl([heading, body]);
  },

  /* ── Platform Toggles ── */

  populatePlatforms() {
    const container = document.getElementById('platform-toggles');
    if (!container) return;
    const active = this.draft.strategy?.platforms || [];

    container.innerHTML = Config.platforms.map(p => `
      <button class="platform-toggle ${active.includes(p.id) ? 'active' : ''}"
              data-platform="${p.id}"
              onclick="Wizard.togglePlatform('${p.id}')">
        ${p.label}
      </button>
    `).join('');
  },

  togglePlatform(id) {
    const platforms = this.draft.strategy.platforms;
    const idx = platforms.indexOf(id);
    if (idx > -1) platforms.splice(idx, 1);
    else platforms.push(id);

    document.querySelectorAll('.platform-toggle').forEach(btn => {
      btn.classList.toggle('active', platforms.includes(btn.dataset.platform));
    });
    State.saveDraft(this.draft);
  },

  /* ── Content Types ── */

  populateContentTypes() {
    const container = document.getElementById('content-types-list');
    if (!container) return;
    const types = this.draft.strategy?.contentTypes || [];

    container.innerHTML = types.map((ct, i) => `
      <div class="content-type-row" data-ct-index="${i}">
        <input type="text" class="form-input" value="${ct.label}" onchange="Wizard.updateContentType(${i}, 'label', this.value)">
        <input type="number" class="form-input" value="${ct.perWeek}" min="0" max="14" style="text-align:center" onchange="Wizard.updateContentType(${i}, 'perWeek', parseInt(this.value))">
        <button class="btn-remove" onclick="Wizard.removeContentType(${i})">×</button>
      </div>
    `).join('');
  },

  updateContentType(index, field, value) {
    if (this.draft.strategy.contentTypes[index]) {
      this.draft.strategy.contentTypes[index][field] = value;
      if (field === 'label') {
        this.draft.strategy.contentTypes[index].id = State.slugify(value);
      }
      State.saveDraft(this.draft);
    }
  },

  removeContentType(index) {
    this.draft.strategy.contentTypes.splice(index, 1);
    this.populateContentTypes();
    State.saveDraft(this.draft);
  },

  addContentType() {
    this.draft.strategy.contentTypes.push({ id: 'new', label: 'New Type', perWeek: 1 });
    this.populateContentTypes();
    State.saveDraft(this.draft);
  },

  /* ── Dynamic Lists (dos, donts, pillars) ── */

  populateDynamicList(containerId, items) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = items.map((item, i) => `
      <div class="dynamic-list-item">
        <input type="text" class="form-input" value="${this._escHtml(item)}" data-list="${containerId}" data-index="${i}">
        <button class="btn-remove" onclick="Wizard.removeListItem('${containerId}', ${i})">×</button>
      </div>
    `).join('');
  },

  addListItem(containerId) {
    const items = this._getListItems(containerId);
    items.push('');
    this._syncListToDraft(containerId, items);
    this.populateDynamicList(containerId, items);
    // Focus the new input
    const inputs = document.querySelectorAll(`#${containerId} input`);
    if (inputs.length) inputs[inputs.length - 1].focus();
  },

  removeListItem(containerId, index) {
    const items = this._getListItems(containerId);
    items.splice(index, 1);
    this._syncListToDraft(containerId, items);
    this.populateDynamicList(containerId, items);
    State.saveDraft(this.draft);
  },

  _getListItems(containerId) {
    const inputs = document.querySelectorAll(`#${containerId} input`);
    return Array.from(inputs).map(i => i.value);
  },

  _syncListToDraft(containerId, items) {
    switch (containerId) {
      case 'dos-list': this.draft.voice.dos = items; break;
      case 'donts-list': this.draft.voice.donts = items; break;
      case 'pillars-list': this.draft.strategy.pillars = items; break;
    }
  },

  /* ── Reference Accounts ── */

  populateRefList(refs) {
    const container = document.getElementById('refs-list');
    if (!container) return;

    container.innerHTML = refs.map((ref, i) => `
      <div class="dynamic-list-item">
        <input type="url" class="form-input" value="${this._escHtml(ref.url || '')}" placeholder="https://instagram.com/..." data-ref-index="${i}" data-ref-field="url">
        <input type="text" class="form-input" value="${this._escHtml(ref.note || '')}" placeholder="Note" style="max-width:200px" data-ref-index="${i}" data-ref-field="note">
        <button class="btn-remove" onclick="Wizard.removeRef(${i})">×</button>
      </div>
    `).join('');
  },

  addRef() {
    if (!this.draft.voice.references) this.draft.voice.references = [];
    this.draft.voice.references.push({ url: '', note: '' });
    this.populateRefList(this.draft.voice.references);
    State.saveDraft(this.draft);
  },

  removeRef(index) {
    this.draft.voice.references.splice(index, 1);
    this.populateRefList(this.draft.voice.references);
    State.saveDraft(this.draft);
  },

  /* ── Team ── */

  populateTeam() {
    const container = document.getElementById('team-list');
    if (!container) return;
    const team = this.draft.team || [];

    container.innerHTML = team.map((member, i) => `
      <div class="dynamic-list-item">
        <input type="text" class="form-input" value="${this._escHtml(member.name || '')}" placeholder="Name" data-team-index="${i}" data-team-field="name">
        <select class="form-select" style="max-width:180px" data-team-index="${i}" data-team-field="role" onchange="Wizard.updateTeamMember(${i}, 'role', this.value)">
          ${Config.roles.map(r => `<option value="${r.id}" ${member.role === r.id ? 'selected' : ''}>${r.label}</option>`).join('')}
        </select>
        <button class="btn-remove" onclick="Wizard.removeTeamMember(${i})">×</button>
      </div>
    `).join('');
  },

  addTeamMember() {
    if (!this.draft.team) this.draft.team = [];
    this.draft.team.push({ name: '', role: 'manager' });
    this.populateTeam();
    State.saveDraft(this.draft);
  },

  removeTeamMember(index) {
    this.draft.team.splice(index, 1);
    this.populateTeam();
    State.saveDraft(this.draft);
  },

  updateTeamMember(index, field, value) {
    if (this.draft.team[index]) {
      this.draft.team[index][field] = value;
      State.saveDraft(this.draft);
    }
  },

  /* ── Collect Data from Current Step ── */

  collectCurrentStep() {
    const d = this.draft;
    switch (this.currentStep) {
      case 1:
        d.name = this._getVal('brand-name-input') || d.name;
        d.code = this._getVal('brand-code-input') || d.code;
        d.logoText = d.name;
        d.designNotes = this._getVal('brand-tagline-input') || '';
        break;
      case 2:
        if (d.mode !== 'ecosystem') {
          let primary = this._getVal('hex-primary') || this._getVal('colour-primary');
          let secondary = this._getVal('hex-secondary') || this._getVal('colour-secondary');
          let accent = this._getVal('hex-accent') || this._getVal('colour-accent');
          d.colours = {
            primary: ColourEngine.safeguard(primary || d.colours.primary),
            secondary: ColourEngine.safeguard(secondary || d.colours.secondary),
            accent: ColourEngine.safeguard(accent || d.colours.accent),
          };
          // Check purple
          if (ColourEngine.isPurple(primary) || ColourEngine.isPurple(secondary) || ColourEngine.isPurple(accent)) {
            Router.toast('Colour adjusted — purple is not used in DELNORE brands', 'warning');
          }
        }
        break;
      case 3:
        if (d.mode !== 'ecosystem') {
          d.typography = {
            heading: this._getVal('font-heading') || d.typography.heading,
            body: this._getVal('font-body') || d.typography.body,
          };
        }
        break;
      case 4:
        d.voice.description = this._getVal('voice-desc') || '';
        d.voice.dos = this._getListItems('dos-list').filter(Boolean);
        d.voice.donts = this._getListItems('donts-list').filter(Boolean);
        // Collect refs
        d.voice.references = Array.from(document.querySelectorAll('#refs-list .dynamic-list-item')).map(row => ({
          url: row.querySelector('[data-ref-field="url"]')?.value || '',
          note: row.querySelector('[data-ref-field="note"]')?.value || '',
        })).filter(r => r.url);
        break;
      case 5:
        d.strategy.pillars = this._getListItems('pillars-list').filter(Boolean);
        d.strategy.captionRange = {
          min: parseInt(this._getVal('caption-min')) || 80,
          max: parseInt(this._getVal('caption-max')) || 220,
        };
        d.strategy.fixedHashtags = (this._getVal('hashtags-input') || '')
          .split(',')
          .map(h => h.trim())
          .filter(Boolean);
        break;
      case 6:
        d.team = Array.from(document.querySelectorAll('#team-list .dynamic-list-item')).map(row => ({
          name: row.querySelector('[data-team-field="name"]')?.value || '',
          role: row.querySelector('[data-team-field="role"]')?.value || 'manager',
        })).filter(m => m.name);
        d.approvalRule = this._getVal('approval-rule') || 'any';
        break;
    }
  },

  /* ── Review Step ── */

  populateReview() {
    this.collectCurrentStep();
    const d = this.draft;
    const r = document.getElementById('review-content');
    if (!r) return;

    const c = d.colours || {};
    const badgeClass = d.mode === 'ecosystem' ? 'badge-accent' : 'badge-neutral';

    r.innerHTML = `
      <div class="review-section">
        <div class="review-section-title">Identity</div>
        <h2>${this._escHtml(d.name)}</h2>
        <p class="caption" style="margin-top:var(--space-xs)">Code: ${this._escHtml(d.code)} · <span class="badge ${badgeClass}">${d.mode}</span></p>
        ${d.designNotes ? `<p class="caption" style="margin-top:var(--space-sm)">${this._escHtml(d.designNotes)}</p>` : ''}
      </div>

      <div class="review-section">
        <div class="review-section-title">Colours</div>
        <div class="palette-preview">
          <div class="palette-swatch" style="background:${c.primary};color:${ColourEngine.textColourFor(c.primary)}">Primary<br>${c.primary?.toUpperCase()}</div>
          <div class="palette-swatch" style="background:${c.secondary};color:${ColourEngine.textColourFor(c.secondary)}">Secondary<br>${c.secondary?.toUpperCase()}</div>
          <div class="palette-swatch" style="background:${c.accent};color:${ColourEngine.textColourFor(c.accent)}">Accent<br>${c.accent?.toUpperCase()}</div>
        </div>
      </div>

      <div class="review-section">
        <div class="review-section-title">Typography</div>
        <p><strong>Heading:</strong> ${d.typography?.heading} · <strong>Body:</strong> ${d.typography?.body}</p>
      </div>

      <div class="review-section">
        <div class="review-section-title">Voice & Tone</div>
        <p style="font-style:italic;color:var(--text-secondary);margin-bottom:var(--space-md)">${this._escHtml(d.voice?.description)}</p>
        <div class="form-row" style="gap:var(--space-lg)">
          <div>
            <p class="label text-success" style="margin-bottom:var(--space-sm)">Do</p>
            ${(d.voice?.dos || []).map(x => `<p class="caption">✓ ${this._escHtml(x)}</p>`).join('')}
          </div>
          <div>
            <p class="label text-danger" style="margin-bottom:var(--space-sm)">Don't</p>
            ${(d.voice?.donts || []).map(x => `<p class="caption">✗ ${this._escHtml(x)}</p>`).join('')}
          </div>
        </div>
      </div>

      <div class="review-section">
        <div class="review-section-title">Strategy</div>
        <p><strong>Platforms:</strong> ${(d.strategy?.platforms || []).join(', ')}</p>
        <p style="margin-top:var(--space-sm)"><strong>Content Types:</strong> ${(d.strategy?.contentTypes || []).map(ct => `${ct.label} (${ct.perWeek}/wk)`).join(', ')}</p>
        <p style="margin-top:var(--space-sm)"><strong>Pillars:</strong> ${(d.strategy?.pillars || []).join(' · ')}</p>
        <p style="margin-top:var(--space-sm)"><strong>Captions:</strong> ${d.strategy?.captionRange?.min}–${d.strategy?.captionRange?.max} words</p>
        <p style="margin-top:var(--space-sm)"><strong>Hashtags:</strong> ${(d.strategy?.fixedHashtags || []).join(' ')}</p>
      </div>

      <div class="review-section">
        <div class="review-section-title">Team</div>
        ${(d.team || []).length > 0
          ? (d.team || []).map(m => `<p class="caption">${this._escHtml(m.name)} — ${m.role}</p>`).join('')
          : '<p class="caption text-muted">No team members added</p>'}
        <p style="margin-top:var(--space-sm)"><strong>Approval:</strong> ${d.approvalRule}</p>
      </div>
    `;
  },

  /* ── Save Brand ── */

  save() {
    this.collectCurrentStep();
    const d = this.draft;
    const slug = this.editSlug || State.slugify(d.name || 'brand');

    State.saveBrand(slug, d);
    State.clearDraft();
    State.setActiveBrand(slug);
    Router.toast(`"${d.name}" saved to library`, 'success');

    setTimeout(() => Router.navigate('index.html'), 600);
  },

  /* ── Save & Export ── */

  saveAndExport() {
    this.collectCurrentStep();
    const d = this.draft;
    const slug = this.editSlug || State.slugify(d.name || 'brand');

    State.saveBrand(slug, d);
    State.clearDraft();
    State.setActiveBrand(slug);

    Router.navigate('export.html?brand=' + slug);
  },

  /* ── Helpers ── */

  _getVal(id) {
    const el = document.getElementById(id);
    return el ? el.value : '';
  },

  _setVal(id, val) {
    const el = document.getElementById(id);
    if (el) el.value = val;
  },

  _escHtml(str) {
    const div = document.createElement('div');
    div.textContent = str || '';
    return div.innerHTML;
  },
};
