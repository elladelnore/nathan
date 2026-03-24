/* ══════════════════════════════════════════════════════════
   DELNORE Brand Engine — Export: Social Media Suite
   Config JSON + CLI Command Templates
   ══════════════════════════════════════════════════════════ */

const ExportSocialSuite = {

  /* ── Build Config Object ── */

  buildConfig(brand) {
    const hashtags = brand.strategy?.fixedHashtags || [];
    const platforms = brand.strategy?.platforms || [];

    const config = {
      brand: brand.name || '',
      voice_notes: brand.voice?.description || '',
      content_pillars: brand.strategy?.pillars || [],
    };

    if (platforms.includes('instagram')) {
      config.instagram = {
        account_id: '',
        user_access_token: '',
        default_hashtags: hashtags,
        caption_range: brand.strategy?.captionRange || { min: 80, max: 220 },
      };
    }

    if (platforms.includes('youtube')) {
      config.youtube = {
        credentials_path: './credentials/youtube_credentials.json',
        default_tags: hashtags.map(h => h.replace('#', '')),
        default_privacy: 'public',
      };
    }

    return config;
  },

  /* ── Get Config JSON String ── */

  toJSON(brand) {
    return JSON.stringify(this.buildConfig(brand), null, 2);
  },

  /* ── Download Config File ── */

  downloadConfig(brand) {
    const json = this.toJSON(brand);
    const slug = State.slugify(brand.name || 'brand');
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${slug}-social-config.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  },

  /* ── Generate CLI Templates ── */

  getCLITemplates(brand) {
    const name = brand.name || 'Brand';
    const hashtags = (brand.strategy?.fixedHashtags || []).join(' ');
    const tags = (brand.strategy?.fixedHashtags || []).map(h => h.replace('#', '')).join(',');
    const templates = [];

    const platforms = brand.strategy?.platforms || [];

    if (platforms.includes('instagram')) {
      templates.push({
        platform: 'Instagram',
        label: 'Post Image to Instagram',
        command: `bash run.sh post --platform instagram \\
  --image-url "<IMAGE_URL>" \\
  --caption "Your caption here ${hashtags}"`,
      });
    }

    if (platforms.includes('youtube')) {
      templates.push({
        platform: 'YouTube',
        label: 'Upload Video to YouTube',
        command: `bash run.sh post --platform youtube \\
  --file "<VIDEO_PATH>" \\
  --title "${name} - Video Title" \\
  --description "Video description here" \\
  --privacy "public" \\
  --tags "${tags}"`,
      });
    }

    return templates;
  },

  /* ── Build Caption Helper Data ── */

  getCaptionHelper(brand) {
    return {
      hashtags: (brand.strategy?.fixedHashtags || []).join(' '),
      minWords: brand.strategy?.captionRange?.min || 80,
      maxWords: brand.strategy?.captionRange?.max || 220,
      voice: brand.voice?.description || '',
    };
  },
};
