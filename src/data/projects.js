/**
 * KAMALENDU CHANDA (KC_Din) - PORTFOLIO PROJECT DATABASE & SOCIAL CONFIG
 * Primary grid cards load WebP-optimized visuals from public/assets/images/illustrations/
 * Full-res masters in assets/ open inside the 100% Lightbox & Interactive Master PDF.
 */

export const SOCIAL_LINKS = {
  youtube: 'https://www.youtube.com/@kc__din70',
  instagram: 'https://www.instagram.com/kc.din?utm_source=ig_web_button_share_sheet&srtk=ZDNlZDc0MzIxNw==',
  instagramDm: 'https://ig.me/m/kc.din',
  linkedin: 'https://www.linkedin.com/in/kamalendu-chanda-324703339',
  email: 'kamalenduwork70@gmail.com'
};

export const YOUTUBE_CONFIG = {
  defaultVideoId: 's3BlFzT4MIk'
};

export const SOFTWARE_CONFIG = [
  { id: 'ae', name: 'After Effects', short: 'Ae', tagline: 'Motion Design & VFX Compositing', color: '#9999ff' },
  { id: 'pr', name: 'Premiere Pro', short: 'Pr', tagline: 'Video Post-Production & Color', color: '#ea77ff' },
  { id: 'ps', name: 'Photoshop', short: 'Ps', tagline: 'Matte Painting & Key Art', color: '#31a8ff' },
  { id: 'ai', name: 'Illustrator', short: 'Ai', tagline: 'Vector Brand Identity & Packaging', color: '#ff9a00' },
  { id: 'genai', name: 'Generative AI', short: 'AI', tagline: 'AI Synthesis & Mockup Environments', color: '#00f2fe' }
];

export const DISCIPLINES = [
  { id: 'motion', label: 'Motion Design & 3D Video (Featured First)', icon: 'public/assets/icons/clapperboard.svg' },
  { id: 'branding', label: 'Adobe Illustrator • Brand Identity & Logo Systems', icon: 'public/assets/icons/palette.svg' },
  { id: 'packaging', label: 'Packaging, Editorial & Commercial Advertising', icon: 'public/assets/icons/layers.svg' },
  { id: 'photoshop', label: 'Adobe Photoshop • Key Art, Matte Painting & Posters', icon: 'public/assets/icons/camera.svg' }
];

