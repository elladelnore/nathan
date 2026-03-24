/* ══════════════════════════════════════════════════════════
   DELNORE Brand Engine — Configuration
   Colour System, Platform Defaults, Engine Settings
   ══════════════════════════════════════════════════════════ */

const Config = {

  /* ── Engine Meta ── */
  name: 'DELNORE Brand Engine',
  version: '1.0.0',
  tagline: 'Generate complete brand packages in minutes',
  product: 'DELNORE DESIGNS',

  /* ── 17-Core DELNORE Colour System (Locked March 2026) ── */
  cores: [
    { index: 0,  name: 'SOUL',        hex: '#09090b', family: 'Black'        },
    { index: 1,  name: 'CANVAS',      hex: '#ef4444', family: 'Red'          },
    { index: 2,  name: 'VAULT',       hex: '#f97316', family: 'Orange'       },
    { index: 3,  name: 'SIGNAL',      hex: '#14b8a6', family: 'Teal'         },
    { index: 4,  name: 'PULSE',       hex: '#1e40af', family: 'Deep Blue'    },
    { index: 5,  name: 'GLOW',        hex: '#3b82f6', family: 'Blue'         },
    { index: 6,  name: 'BASE',        hex: '#0d9488', family: 'Dark Teal'    },
    { index: 7,  name: 'MUSE',        hex: '#facc15', family: 'Yellow'       },
    { index: 8,  name: 'FORGE',       hex: '#d97706', family: 'Amber'        },
    { index: 9,  name: 'CONSULTING',  hex: '#fb923c', family: 'Light Orange' },
    { index: 10, name: 'ASCEND',      hex: '#fb7185', family: 'Coral'        },
    { index: 11, name: 'CONNECT',     hex: '#2dd4bf', family: 'Light Teal'   },
    { index: 12, name: 'ORACLE',      hex: '#ca8a04', family: 'Gold'         },
    { index: 13, name: 'LAUNCH',      hex: '#22c55e', family: 'Green'        },
    { index: 14, name: 'LEGAL',       hex: '#c2410c', family: 'Rust'         },
    { index: 15, name: 'CLOSER',      hex: '#ea580c', family: 'Burnt Orange' },
    { index: 16, name: 'BRAND',       hex: '#ec4899', family: 'Pink'         },
  ],

  /* ── Ecosystem Fonts (Locked) ── */
  ecosystemFonts: {
    heading: 'Poppins',
    body: 'Inter',
  },

  /* ── Available Font Pairs ── */
  fonts: [
    'Poppins', 'Inter', 'Montserrat', 'Roboto', 'Open Sans',
    'Lato', 'Raleway', 'Nunito', 'Work Sans', 'DM Sans',
    'Plus Jakarta Sans', 'Space Grotesk', 'Outfit',
  ],

  /* ── Social Platforms ── */
  platforms: [
    { id: 'instagram', label: 'Instagram' },
    { id: 'tiktok',    label: 'TikTok'    },
    { id: 'linkedin',  label: 'LinkedIn'  },
    { id: 'facebook',  label: 'Facebook'  },
    { id: 'youtube',   label: 'YouTube'   },
  ],

  /* ── Default Content Types ── */
  contentTypes: [
    { id: 'reel',      label: 'Reel'        },
    { id: 'carousel',  label: 'Carousel'    },
    { id: 'story',     label: 'Story'       },
    { id: 'static',    label: 'Static Post' },
    { id: 'trend',     label: 'Trend'       },
  ],

  /* ── Roles ── */
  roles: [
    { id: 'manager',  label: 'Manager'          },
    { id: 'designer', label: 'Designer'         },
    { id: 'creator',  label: 'Content Creator'  },
    { id: 'client',   label: 'Client/Stakeholder' },
  ],

  /* ── Approval Rules ── */
  approvalRules: [
    { id: 'all',      label: 'All must approve'      },
    { id: 'majority', label: 'Majority must approve'  },
    { id: 'any',      label: 'Any one can approve'    },
  ],

  /* ── Default Caption Range ── */
  defaultCaptionRange: { min: 80, max: 220 },

  /* ── Google Fonts Import URL Builder ── */
  buildFontUrl(fonts) {
    const families = [...new Set(fonts)]
      .map(f => f.replace(/\s+/g, '+') + ':wght@300;400;500;600;700;800')
      .join('&family=');
    return `https://fonts.googleapis.com/css2?family=${families}&display=swap`;
  },
};
