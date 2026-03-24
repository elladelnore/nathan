/* ══════════════════════════════════════════════════════════
   DELNORE Brand Engine — Industry Presets
   Template data for brand generation by industry
   ══════════════════════════════════════════════════════════ */

const Presets = {

  industries: {

    tech: {
      label: 'Technology',
      keywords: ['software', 'saas', 'ai', 'platform', 'startup', 'app', 'digital', 'tech', 'developer', 'code', 'cloud', 'data', 'api', 'automation', 'machine learning'],
      voice: 'Clear, technical, confident. Explain complex ideas simply. Lead with the benefit, not the feature.',
      pillars: ['Product Updates', 'Industry Insights', 'Behind the Build', 'User Stories'],
      contentMix: [
        { id: 'reel', label: 'Reel', perWeek: 3 },
        { id: 'carousel', label: 'Carousel', perWeek: 2 },
        { id: 'static', label: 'Static Post', perWeek: 2 },
      ],
      captionRange: { min: 100, max: 200 },
      dos: ['Use data to back claims', 'Show the product in action', 'Lead with the benefit', 'Be specific with numbers'],
      donts: ['Use buzzwords without substance', 'Post low-res screenshots', 'Ignore comments', 'Sound corporate'],
      hashtagStems: ['#Tech', '#SaaS', '#Startup', '#Innovation'],
      platforms: ['instagram', 'linkedin', 'youtube'],
      fontPair: { heading: 'Space Grotesk', body: 'Inter' },
      colourSeed: '#3b82f6',
      ecosystemCore: 5, // GLOW
    },

    fitness: {
      label: 'Fitness & Wellness',
      keywords: ['fitness', 'gym', 'workout', 'health', 'wellness', 'coaching', 'training', 'nutrition', 'yoga', 'personal trainer', 'exercise', 'strength', 'cardio'],
      voice: 'Motivating, direct, energetic. Speak like a coach who cares about results. Keep it real, no fluff.',
      pillars: ['Workouts & Tips', 'Transformation Stories', 'Nutrition Advice', 'Mindset & Motivation'],
      contentMix: [
        { id: 'reel', label: 'Reel', perWeek: 5 },
        { id: 'carousel', label: 'Carousel', perWeek: 2 },
        { id: 'story', label: 'Story', perWeek: 7 },
        { id: 'static', label: 'Static Post', perWeek: 1 },
      ],
      captionRange: { min: 60, max: 180 },
      dos: ['Show real results', 'Use video for demos', 'Engage with followers daily', 'Share personal journey'],
      donts: ['Promote unrealistic expectations', 'Use stock images', 'Ignore questions', 'Be preachy'],
      hashtagStems: ['#Fitness', '#Workout', '#Health', '#FitLife'],
      platforms: ['instagram', 'tiktok', 'youtube'],
      fontPair: { heading: 'Montserrat', body: 'Open Sans' },
      colourSeed: '#22c55e',
      ecosystemCore: 13, // LAUNCH
    },

    food: {
      label: 'Food & Beverage',
      keywords: ['food', 'restaurant', 'cafe', 'coffee', 'catering', 'chef', 'recipe', 'bakery', 'bar', 'dining', 'kitchen', 'cook', 'meal'],
      voice: 'Warm, inviting, sensory. Make people taste it through the screen. Tell the story behind every dish.',
      pillars: ['Menu Highlights', 'Behind the Kitchen', 'Customer Stories', 'Seasonal Specials'],
      contentMix: [
        { id: 'reel', label: 'Reel', perWeek: 4 },
        { id: 'story', label: 'Story', perWeek: 7 },
        { id: 'static', label: 'Static Post', perWeek: 3 },
        { id: 'carousel', label: 'Carousel', perWeek: 1 },
      ],
      captionRange: { min: 40, max: 150 },
      dos: ['Use high-quality food photography', 'Show the process', 'Feature seasonal items', 'Respond to every review'],
      donts: ['Use dark or blurry photos', 'Ignore negative feedback', 'Post the same dish repeatedly', 'Over-filter images'],
      hashtagStems: ['#Foodie', '#Restaurant', '#FoodLover', '#Delicious'],
      platforms: ['instagram', 'tiktok', 'facebook'],
      fontPair: { heading: 'Playfair Display', body: 'Lato' },
      colourSeed: '#f97316',
      ecosystemCore: 2, // VAULT
    },

    fashion: {
      label: 'Fashion & Beauty',
      keywords: ['fashion', 'style', 'beauty', 'clothing', 'brand', 'design', 'model', 'collection', 'luxury', 'streetwear', 'accessories', 'boutique', 'makeup', 'skincare'],
      voice: 'Aspirational, curated, confident. Every post is a mood. Quality over quantity, always.',
      pillars: ['New Arrivals', 'Style Inspiration', 'Behind the Brand', 'Community Features'],
      contentMix: [
        { id: 'reel', label: 'Reel', perWeek: 4 },
        { id: 'static', label: 'Static Post', perWeek: 3 },
        { id: 'story', label: 'Story', perWeek: 7 },
        { id: 'carousel', label: 'Carousel', perWeek: 2 },
      ],
      captionRange: { min: 30, max: 120 },
      dos: ['Maintain visual consistency', 'Show products on real people', 'Use UGC', 'Tell the story behind pieces'],
      donts: ['Post inconsistent aesthetics', 'Over-promote without value', 'Use stock images', 'Ignore trends'],
      hashtagStems: ['#Fashion', '#Style', '#OOTD', '#LookBook'],
      platforms: ['instagram', 'tiktok', 'youtube'],
      fontPair: { heading: 'DM Sans', body: 'Inter' },
      colourSeed: '#ec4899',
      ecosystemCore: 16, // BRAND
    },

    education: {
      label: 'Education & Courses',
      keywords: ['education', 'course', 'learn', 'teach', 'training', 'workshop', 'tutorial', 'mentoring', 'academy', 'school', 'certification', 'skill', 'knowledge'],
      voice: 'Clear, encouraging, authoritative. Make complex things simple. Show the path from beginner to expert.',
      pillars: ['Free Lessons', 'Student Wins', 'Industry Knowledge', 'Course Previews'],
      contentMix: [
        { id: 'carousel', label: 'Carousel', perWeek: 3 },
        { id: 'reel', label: 'Reel', perWeek: 3 },
        { id: 'static', label: 'Static Post', perWeek: 2 },
        { id: 'story', label: 'Story', perWeek: 5 },
      ],
      captionRange: { min: 100, max: 250 },
      dos: ['Give value upfront', 'Show student results', 'Break down complex topics', 'Use carousels for teaching'],
      donts: ['Gate all information', 'Be condescending', 'Use jargon without explanation', 'Ignore questions'],
      hashtagStems: ['#LearnOnline', '#Education', '#SkillUp', '#OnlineLearning'],
      platforms: ['instagram', 'linkedin', 'youtube', 'tiktok'],
      fontPair: { heading: 'Nunito', body: 'Inter' },
      colourSeed: '#14b8a6',
      ecosystemCore: 3, // SIGNAL
    },

    consulting: {
      label: 'Consulting & Services',
      keywords: ['consulting', 'strategy', 'advisory', 'business', 'management', 'b2b', 'enterprise', 'solutions', 'professional', 'services', 'agency'],
      voice: 'Professional, insightful, direct. Lead with frameworks and data. Show thinking, not just talking.',
      pillars: ['Industry Analysis', 'Case Studies', 'Thought Leadership', 'Team & Culture'],
      contentMix: [
        { id: 'carousel', label: 'Carousel', perWeek: 2 },
        { id: 'static', label: 'Static Post', perWeek: 3 },
        { id: 'reel', label: 'Reel', perWeek: 2 },
      ],
      captionRange: { min: 120, max: 250 },
      dos: ['Share real results with data', 'Publish thought leadership', 'Use case studies', 'Engage with industry conversations'],
      donts: ['Be vague about outcomes', 'Sound generic', 'Post without a clear point', 'Ignore LinkedIn'],
      hashtagStems: ['#Consulting', '#Strategy', '#Business', '#Leadership'],
      platforms: ['linkedin', 'instagram'],
      fontPair: { heading: 'Plus Jakarta Sans', body: 'Inter' },
      colourSeed: '#fb923c',
      ecosystemCore: 9, // CONSULTING
    },

    creative: {
      label: 'Creative & Design',
      keywords: ['design', 'creative', 'art', 'graphic', 'illustration', 'photography', 'video', 'film', 'animation', 'portfolio', 'visual', 'branding', 'ui', 'ux'],
      voice: 'Bold, visual-first, authentic. Let the work speak. Share the process as much as the result.',
      pillars: ['Portfolio Pieces', 'Process & BTS', 'Design Tips', 'Client Projects'],
      contentMix: [
        { id: 'reel', label: 'Reel', perWeek: 3 },
        { id: 'carousel', label: 'Carousel', perWeek: 2 },
        { id: 'static', label: 'Static Post', perWeek: 3 },
        { id: 'story', label: 'Story', perWeek: 5 },
      ],
      captionRange: { min: 40, max: 160 },
      dos: ['Show before/after', 'Document the process', 'Credit collaborators', 'Maintain a cohesive grid'],
      donts: ['Post without context', 'Use low-res exports', 'Ignore feedback', 'Only share finished work'],
      hashtagStems: ['#Design', '#Creative', '#GraphicDesign', '#Portfolio'],
      platforms: ['instagram', 'tiktok', 'linkedin'],
      fontPair: { heading: 'Outfit', body: 'DM Sans' },
      colourSeed: '#ef4444',
      ecosystemCore: 1, // CANVAS
    },

    ecommerce: {
      label: 'E-Commerce & Retail',
      keywords: ['ecommerce', 'shop', 'store', 'retail', 'product', 'buy', 'sale', 'marketplace', 'dropshipping', 'wholesale', 'inventory', 'shipping'],
      voice: 'Friendly, persuasive, benefit-driven. Make the product the hero. Create urgency without being pushy.',
      pillars: ['Product Showcases', 'Customer Reviews', 'How-To Guides', 'Behind the Brand'],
      contentMix: [
        { id: 'reel', label: 'Reel', perWeek: 4 },
        { id: 'carousel', label: 'Carousel', perWeek: 2 },
        { id: 'static', label: 'Static Post', perWeek: 2 },
        { id: 'story', label: 'Story', perWeek: 7 },
      ],
      captionRange: { min: 50, max: 160 },
      dos: ['Use UGC and reviews', 'Show product in context', 'Create urgency naturally', 'Highlight benefits over features'],
      donts: ['Hard sell every post', 'Use only product-on-white photos', 'Ignore customer questions', 'Post blurry images'],
      hashtagStems: ['#ShopNow', '#NewArrivals', '#SmallBusiness', '#OnlineShopping'],
      platforms: ['instagram', 'tiktok', 'facebook'],
      fontPair: { heading: 'Work Sans', body: 'Inter' },
      colourSeed: '#f59e0b',
      ecosystemCore: 8, // FORGE
    },

    health: {
      label: 'Healthcare & Medical',
      keywords: ['health', 'medical', 'clinic', 'doctor', 'patient', 'therapy', 'mental health', 'dental', 'physiotherapy', 'chiropractic', 'pharmacy', 'hospital'],
      voice: 'Trustworthy, compassionate, clear. Simplify medical information. Build trust through expertise and empathy.',
      pillars: ['Health Tips', 'Patient Education', 'Team Stories', 'Community Outreach'],
      contentMix: [
        { id: 'carousel', label: 'Carousel', perWeek: 3 },
        { id: 'reel', label: 'Reel', perWeek: 2 },
        { id: 'static', label: 'Static Post', perWeek: 2 },
        { id: 'story', label: 'Story', perWeek: 3 },
      ],
      captionRange: { min: 80, max: 220 },
      dos: ['Cite sources', 'Use simple language', 'Show the human side', 'Educate consistently'],
      donts: ['Make medical claims without evidence', 'Use fear tactics', 'Share patient info', 'Be overly clinical'],
      hashtagStems: ['#Health', '#Wellness', '#Healthcare', '#MedicalTips'],
      platforms: ['instagram', 'linkedin', 'facebook'],
      fontPair: { heading: 'Raleway', body: 'Open Sans' },
      colourSeed: '#0d9488',
      ecosystemCore: 6, // BASE
    },

    agency: {
      label: 'Marketing & Agency',
      keywords: ['agency', 'marketing', 'advertising', 'social media', 'pr', 'public relations', 'campaign', 'brand strategy', 'content', 'digital marketing', 'seo'],
      voice: 'Sharp, results-oriented, bold. Practice what you preach. Every post should prove you know what works.',
      pillars: ['Case Studies', 'Marketing Tips', 'Industry Trends', 'Agency Life'],
      contentMix: [
        { id: 'reel', label: 'Reel', perWeek: 3 },
        { id: 'carousel', label: 'Carousel', perWeek: 3 },
        { id: 'static', label: 'Static Post', perWeek: 2 },
        { id: 'story', label: 'Story', perWeek: 5 },
      ],
      captionRange: { min: 80, max: 200 },
      dos: ['Show real client results', 'Share actionable tips', 'Document your process', 'Engage with industry leaders'],
      donts: ['Be vague about results', 'Post generic advice', 'Ignore your own metrics', 'Sound salesy'],
      hashtagStems: ['#Marketing', '#Agency', '#DigitalMarketing', '#ContentStrategy'],
      platforms: ['instagram', 'linkedin', 'tiktok'],
      fontPair: { heading: 'Poppins', body: 'Inter' },
      colourSeed: '#1e40af',
      ecosystemCore: 4, // PULSE
    },
  },

  /* ── Detect Industry from Brief ── */

  detectIndustry(text) {
    const lower = text.toLowerCase();
    let bestMatch = null;
    let bestScore = 0;

    for (const [id, preset] of Object.entries(this.industries)) {
      let score = 0;
      for (const keyword of preset.keywords) {
        if (lower.includes(keyword)) score++;
      }
      if (score > bestScore) {
        bestScore = score;
        bestMatch = id;
      }
    }

    return bestScore > 0 ? bestMatch : 'tech'; // default to tech
  },

  /* ── Get Preset by ID ── */

  get(industryId) {
    return this.industries[industryId] || this.industries.tech;
  },

  /* ── List All Industries ── */

  list() {
    return Object.entries(this.industries).map(([id, p]) => ({
      id,
      label: p.label,
    }));
  },
};
