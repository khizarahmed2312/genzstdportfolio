/**
 * Portfolio & Video Showcase Data
 * ---------------------------------------------------------------------------
 * NOTE FOR FUTURE UPDATES:
 * All entries below are clearly marked as studio "Sample Concept" projects.
 * Replace any item with a real project by updating its title, summary,
 * deliverables, and setting `isSampleConcept: false` (and adding `imageUrl`
 * or `videoUrl` once real media files are placed in `/public/portfolio/` or
 * `/public/videos/`).
 */

export const PORTFOLIO_CATEGORIES = [
  'All Projects',
  'Graphic Design',
  'Social Media',
  'Branding',
  'Web Development',
  'Video Editing',
  'Marketing Campaigns',
];

export const PORTFOLIO_PROJECTS = [
  {
    id: 'concept-aura-web',
    title: 'PulseCare Clinic Portal',
    category: 'Web Development',
    serviceMatch: 'Web Development',
    isSampleConcept: true,
    badge: 'Sample Concept',
    industry: 'Healthcare',
    mockupType: 'browser',
    tagline: 'Responsive patient booking & specialist discovery web concept',
    description:
      'A calm, high-trust healthcare web interface concept designed to simplify appointment scheduling, doctor profiles, and mobile telehealth access.',
    deliverables: ['Responsive Web UI', 'Appointment Flow', 'On-Page SEO Structure', 'Mobile Breakpoints'],
    palette: ['#0263FF', '#00E4F1', '#162336'],
    highlights: ['Clean 3-step booking flow', 'Accessible contrast & typography', 'Fast-loading modular cards'],
    imageUrl: '/images/portfolio/pulsecare-web.jpg',
  },
  {
    id: 'concept-velora-brand',
    title: 'Velora Botanicals Identity System',
    category: 'Branding',
    serviceMatch: 'Graphic Design',
    isSampleConcept: true,
    badge: 'Sample Concept',
    industry: 'Beauty and Wellness',
    mockupType: 'branding',
    tagline: 'Cohesive packaging, wordmark, and visual guidelines concept',
    description:
      'An editorial brand identity concept uniting geometric monograms, warm cream packaging substrates, and gradient foil accents for a modern skincare line.',
    deliverables: ['Primary & Secondary Marks', 'Color & Type System', 'Packaging Mockups', 'Brand Style Sheet'],
    palette: ['#A855F7', '#FF6EC7', '#F8F5E6'],
    highlights: ['Scalable vector emblem', 'Print & digital color specs', 'Cohesive social kit'],
    imageUrl: '/images/portfolio/velora-branding.jpg',
  },
  {
    id: 'concept-social-grid',
    title: 'Roast & Crumb Social Feed Kit',
    category: 'Social Media',
    serviceMatch: 'Social Media Management',
    isSampleConcept: true,
    badge: 'Sample Concept',
    industry: 'Food and Restaurants',
    mockupType: 'social',
    tagline: 'Monthly Instagram carousel & story template architecture',
    description:
      'A structured 12-tile social grid and story pack concept crafted to showcase seasonal menus, chef highlights, and weekend table promotions.',
    deliverables: ['Carousel Templates', 'Story Highlight Icons', 'Monthly Content Calendar', 'Caption Framework'],
    palette: ['#00A8FF', '#00F8E0', '#1D2D3D'],
    highlights: ['Cohesive 3-column grid rhythm', 'Reusable promo layouts', 'High-legibility typography'],
    imageUrl: '/images/portfolio/roast-crumb-social.jpg',
  },
  {
    id: 'concept-urbannest-campaign',
    title: 'Skyline Residences Launch Campaign',
    category: 'Marketing Campaigns',
    serviceMatch: 'Digital Marketing',
    isSampleConcept: true,
    badge: 'Sample Concept',
    industry: 'Real Estate',
    mockupType: 'campaign',
    tagline: 'Multi-channel property launch visuals and ad creative suite',
    description:
      'An integrated digital campaign concept pairing architectural showcase banners, lead-gen landing sections, and carousel ad variations.',
    deliverables: ['Campaign Strategy Deck', 'Display Ad Creatives', 'Landing Page Concept', 'Funnel Messaging'],
    palette: ['#0263FF', '#00E4F1', '#D11E7B'],
    highlights: ['Clear value proposition hierarchy', 'Desktop & mobile ad ratios', 'Enquiry-first CTA placement'],
    imageUrl: '/images/portfolio/skyline-campaign.jpg',
  },
  {
    id: 'concept-poster-series',
    title: 'FutureWear Drop Graphic Suite',
    category: 'Graphic Design',
    serviceMatch: 'Graphic Design',
    isSampleConcept: true,
    badge: 'Sample Concept',
    industry: 'Fashion and Retail',
    mockupType: 'poster',
    tagline: 'Bold typographic posters & promotional banner collection',
    description:
      'A high-impact graphic design concept blending kinetic condensed typography, clean product framing, and electric blue-to-pink gradients.',
    deliverables: ['Promotional Posters', 'Hero Web Banners', 'Ad Creative Variants', 'Print-Ready Exports'],
    palette: ['#0263FF', '#A855F7', '#FF6EC7'],
    highlights: ['Modular grid composition', 'Gradient focal hierarchy', 'Cross-platform sizing'],
    imageUrl: '/images/portfolio/futurewear-graphic.jpg',
  },
  {
    id: 'concept-ecommerce-store',
    title: 'Kinetix Audio Storefront',
    category: 'Web Development',
    serviceMatch: 'Web Development',
    isSampleConcept: true,
    badge: 'Sample Concept',
    industry: 'E-commerce',
    mockupType: 'ecommerce',
    tagline: 'Modern product-first e-commerce experience & quick-view UI',
    description:
      'A sleek online retail storefront concept designed for consumer tech accessories with variant selectors, spec comparison, and seamless checkout UX.',
    deliverables: ['Storefront Architecture', 'Product Detail UI', 'Cart Drawer UX', 'SEO Metadata'],
    palette: ['#009EFF', '#00F8E0', '#162336'],
    highlights: ['Zero-clutter product cards', 'Instant variant preview', 'Mobile thumb-friendly bar'],
    imageUrl: '/images/portfolio/kinetix-ecommerce.jpg',
  },
  {
    id: 'concept-motion-reel',
    title: 'LaunchPulse Promo Video Edit',
    category: 'Video Editing',
    serviceMatch: 'Video Editing',
    isSampleConcept: true,
    badge: 'Sample Concept',
    industry: 'Startups and Small Businesses',
    mockupType: 'video',
    tagline: 'Fast-paced 30s product reveal & kinetic caption concept',
    description:
      'A rhythm-driven promotional video editing concept combining beat-synced cuts, bold motion typography, and crisp call-to-action end cards.',
    deliverables: ['30s Hero Promo Cut', '15s Reels Cutdown', 'Kinetic Typography', 'Sound Design Pacing'],
    palette: ['#00E4F1', '#A855F7', '#D11E7B'],
    highlights: ['3-second hook framing', 'Subtitle-safe vertical zone', 'Brand end-slate animation'],
    imageUrl: '/images/portfolio/launchpulse-video.jpg',
  },
  {
    id: 'concept-edtech-campaign',
    title: 'BrightPath Academy Enrollment',
    category: 'Marketing Campaigns',
    serviceMatch: 'Digital Marketing',
    isSampleConcept: true,
    badge: 'Sample Concept',
    industry: 'Education',
    mockupType: 'social',
    tagline: 'Course awareness campaign & student-focused creative kit',
    description:
      'A structured digital awareness concept built to communicate course outcomes clearly across Instagram, search landing pages, and lead forms.',
    deliverables: ['Campaign Creative Set', 'Social Ad Variations', 'Landing Copy Structure', 'Keyword Map'],
    palette: ['#0263FF', '#00F8E0', '#C8A2FF'],
    highlights: ['Benefit-led headlines', 'Consistent academic trust cues', 'Conversion-ready flow'],
    imageUrl: '/images/portfolio/brightpath-campaign.jpg',
  },
];