export const PROJECTS_CONFIG = [
  {
    id: 1,
    discipline: 'motion',
    title: 'Unimate & Balance — 3D Product Motion Reel',
    subtitle: 'Commercial 3D Product Animation & Motion Graphics',
    category: 'Motion Graphics & 3D Product Animation',
    software: ['ae', 'ps', 'ai'],
    thumb: 'public/assets/images/illustrations/unimate-lemon-sachet.webp',
    image: 'assets/unimate-lemon-sachet.png',
    youtubeId: 's3BlFzT4MIk',
    youtubeUrl: 'https://youtube.com/shorts/s3BlFzT4MIk?feature=share',
    gallery: [
      { url: 'assets/unimate-lemon-sachet.png', label: 'Unimate Lemon — 3D Product Sachet Render with Citrus Splash' },
      { url: 'assets/balance-citrus-sachet.png', label: 'Balance Citrus — 3D Product Sachet Render with Sliced Orange & Lemon' },
      { url: 'assets/unimate-lemon-label.png', label: 'Unimate Lemon — Packaging Die-Cut Label Artwork' },
      { url: 'assets/balance-citrus-label.png', label: 'Balance Citrus — Packaging Die-Cut Label Artwork' },
      { url: 'assets/citrus-fruit-slices.png', label: 'Citrus & Lemon Fruit Slices — Composite Asset Sheet' }
    ],
    spec: 'After Effects, Photoshop & Illustrator • 4K 60FPS Commercial Reel',
    desc: 'Commercial 3D product motion graphics reel for Unimate Lemon and Balance Citrus drink sachets by Kamalendu (KC_Din). Combines vector packaging die-cut wrap artwork in Illustrator, realistic citrus fruit composites in Photoshop, and 3D rotational camera choreography in After Effects.',
    pipeline: [
      'Adobe Illustrator: Vector logo styling, precision die-cut packaging wrap layouts, and label typography.',
      'Adobe Photoshop: Photorealistic citrus wheels, multi-angle lemon slices, and specular water splashes.',
      'Adobe After Effects: 3D sachet camera choreography, velocity easing, volumetric rays, and beat-synced motion.'
    ],
    deliverables: '9:16 YouTube Shorts Commercial Reel, 3D Product Renders (PNG), and Die-Cut Master Files.'
  },
  {
    id: 2,
    discipline: 'motion',
    title: 'ChatGPT — Motion Graphic & Kinetic Visuals',
    subtitle: 'Kinetic Motion Graphic & YouTube Showcase',
    category: 'Motion Graphics & Video Animation',
    software: ['ae', 'pr', 'genai'],
    thumb: 'public/assets/images/illustrations/chatgpt-motion-thumb.webp',
    image: 'assets/chatgpt-motion-thumb.jpg',
    youtubeId: 'UhjRv-46pgg',
    youtubeUrl: 'https://youtu.be/UhjRv-46pgg',
    gallery: [
      { url: 'assets/chatgpt-motion-thumb.jpg', label: 'Master Frame — "Unleash your creativity" over Mount Fuji' }
    ],
    spec: 'After Effects & Premiere Pro • 4K 60FPS • Kinetic Typography',
    desc: 'Cinematic commercial motion graphic piece featuring a wandering samurai before Mount Fuji amidst falling sakura petals, framed by frosted glassmorphism typography delivering the kinetic message "Unleash your creativity".',
    pipeline: [
      'After Effects: Kinetic text tracking curves and frosted glassmorphism UI capsule animation.',
      'Photoshop & Gen AI: Multi-plane Mount Fuji atmospheric scene separation and sakura blossom particles.',
      'Premiere Pro: Audio beat synchronization, final grade, and 4K 60FPS master export.'
    ],
    deliverables: '4K Master Video (YouTube), Kinetic Title Templates, and Keyframe Stills.'
  },
  {
    id: 3,
    discipline: 'branding',
    title: 'Holy India — Logo Design & Design Thinking',
    subtitle: 'Sacred Symbolism & Vector Typography Case Study',
    category: 'Brand Identity & Logo Design',
    software: ['ai'],
    thumb: 'public/assets/images/illustrations/holy-india-logo.webp',
    image: 'assets/holy-india-logo.png',
    gallery: [
      { url: 'assets/holy-india-logo.png', label: 'Holy India Master Logotype — Saffron Fluid Typography & Sacred Lotus' },
      { url: 'assets/holy-india-lotus-petals.png', label: 'Design Thinking: Lotus Petals Symbolism' },
      { url: 'assets/holy-india-banyan-leaf.png', label: 'Design Thinking: Banyan Tree Leaf Geometry' },
      { url: 'assets/holy-india-leaf-concept.jpg', label: 'Vector Transition: Organic Leaf to Sacred Dot Emblem' },
      { url: 'assets/holy-india-typography-curve.png', label: 'Typography Anatomy: Sweeping Connecting Ligature' },
      { url: 'assets/holy-india-typography-serif.png', label: 'Typography Anatomy: Regal Crown Finial' },
      { url: 'assets/holy-india-banyan-tree.jpg', label: 'Cultural Grounding: Sacred Banyan Tree Reference' }
    ],
    spec: 'Adobe Illustrator • 100% Bezier Vector Identity',
    desc: 'Comprehensive brand identity and design thinking case study handcrafted in Adobe Illustrator, fusing Sacred Lotus Petal and Banyan Leaf symbolism into bespoke fluid saffron logotype lettering.',
    pipeline: [
      'Concept & Symbolism: Merging the Lotus Flower and Banyan Tree Leaf into a cohesive mark.',
      'Adobe Illustrator: Pen Tool Bezier curve sculpting and sweeping "H-y" connecting ligature.',
      'Brand Deliverables: Scalable master vectors (.AI, .EPS, .SVG, .PDF).'
    ],
    deliverables: 'Complete Vector Master Identity (.AI, .EPS, .SVG, .PDF) and Design Thinking Deck.'
  },
  {
    id: 4,
    discipline: 'branding',
    title: 'Pixel Pulse — Tech Brand Logo & Monogram Design',
    subtitle: 'Vector Brand Identity & Geometric Exploration',
    category: 'Brand Identity & Logo Design',
    software: ['ai'],
    thumb: 'public/assets/images/illustrations/pixel-pulse-gradient-logo.webp',
    image: 'assets/pixel-pulse-gradient-logo.png',
    gallery: [
      { url: 'assets/pixel-pulse-gradient-logo.png', label: 'Concept 01: Fluid Kinetic Wave "P" Gradient Mark' },
      { url: 'assets/pixel-pulse-hex-badge.png', label: 'Concept 02: Hexagonal Digital Pulse Badge' },
      { url: 'assets/pixel-pulse-lineart-monogram.png', label: 'Concept 03: Architectural Dual-Line Monogram' }
    ],
    spec: 'Adobe Illustrator • Isometric Grid & Gradient Mesh',
    desc: 'Modern technology and media brand identity suite exploring three distinct vector directions in Illustrator: fluid cyan-to-magenta gradient petals, hexagonal digital audio circuitry, and minimalist line-art.',
    pipeline: [
      'Grid Construction: Isometric 60-degree vector construction and optical alignment.',
      'Gradient Vector Modeling: Multi-stop smooth transitions across interlocking wave paths.',
      'Typography: Custom tracked modern grotesque wordmark.'
    ],
    deliverables: 'Vector Brand Kit (.AI, .EPS, .SVG, .PDF) across 3 monogram directions.'
  },
  {
    id: 5,
    discipline: 'branding',
    title: 'Trivana — Logo & Packaging Design Suite',
    subtitle: 'Logo Design & Dual-Colorway Packaging',
    category: 'Brand Identity & Product Packaging',
    software: ['ai', 'ps'],
    thumb: 'public/assets/images/illustrations/trivana-cover-teal-back.webp',
    image: 'assets/trivana-cover-teal-back.jpg',
    gallery: [
      { url: 'assets/trivana-cover-teal-back.jpg', label: 'Model A (Teal) — Brand Logo & Back Cover' },
      { url: 'assets/trivana-cover-teal-front.jpg', label: 'Model A (Teal) — Front Product Packaging' },
      { url: 'assets/trivana-cover-purple-back.jpg', label: 'Model B (Purple) — Aloe Vera & Feature Icons' },
      { url: 'assets/trivana-cover-purple-front.jpg', label: 'Model B (Purple) — Front Product Packaging' }
    ],
    spec: 'Illustrator & Photoshop • 300 DPI CMYK Print Ready',
    desc: 'Complete brand identity and product packaging suite across Teal/Emerald and Royal Purple colorways, combining dynamic vector silhouette branding in Illustrator with realistic Aloe Vera moisture compositing in Photoshop.',
    pipeline: [
      'Illustrator: Dynamic silhouette vector logo and feature infographic icons.',
      'Photoshop: Fresh Aloe Vera leaf moisture compositing and surface lighting.',
      'Print Setup: Dual CMYK retail print masters across Teal & Purple lines.'
    ],
    deliverables: 'Vector Logo Kit & 300 DPI CMYK Print Packaging Masters.'
  },
  {
    id: 6,
    discipline: 'packaging',
    title: 'Fine Up — 5-Flavor Soda Bottle Label Suite',
    subtitle: 'Multi-Product Packaging & Beverage Branding',
    category: 'Brand Packaging & Commercial Suite',
    software: ['ai', 'ps', 'genai'],
    thumb: 'public/assets/images/illustrations/fineup-labels.webp',
    image: 'assets/fineup-labels.jpg',
    gallery: [
      { url: 'assets/fineup-labels.jpg', label: 'Complete 5-Flavor Bottle Label Master Collection' },
      { url: 'assets/fineup-orange.jpg', label: 'Flavor 01: Orange Citrus Splash' },
      { url: 'assets/fineup-cola.jpg', label: 'Flavor 02: Sparkling Cola Fizz' },
      { url: 'assets/fineup-jeera.jpg', label: 'Flavor 03: Masala Jeera Soda' },
      { url: 'assets/fineup-lemon.jpg', label: 'Flavor 04: Green Lemon Lime Dew' },
      { url: 'assets/fineup-soda.jpg', label: 'Flavor 05: Carbonated Blue Chill' }
    ],
    spec: 'Illustrator + Gen AI + Photoshop • 5 Commercial SKUs',
    desc: '5-flavor beverage bottle wrap collection combining an Illustrator circular script brand logo, Generative AI macro carbonation liquid backdrops, and Photoshop droplet condensation compositing.',
    pipeline: [
      'Illustrator: Circular two-tone logo mark and nutritional typography system.',
      'Generative AI: Macro liquid textures, citrus splashes, and ice fizz backdrops.',
      'Photoshop: Color calibration and droplet masks across Orange, Cola, Jeera, Lemon & Soda.'
    ],
    deliverables: '5 Print-Ready Bottle Wrap PSDs (300 DPI) & Brand Vector Kit.'
  },
  {
    id: 7,
    discipline: 'packaging',
    title: 'KC Fashion Show — A4 Poster & Street Mockup',
    subtitle: 'Editorial Fashion Poster & AI Storefront Mockup',
    category: 'Commercial Poster & Fashion Advertising',
    software: ['ai', 'genai'],
    thumb: 'public/assets/images/illustrations/kc-fashion-mockup.webp',
    image: 'assets/kc-fashion-mockup.jpg',
    gallery: [
      { url: 'assets/kc-fashion-mockup.jpg', label: 'Boutique Street Wall Mockup — Travertine Exterior' },
      { url: 'assets/kc-fashion-poster-flat.jpg', label: 'Master A4 Print Poster — Editorial Typography & Arches' }
    ],
    spec: 'Illustrator A4 Grid + Gen AI Mockup Synthesis • 300 DPI',
    desc: 'Chic high-fashion commercial A4 showcase poster crafted in Illustrator with bold syllabic stacked type ("FA-SHI-ON / COLL-ECT-ION") and peach-coral/sage geometric arches, presented in a photorealistic Generative AI boutique wall mockup.',
    pipeline: [
      'Illustrator: A4 typographic layout, geometric arch masking, and event metadata hierarchy.',
      'Generative AI: Photorealistic travertine boutique facade mockup with natural foliage shadows.'
    ],
    deliverables: 'A4 Print Master (300 DPI CMYK) & Commercial Street Mockup Visuals.'
  },
  {
    id: 8,
    discipline: 'packaging',
    title: 'Vector Infographic Design & Recreations',
    subtitle: 'Editorial Data Visualization & 3D Vector Process Models',
    category: 'Infographic & Data Visualization',
    software: ['ai'],
    thumb: 'public/assets/images/illustrations/infographic-3d-ribbon.webp',
    image: 'assets/infographic-3d-ribbon.jpg',
    gallery: [
      { url: 'assets/infographic-3d-ribbon.jpg', label: '3D Dimensional Process Ribbon — 4-Stage Methodology' },
      { url: 'assets/infographic-lightbulb-tiers.jpg', label: 'Tiered Ideation Lightbulb — 5-Phase Growth Model' }
    ],
    spec: 'Adobe Illustrator • 3D Extrusions & Custom Pictograms',
    desc: 'Editorial vector infographic recreations built entirely in Adobe Illustrator, featuring a continuous 3D curled methodology ribbon and a segmented 5-tier business startup lightbulb visualization.',
    pipeline: [
      'Information Architecture: Translating process stages into scannable color-coded visual steps.',
      'Illustrator: 3D ribbon gradients, isometric fold shadows, and bespoke minimal line icons.'
    ],
    deliverables: 'Print & Deck Vector Masters (.AI, .EPS, .SVG, .PDF).'
  },
  {
    id: 9,
    discipline: 'photoshop',
    title: 'Coca-Cola: Coke Zero — Commercial Poster',
    subtitle: 'Beverage Key Art & Product Poster',
    category: 'Commercial Advertising & Product Poster',
    software: ['ps'],
    thumb: 'public/assets/images/illustrations/cokezero-poster.webp',
    image: 'assets/cokezero-poster.jpg',
    gallery: [
      { url: 'assets/cokezero-poster.jpg', label: 'Coke Zero — "The Pause That Refreshes" Commercial Poster' }
    ],
    spec: 'Adobe Photoshop • Product Extraction & Splash Composite',
    desc: 'High-impact beverage key art for Coca-Cola Zero Sugar featuring the glass bottle erupting from swirling ice cola and citrus slices under dramatic rim lighting.',
    pipeline: [
      'Photoshop: Contour extraction, specular glass highlights, and liquid swirl compositing.',
      'Grading: Crimson-to-obsidian studio vignette and retro lockup typography.'
    ],
    deliverables: '300 DPI Print Key Art PSD & Social Campaign Crop Assets.'
  },
  {
    id: 10,
    discipline: 'photoshop',
    title: 'Spider-Man: Miles Morales — Movie Poster',
    subtitle: 'Key Art & Rainy Street Bus Shelter Mockup',
    category: 'Key Art & Theatrical Poster Design',
    software: ['ps'],
    thumb: 'public/assets/images/illustrations/spiderman-mockup.webp',
    image: 'assets/spiderman-mockup.jpg',
    gallery: [
      { url: 'assets/spiderman-poster.jpg', label: 'Theatrical Key Art — Double Exposure & NYC Skyline' },
      { url: 'assets/spiderman-mockup.jpg', label: 'Rainy Night Bus Shelter Outdoor Display Mockup' }
    ],
    spec: 'Adobe Photoshop • Double Exposure & Outdoor Mockup',
    desc: 'Moody double-exposure theatrical movie poster blending Miles Morales with the glowing New York skyline, showcased in an atmospheric rainy street bus shelter lightbox mockup.',
    pipeline: [
      'Photoshop: Portrait silhouette double exposure merging NYC architecture with atmospheric crimson mist.',
      'Mockup: Wet street glass reflections and ambient urban light spill.'
    ],
    deliverables: '300 DPI Theatrical Key Art & Outdoor Transit Billboard Mockup.'
  },
  {
    id: 11,
    discipline: 'photoshop',
    title: 'Demon Slayer: Infinity Castle — Movie Poster',
    subtitle: 'Anime Theatrical Key Art & Cinema Lobby Mockup',
    category: 'Entertainment Key Art & Anime Poster',
    software: ['ps'],
    thumb: 'public/assets/images/illustrations/demonslayer-mockup.webp',
    image: 'assets/demonslayer-mockup.jpg',
    gallery: [
      { url: 'assets/demonslayer-poster.jpg', label: 'Theatrical Key Art — Hinokami Kagura Flame Vortex' },
      { url: 'assets/demonslayer-mockup.jpg', label: 'Illuminated Backlit Cinema Hallway Display Mockup' }
    ],
    spec: 'Adobe Photoshop • Digital Flame Painting & Cinema Display',
    desc: 'Theatrical anime key art centering Tanjiro Kamado unleashing Hinokami Kagura inside the shifting wooden architecture of the Infinity Castle, presented in a backlit cinema case mockup.',
    pipeline: [
      'Photoshop: Hand-painted flame particles, depth staging, and Japanese billing block.',
      'Mockup: Backlit acrylic cinema display integration with ambient floor reflections.'
    ],
    deliverables: 'Hi-Res Theatrical Master (300 DPI) & Cinema Mockup.'
  },
  {
    id: 12,
    discipline: 'photoshop',
    title: 'Men in Blue: World Cup — Tribute Poster',
    subtitle: 'Sports Editorial Tribute & Subway Platform Mockup',
    category: 'Sports Editorial & Theatrical Poster',
    software: ['ps'],
    thumb: 'public/assets/images/illustrations/meninblue-mockup.webp',
    image: 'assets/meninblue-mockup.jpg',
    gallery: [
      { url: 'assets/meninblue-poster.jpg', label: 'Sports Tribute Key Art — "Chak De India"' },
      { url: 'assets/meninblue-mockup.jpg', label: 'Modern Subway Station Poster Mockup' }
    ],
    spec: 'Adobe Photoshop • Sports Composite & Commuter Display',
    desc: 'High-energy cricket tribute poster uniting Rohit Sharma, Virat Kohli, and the squad amidst stadium floodlights and tricolor smoke flares, staged inside a subway platform display.',
    pipeline: [
      'Photoshop: Multi-player rim-lit composite with tricolor atmospheric smoke.',
      'Mockup: Subway concrete environment perspective warp and lighting pass.'
    ],
    deliverables: 'Editorial Print Poster (300 DPI) & Subway Commuter Mockup.'
  },
  {
    id: 13,
    discipline: 'photoshop',
    title: 'Gentle Giants — Wildlife Matte Painting',
    subtitle: 'Environmental Compositing & Photo Manipulation',
    category: 'Digital Matte Painting & Concept Art',
    software: ['ps'],
    thumb: 'public/assets/images/illustrations/elephant-manipulation.webp',
    image: 'assets/elephant-manipulation.jpg',
    gallery: [
      { url: 'assets/elephant-manipulation.jpg', label: 'Golden Hour Elephant Sanctuary in Mist' }
    ],
    spec: 'Adobe Photoshop • Multi-Plate Matte Painting',
    desc: 'Atmospheric wildlife matte painting blending a mother and calf elephant into a sunlit mist-filled jungle river with painted volumetric god rays and water ripple reflections.',
    pipeline: [
      'Photoshop: Multi-plate jungle, mountain, and wildlife seamless edge blending.',
      'Lighting: Volumetric golden hour shafts and water displacement ripples.'
    ],
    deliverables: '300 DPI Fine Art Print & 4K Environmental Master.'
  },
  {
    id: 14,
    discipline: 'photoshop',
    title: 'Campus Shoes — Sneaker Ad & 3D Mockup',
    subtitle: 'Commercial E-Commerce Ad & Smartphone Mockup',
    category: 'Commercial Advertising & Social Mockup',
    software: ['ps'],
    thumb: 'public/assets/images/illustrations/campus-mockup.webp',
    image: 'assets/campus-mockup.jpg',
    gallery: [
      { url: 'assets/campus-poster.jpg', label: 'E-Commerce Sneaker Launch Ad — "Prebook Now"' },
      { url: 'assets/campus-mockup.jpg', label: 'Isometric 3D Social Media Mockup Display' }
    ],
    spec: 'Adobe Photoshop • Product Retouch & Isometric Mockup',
    desc: 'Dynamic sneaker campaign creative featuring floating footwear over glowing neon rings, promo typography, and an isometric 3D Instagram smartphone display presentation.',
    pipeline: [
      'Photoshop: Product extraction, ground shadow synthesis, and neon gradient backdrops.',
      'Mockup: Isometric device screen warp with UI engagement overlays.'
    ],
    deliverables: 'Social Feed/Story Ad Variants & 3D Presentation Mockup.'
  },
  {
    id: 15,
    discipline: 'photoshop',
    title: 'Peaceful Yoga: Mind & Body — Event Poster',
    subtitle: 'Wellness Event Poster & Botanical Typography',
    category: 'Event Poster & Editorial Print Design',
    software: ['ps'],
    thumb: 'public/assets/images/illustrations/yoga-poster.webp',
    image: 'assets/yoga-poster.jpg',
    gallery: [
      { url: 'assets/yoga-poster.jpg', label: 'Peaceful Yoga — Botanical Event Poster' }
    ],
    spec: 'Adobe Photoshop • 300 DPI Editorial Event Print',
    desc: 'Serene wellness workshop poster framing a sunset meditation silhouette in sage botanical leaf shadows, balanced with crisp outlined/solid serif display typography.',
    pipeline: [
      'Photoshop: Circular sunrise vignette mask and botanical foreground framing.',
      'Typography: Workshop timetable grid and contrast hierarchy.'
    ],
    deliverables: '300 DPI Print Event Flyer & Digital Key Visual.'
  },
  {
    id: 16,
    discipline: 'photoshop',
    title: 'Artificial Intelligence for Beginners — Social Media Course Ad',
    subtitle: 'Photoshop 16-Bit PSB Composite • Illustrator Icons & Gen AI Stock',
    category: 'Social Media Advertising & Digital Composite',
    software: ['ps', 'ai', 'genai'],
    thumb: 'public/assets/images/illustrations/ai-course-ad-poster.webp',
    image: 'assets/ai-course-ad-poster.jpg',
    gallery: [
      { url: 'assets/ai-course-ad-poster.jpg', label: 'Final Composite Ad — "Artificial Intelligence for Beginners" (1080×1080, 300 PPI)' },
      { url: 'assets/ai-course-girl-stock.png', label: 'AI Stock Asset: Isolated Girl in Purple Hoodie with Laptop (persion layer)' },
      { url: 'assets/ai-course-brush-strokes.png', label: 'Photoshop Brushwork Layer: Yellow & Violet Painted Headline Strokes' },
      { url: 'assets/ai-course-icons-triad.png', label: 'Adobe Illustrator Component: Three-Icon Benefit Bar (Projects, Basics, Tools)' },
      { url: 'assets/ai-course-lightbulb.png', label: 'Visual Eye-Guide Asset: Isolated Yellow Lightbulb Graphic' },
      { url: 'assets/ai-course-fluted-glass.jpg', label: 'Atmospheric Overlay Texture: Vertical Fluted Glass (Soft Light Blend + Layer Mask)' }
    ],
    spec: 'Photoshop 16-Bit PSB (9 Nested Smart Objects) + Illustrator + Gen AI Stock • 300 DPI',
    desc: 'Square social media advertisement crafted for an AI beginners course using a modular Adobe Photoshop 16-bit Large Document (.psb) pipeline with 9 nested Smart Objects. Combines Generative AI custom stock imagery (the glasses-wearing character with laptop, lightbulb, and fluted glass refraction texture), Adobe Illustrator vector iconography and pill UI modules, expressive brush lettering (Permanent Marker, MadArtist, Segoe Print) over painted yellow/purple strokes, and Soft Light atmospheric glass streaks.',
    pipeline: [
      'Generative AI Stock Synthesis: Generating and isolating custom photoreal-illustrated stock assets (purple-hoodie character, glowing lightbulb, and vertical fluted glass refraction plate).',
      'Adobe Illustrator: Designing crisp vector benefit icons (Practical Projects chart, AI Basics CPU chip, Real-World Tools gear), hairline dividers, and gradient Enroll Now CTA pill.',
      'Adobe Photoshop (16-Bit PSB Compositing): Layering Soft Light masked fluted glass lighting over pastel radial color fills, painted brushstroke Smart Objects, and Permanent Marker / MadArtist / Inter typography.'
    ],
    deliverables: '16-Bit Master .PSB (9 Nested Smart Objects), 1080×1080 Social Ad Master, and Isolated Vector/Stock Kit.'
  }
];