export const VIDEO_SHOWCASE_ITEMS = [
  {
    id: 'reel-product-drop',
    title: 'Product Launch â€” Vertical Reel Concept',
    category: 'Instagram Reels',
    format: '9:16 Vertical',
    duration: '0:24',
    isSampleConcept: true,
    badge: 'Sample Concept',
    description:
      'High-retention vertical reel pacing with rhythmic transitions, clean feature callouts, and brand-matched gradient overlays.',
    thumbnailUrl: '/images/videos/product-launch-reel.jpg',
    videoUrl: null, // Replace with e.g. '/videos/product-launch.mp4' when supplied
    storyboard: [
      { time: '00:00 â€“ 00:04', beat: 'Hook Frame', caption: 'Bold problem statement + kinetic zoom reveal' },
      { time: '00:04 â€“ 00:14', beat: 'Feature Showcase', caption: 'Beat-synced product angles with clean spec tags' },
      { time: '00:14 â€“ 00:24', beat: 'Brand End Slate', caption: 'Logo lockup + direct link-in-bio / WhatsApp CTA' },
    ],
    accent: 'from-[#0263FF] via-[#00E4F1] to-[#A855F7]',
  },
  {
    id: 'reel-brand-story',
    title: 'Studio Lifestyle â€” Brand Reels Concept',
    category: 'Social Media Video',
    format: '9:16 Vertical',
    duration: '0:30',
    isSampleConcept: true,
    badge: 'Sample Concept',
    description:
      'Editorial behind-the-scenes montage engineered for Instagram Reels and brand storytelling with dynamic caption styling.',
    thumbnailUrl: '/images/videos/studio-lifestyle-reel.jpg',
    videoUrl: null,
    storyboard: [
      { time: '00:00 â€“ 00:06', beat: 'Atmosphere Open', caption: 'Smooth motion pan into workspace & visual craft' },
      { time: '00:06 â€“ 00:22', beat: 'Process Montage', caption: 'Fast 0.8s rhythmic cuts across design & strategy' },
      { time: '00:22 â€“ 00:30', beat: 'Identity Close', caption: 'Signature cream & navy brand tagline reveal' },
    ],
    accent: 'from-[#00A8FF] via-[#00F8E0] to-[#FF6EC7]',
  },
  {
    id: 'promo-cinematic-ad',
    title: 'Cinematic Brand Film â€” Widescreen Concept',
    category: 'Promotional Video',
    format: '16:9 Widescreen',
    duration: '0:45',
    isSampleConcept: true,
    badge: 'Sample Concept',
    description:
      'Widescreen promotional edit built for website hero sections, launch announcements, and digital ad placements.',
    thumbnailUrl: '/images/videos/cinematic-brand-film.jpg',
    videoUrl: null,
    storyboard: [
      { time: '00:00 â€“ 00:10', beat: 'Vision Intro', caption: 'Atmospheric typography & brand promise statement' },
      { time: '00:10 â€“ 00:32', beat: 'Solution Showcase', caption: 'UI mockups, motion graphics, and service highlights' },
      { time: '00:32 â€“ 00:45', beat: 'Conversion Finale', caption: 'Clean agency sign-off with enquiry call to action' },
    ],
    accent: 'from-[#0263FF] via-[#A855F7] to-[#D11E7B]',
  },
  {
    id: 'ad-ecommerce-promo',
    title: 'E-Commerce Ad â€” High-Impact Cut Concept',
    category: 'Product Advertisement',
    format: '9:16 Vertical',
    duration: '0:18',
    isSampleConcept: true,
    badge: 'Sample Concept',
    description:
      'Punchy performance-style product advertisement concept designed to stop the scroll in the first two seconds.',
    thumbnailUrl: '/images/videos/ecommerce-ad-cut.jpg',
    videoUrl: null,
    storyboard: [
      { time: '00:00 â€“ 00:03', beat: 'Scroll Stopper', caption: 'Visual contrast snap + headline overlay' },
      { time: '00:03 â€“ 00:13', beat: '3 Key Benefits', caption: 'Animated badges highlighting core product value' },
      { time: '00:13 â€“ 00:18', beat: 'Offer Card', caption: 'Shop-now frame with crisp brand gradient border' },
    ],
    accent: 'from-[#00E4F1] via-[#C8A2FF] to-[#FF6EC7]',
  },
];

