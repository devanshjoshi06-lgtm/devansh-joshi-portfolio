export const person = {
  name: 'Devansh Joshi',
  firstName: 'Devansh',
  tagline: 'A Visual Thinker',
  role: 'Graphic Designer · Brand Designer · Visual Thinker',
  subheadline:
    'Crafting intentional brand identities, social creatives, print collateral, and crisp visual storytelling from Mumbai.',
  handle: '@devansh.design',
  email: 'work.devanshjoshi@gmail.com',
  phone: '+91 7620690163',
  phoneRaw: '7620690163',
  whatsappUrl:
    'https://wa.me/917620690163?text=Hi%20Devansh%2C%20I%20saw%20your%20graphic%20design%20portfolio%20and%20would%20like%20to%20connect!',
  birthday: '6th March, 2003',
  availability: '🟢 Graphic Designer @ B.I.G Media',
  location: 'Mumbai, India',
  timezone: 'GMT+5:30',
  experience: '2.5+ Years Craft',
  shortBio:
    'Mumbai-based Graphic Designer blending sharp visual clarity with brand strategy. From B.I.G Media campaigns and Harjai Technologies collateral to high-precision visual retouching at Knowledge Works.',
  behance: 'https://www.behance.net/devanshjoshi3',
  dribbble: 'https://dribbble.com',
  instagram: 'https://www.instagram.com/devansh_visualss/',
  linkedin: 'https://www.linkedin.com/in/devansh-joshi-431750221/',
  twitter: 'https://x.com',
};

export const nav = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export const quickStats = [
  { label: 'Current Studio', value: 'B.I.G Media', sub: 'Present' },
  { label: 'Core Toolkit', value: 'toolkit', sub: '5 Industry Apps' },
  { label: 'Formats Shipped', value: '12+', sub: 'Digital & Print Ready' },
  { label: 'Base & Languages', value: 'Mumbai', sub: 'English · Hindi · Marathi · Marwadi' },
];

export const clientLogos = [
  { name: 'Harjai Technologies', src: '/clients/logo_1_harjai_tech.png' },
  { name: 'HGG', src: '/clients/logo_2_hgg.png' },
  { name: 'Harjai Talent', src: '/clients/logo_3_harjai_talent.png' },
  { name: 'Harjai.AI', src: '/clients/logo_4_harjai_ai.png' },
  { name: 'big Media', src: '/clients/logo_5_big_media.png' },
  { name: 'BOMBAY COFFEE CO.', src: '/clients/logo_6_bombay_coffee.png' },
];

export type WorkType =
  | 'Brand Identity'
  | 'Social Media Posts'
  | 'Brochures & Print'
  | 'Wall Designs'
  | 'Mailers & Decks'
  | 'Event Posters';

export interface WorkPiece {
  id: string;
  brandId: string;
  brandName: string;
  type: WorkType;
  title: string;
  year: string;
  desc: string;
  /** Optional path under /work/... e.g. '/work/harjai-technologies/social-1.webp' */
  image?: string;
  /** Optional ordered multi-slide carousel images for Instagram/social carousels */
  gallery?: string[];
}

export interface BrandShowcase {
  id: string;
  order: string;
  name: string;
  logo: string;
  year: string;
  role: string;
  tagline: string;
  desc: string;
  accent: string;
  tools: string[];
  typography: string;
  colors: { name: string; hex: string }[];
  coverImage?: string;
  /** Optional Behance-style gapless vertical moodboard images */
  moodboard?: string[];
}

/** Ordered 1–6 exactly as curated by Devansh Joshi */
export const brandShowcases: BrandShowcase[] = [
  {
    id: 'big-media',
    order: '01',
    name: 'B.I.G Media',
    logo: '/clients/logo_5_big_media.png',
    year: '2027 — Present',
    role: 'Campaign & Brand Visuals',
    tagline: 'Scroll-stopping social campaigns, bold posters, print collateral & color-graded brand visuals.',
    desc: 'Contemporary graphic storytelling built for fast-moving digital feeds and high-impact promotional launches.',
    accent: '#EC7739',
    tools: ['Photoshop', 'Lightroom'],
    typography: 'TT Norms · Poppins · Anton',
    colors: [
      { name: 'B.I.G Orange', hex: '#EC7739' },
      { name: 'Charcoal', hex: '#222222' },
      { name: 'Warm Cream', hex: '#f2e7c9' },
    ],
  },
  {
    id: 'bombay-coffee',
    order: '02',
    name: 'Bombay Coffee Co.',
    logo: '/clients/logo_6_bombay_coffee.png',
    year: '2025',
    role: 'Cafe Brand & Print Collateral',
    tagline: 'Artisanal cafe menu layouts, roast packaging labels, social posts & launch posters.',
    desc: 'Warm Mumbai cafe aesthetic blending classic roast serif typography with clean packaging and social storytelling.',
    accent: '#d4af37',
    tools: ['CorelDRAW', 'InDesign', 'Photoshop'],
    typography: 'Instrument Serif + Inter',
    colors: [
      { name: 'Espresso', hex: '#2b1810' },
      { name: 'Crema Gold', hex: '#d4af37' },
      { name: 'Cream', hex: '#faf7f2' },
      { name: 'Roast', hex: '#8a5a36' },
    ],
    moodboard: [
      '/work/bombay-coffee/moodboard/1.png',
      '/work/bombay-coffee/moodboard/2.jpg',
      '/work/bombay-coffee/moodboard/3.png',
      '/work/bombay-coffee/moodboard/4.png',
      '/work/bombay-coffee/moodboard/5.jpg',
      '/work/bombay-coffee/moodboard/6.gif',
      '/work/bombay-coffee/moodboard/7.gif',
      '/work/bombay-coffee/moodboard/8.jpg',
      '/work/bombay-coffee/moodboard/9.jpg',
      '/work/bombay-coffee/moodboard/10.jpg',
    ],
  },
  {
    id: 'harjai-technologies',
    order: '03',
    name: 'Harjai Technologies',
    logo: '/clients/logo_1_harjai_tech.png',
    year: '2025 — 2027',
    role: 'Full-Stack Brand & Studio Collateral',
    tagline: 'Daily social media posts, brochures, office wall designs, mailers & executive PPT decks.',
    desc: 'End-to-end corporate visual system unifying social feeds, print brochures, environmental wall graphics, and leadership decks.',
    accent: '#4f75ff',
    tools: ['Illustrator', 'Photoshop', 'CorelDRAW', 'PowerPoint'],
    typography: 'Satoshi Display + Inter',
    colors: [
      { name: 'Cobalt', hex: '#4f75ff' },
      { name: 'Titanium', hex: '#0a0d14' },
      { name: 'Cyan', hex: '#00f0ff' },
      { name: 'Silver', hex: '#e2e8f0' },
    ],
  },
  {
    id: 'harjai-talent',
    order: '04',
    name: 'Harjai Talent',
    logo: '/clients/logo_3_harjai_talent.png',
    year: '2025 — 2027',
    role: 'Recruitment & Employer Brand Visuals',
    tagline: 'Hiring campaigns, welcome onboard posts, recruitment brochures & event banners.',
    desc: 'People-first visual communication designed to attract engineering talent and celebrate company culture.',
    accent: '#0ea5e9',
    tools: ['Illustrator', 'Photoshop', 'InDesign'],
    typography: 'Satoshi + Inter',
    colors: [
      { name: 'Sky Blue', hex: '#0ea5e9' },
      { name: 'Slate', hex: '#0f172a' },
      { name: 'Mint', hex: '#10b981' },
      { name: 'Ice', hex: '#f1f5f9' },
    ],
  },
  {
    id: 'harjai-ai',
    order: '05',
    name: 'Harjai.AI',
    logo: '/clients/logo_4_harjai_ai.png',
    year: '2027',
    role: 'AI Product & Launch Visuals',
    tagline: 'Futuristic product launch posts, pitch decks, solution brochures & digital banners.',
    desc: 'High-contrast tech visual language built for AI product storytelling, LinkedIn launches, and client pitch decks.',
    accent: '#06b6d4',
    tools: ['Illustrator', 'Photoshop', 'PowerPoint'],
    typography: 'Satoshi Black + JetBrains Mono',
    colors: [
      { name: 'Electric Cyan', hex: '#06b6d4' },
      { name: 'Deep Navy', hex: '#081024' },
      { name: 'Cobalt', hex: '#2f4bf0' },
      { name: 'Pure White', hex: '#ffffff' },
    ],
  },
  {
    id: 'harjai-global-gurukul',
    order: '06',
    name: 'Harjai Global Gurukul',
    logo: '/clients/logo_2_hgg.png',
    year: '2025 — 2027',
    role: 'Education & Campus Design',
    tagline: 'Course brochures, campus wall graphics, event posters, certificates & social creatives.',
    desc: 'Structured academic and mentorship visuals spanning print prospectuses, campus wall installations, and student campaigns.',
    accent: '#22c55e',
    tools: ['CorelDRAW', 'InDesign', 'Illustrator', 'Photoshop'],
    typography: 'Instrument Serif + Satoshi',
    colors: [
      { name: 'Emerald', hex: '#22c55e' },
      { name: 'Gold', hex: '#f2b31b' },
      { name: 'Charcoal', hex: '#111827' },
      { name: 'Warm Cream', hex: '#faf8f3' },
    ],
  },
];

/**
 * Single source of truth for individual works across all brands.
 * Add real images under /public/work/<brandId>/... and set `image: '/work/...'`
 * to automatically update BOTH the Brand Showcase modal and the By Work Type gallery.
 */
export const workPieces: WorkPiece[] = [
  // 1. B.I.G Media
  {
    id: 'big-social-1',
    brandId: 'big-media',
    brandName: 'B.I.G Media',
    type: 'Social Media Posts',
    title: 'Power Creator Awards 2026 — Winners Club',
    year: '2027',
    desc: '5-slide creator spotlight carousel celebrating B.I.G Media winners at Times Entertainment Power Creator Awards 2026.',
    image: '/work/big-media/social-post-1/1.jpg',
    gallery: [
      '/work/big-media/social-post-1/1.jpg',
      '/work/big-media/social-post-1/2.jpg',
      '/work/big-media/social-post-1/3.jpg',
      '/work/big-media/social-post-1/4.jpg',
      '/work/big-media/social-post-1/5.jpg',
    ],
  },
  {
    id: 'big-social-2',
    brandId: 'big-media',
    brandName: 'B.I.G Media',
    type: 'Social Media Posts',
    title: 'Most Loved Creator of the Month — December 2026',
    year: '2027',
    desc: '2-slide creator spotlight carousel honoring Tanvi Gunjal as The People’s Favourite.',
    image: '/work/big-media/social-post-2/1.jpg',
    gallery: [
      '/work/big-media/social-post-2/1.jpg',
      '/work/big-media/social-post-2/2.jpg',
    ],
  },

  // 2. Bombay Coffee Co.
  {
    id: 'bcc-moodboard',
    brandId: 'bombay-coffee',
    brandName: 'Bombay Coffee Co.',
    type: 'Brand Identity',
    title: 'Bombay Coffee Co. — Brand Identity & Packaging',
    year: '2025',
    desc: 'Heritage-inspired coffee identity, packaging jars, typography, and merchandise moodboard.',
    image: '/work/bombay-coffee/moodboard/1.png',
    gallery: [
      '/work/bombay-coffee/moodboard/1.png',
      '/work/bombay-coffee/moodboard/2.jpg',
      '/work/bombay-coffee/moodboard/3.png',
      '/work/bombay-coffee/moodboard/4.png',
      '/work/bombay-coffee/moodboard/5.jpg',
      '/work/bombay-coffee/moodboard/6.gif',
      '/work/bombay-coffee/moodboard/7.gif',
      '/work/bombay-coffee/moodboard/8.jpg',
      '/work/bombay-coffee/moodboard/9.jpg',
      '/work/bombay-coffee/moodboard/10.jpg',
    ],
  },

  // 3. Harjai Technologies
  {
    id: 'ht-social-1',
    brandId: 'harjai-technologies',
    brandName: 'Harjai Technologies',
    type: 'Social Media Posts',
    title: 'We Are Hiring — .NET Developer',
    year: '2027',
    desc: 'Structured corporate hiring creative for .NET Developer openings in Mumbai.',
    image: '/work/harjai-technologies/social-post-1/1.jpg',
  },
  {
    id: 'ht-social-2',
    brandId: 'harjai-technologies',
    brandName: 'Harjai Technologies',
    type: 'Social Media Posts',
    title: 'We’re Hiring Right Now — Dialer Tester',
    year: '2027',
    desc: 'High-contrast blue-and-amber recruitment poster for Dialer Tester roles.',
    image: '/work/harjai-technologies/social-post-2/1.jpg',
  },
  {
    id: 'ht-social-3',
    brandId: 'harjai-technologies',
    brandName: 'Harjai Technologies',
    type: 'Social Media Posts',
    title: 'We’re Hiring — Domestic IT Recruiter',
    year: '2027',
    desc: 'Violet-gradient recruitment visual for Domestic IT Recruiter openings.',
    image: '/work/harjai-technologies/social-post-3/1.jpg',
  },
  {
    id: 'ht-social-4',
    brandId: 'harjai-technologies',
    brandName: 'Harjai Technologies',
    type: 'Social Media Posts',
    title: 'We Are Hiring — Field Service Engineer',
    year: '2027',
    desc: 'Split-geometry cyan-and-slate hiring poster for Field Service Engineer roles.',
    image: '/work/harjai-technologies/social-post-4/1.jpg',
  },
  {
    id: 'ht-social-5',
    brandId: 'harjai-technologies',
    brandName: 'Harjai Technologies',
    type: 'Social Media Posts',
    title: 'We’re Hiring — Middle East IT Recruiter',
    year: '2027',
    desc: 'Energetic violet-and-amber recruitment creative for Middle East IT Recruiter roles.',
    image: '/work/harjai-technologies/social-post-5/1.jpg',
  },
  {
    id: 'ht-social-6',
    brandId: 'harjai-technologies',
    brandName: 'Harjai Technologies',
    type: 'Social Media Posts',
    title: 'SHRM Tech 2026 — Exhibiting at Booth 53',
    year: '2027',
    desc: 'Event announcement creative for Harjai Technologies exhibiting at SHRM Tech 2026 Conference & Expo, Jio World Convention Centre.',
    image: '/work/harjai-technologies/social-post-6/1.jpg',
  },
  {
    id: 'ht-mailer-1',
    brandId: 'harjai-technologies',
    brandName: 'Harjai Technologies',
    type: 'Mailers & Decks',
    title: 'MRM 2026 — Q2 Invitation Mailers',
    year: '2027',
    desc: '2-variant corporate email invitation creatives for Harjai Technologies JAS’26 MRM.',
    image: '/work/harjai-technologies/mail-creative-1/1.jpg',
    gallery: [
      '/work/harjai-technologies/mail-creative-1/1.jpg',
      '/work/harjai-technologies/mail-creative-1/2.jpg',
    ],
  },
  {
    id: 'ht-brochure-1',
    brandId: 'harjai-technologies',
    brandName: 'Harjai Technologies',
    type: 'Brochures & Print',
    title: 'Harjai — AI | Technology | Talent Brochure',
    year: '2027',
    desc: '2-page corporate capabilities brochure covering Harjai.AI, Harjai Technologies, Harjai Talent, impact metrics, and case studies.',
    image: '/work/harjai-technologies/brochure-1/1.jpg',
    gallery: [
      '/work/harjai-technologies/brochure-1/1.jpg',
      '/work/harjai-technologies/brochure-1/2.jpg',
    ],
  },
  {
    id: 'ht-brochure-2',
    brandId: 'harjai-technologies',
    brandName: 'Harjai Technologies',
    type: 'Brochures & Print',
    title: 'Harjai Technologies — IT Staffing & Consulting Brochure',
    year: '2027',
    desc: '2-page enterprise brochure detailing domains served, IT staffing & consulting pillars, AI Recruiter, and skills matrix.',
    image: '/work/harjai-technologies/brochure-2/1.jpg',
    gallery: [
      '/work/harjai-technologies/brochure-2/1.jpg',
      '/work/harjai-technologies/brochure-2/2.jpg',
    ],
  },
  {
    id: 'ht-wall-1',
    brandId: 'harjai-technologies',
    brandName: 'Harjai Technologies',
    type: 'Wall Designs',
    title: 'Expo Stall Backdrop — Powering Intelligent Enterprises',
    year: '2027',
    desc: '3-item exhibition booth wall design showcase including flat backdrop artwork, live expo stall photo, and walkthrough video.',
    image: '/work/harjai-technologies/wall-design-1/1.jpg',
    gallery: [
      '/work/harjai-technologies/wall-design-1/1.jpg',
      '/work/harjai-technologies/wall-design-1/2.jpg',
      '/work/harjai-technologies/wall-design-1/3.mp4',
    ],
  },
  {
    id: 'ht-wall-2',
    brandId: 'harjai-technologies',
    brandName: 'Harjai Technologies',
    type: 'Wall Designs',
    title: 'Expo Wall — Digital Solutions for the Intelligent Enterprise',
    year: '2027',
    desc: 'Exhibition stall wall design spotlighting AI Developments, Salesforce Implementations, and Custom Development.',
    image: '/work/harjai-technologies/wall-design-2/1.jpg',
    gallery: [
      '/work/harjai-technologies/wall-design-2/1.jpg',
      '/work/harjai-technologies/wall-design-2/2.jpg',
    ],
  },

  // 4. Harjai Talent
  {
    id: 'htal-social-1',
    brandId: 'harjai-talent',
    brandName: 'Harjai Talent',
    type: 'Social Media Posts',
    title: 'Top Hiring Trends Shaping Tech Recruitment Globally',
    year: '2027',
    desc: '2-slide global tech recruitment carousel covering skills-first hiring, hybrid teams, and AI-driven recruitment.',
    image: '/work/harjai-talent/social-post-1/1.jpg',
    gallery: [
      '/work/harjai-talent/social-post-1/1.jpg',
      '/work/harjai-talent/social-post-1/2.jpg',
    ],
  },
  {
    id: 'htal-social-2',
    brandId: 'harjai-talent',
    brandName: 'Harjai Talent',
    type: 'Social Media Posts',
    title: 'Why Companies Trust Harjai Talent',
    year: '2027',
    desc: 'Infographic spotlight highlighting pre-vetted global talent access, faster closure, and culture-first hiring.',
    image: '/work/harjai-talent/social-post-2/1.jpg',
  },
  {
    id: 'htal-social-3',
    brandId: 'harjai-talent',
    brandName: 'Harjai Talent',
    type: 'Social Media Posts',
    title: 'What Recruiters Prioritize in Global Tech Talent',
    year: '2027',
    desc: 'International hiring insights graphic spotlighting proven expertise, fast learners, and global availability.',
    image: '/work/harjai-talent/social-post-3/1.jpg',
  },
  {
    id: 'htal-social-4',
    brandId: 'harjai-talent',
    brandName: 'Harjai Talent',
    type: 'Social Media Posts',
    title: 'Global Talent Alignment',
    year: '2027',
    desc: 'Borderless remote-team visual highlighting async workflows, culture over geography, and unified vision.',
    image: '/work/harjai-talent/social-post-4/1.jpg',
  },
  {
    id: 'htal-social-5',
    brandId: 'harjai-talent',
    brandName: 'Harjai Talent',
    type: 'Social Media Posts',
    title: 'Common Mistakes Companies Make While Hiring Global Talent',
    year: '2027',
    desc: 'Comparison infographic contrasting common global hiring pitfalls against structured talent solutions.',
    image: '/work/harjai-talent/social-post-5/1.jpg',
  },
  {
    id: 'htal-social-6',
    brandId: 'harjai-talent',
    brandName: 'Harjai Talent',
    type: 'Social Media Posts',
    title: 'Connecting Global Talent With Global Opportunity',
    year: '2027',
    desc: '6-slide carousel narrative on borderless hiring, remote impact, and connecting skills with opportunity.',
    image: '/work/harjai-talent/social-post-6/1.jpg',
    gallery: [
      '/work/harjai-talent/social-post-6/1.jpg',
      '/work/harjai-talent/social-post-6/2.jpg',
      '/work/harjai-talent/social-post-6/3.jpg',
      '/work/harjai-talent/social-post-6/4.jpg',
      '/work/harjai-talent/social-post-6/5.jpg',
      '/work/harjai-talent/social-post-6/6.jpg',
    ],
  },
  {
    id: 'htal-social-7',
    brandId: 'harjai-talent',
    brandName: 'Harjai Talent',
    type: 'Social Media Posts',
    title: 'How Hiring Expectations Differ Across Global Markets in 2026',
    year: '2027',
    desc: 'Connected orbital infographic breaking down global skills, culture, communication, and performance mindset.',
    image: '/work/harjai-talent/social-post-7/1.jpg',
  },
  {
    id: 'htal-social-8',
    brandId: 'harjai-talent',
    brandName: 'Harjai Talent',
    type: 'Social Media Posts',
    title: 'The Right Talent. The Right Opportunity.',
    year: '2027',
    desc: 'Architectural digital-bridge visual connecting global professionals and enterprise teams.',
    image: '/work/harjai-talent/social-post-8/1.jpg',
  },
  {
    id: 'htal-wall-1',
    brandId: 'harjai-talent',
    brandName: 'Harjai Talent',
    type: 'Wall Designs',
    title: 'Exhibition Booth Side Wall — Building Teams. Powering Growth.',
    year: '2027',
    desc: '3-view exhibition stall wall design & 3D booth mockups showcasing Harjai Talent’s 30+ years of global recruitment.',
    image: '/work/harjai-talent/wall-design-1/1.jpg',
    gallery: [
      '/work/harjai-talent/wall-design-1/1.jpg',
      '/work/harjai-talent/wall-design-1/2.jpg',
      '/work/harjai-talent/wall-design-1/3.jpg',
    ],
  },
  {
    id: 'htal-wall-2',
    brandId: 'harjai-talent',
    brandName: 'Harjai Talent',
    type: 'Wall Designs',
    title: 'Expo Wall — Global Staffing & Recruitment Partner',
    year: '2027',
    desc: 'Exhibition stall wall design highlighting Staff Augmentation, Recruitment Services, and World HRD Congress awards.',
    image: '/work/harjai-talent/wall-design-2/1.jpg',
    gallery: [
      '/work/harjai-talent/wall-design-2/1.jpg',
      '/work/harjai-talent/wall-design-2/2.jpg',
    ],
  },

  // 5. Harjai.AI
  {
    id: 'hai-social-1',
    brandId: 'harjai-ai',
    brandName: 'Harjai.AI',
    type: 'Social Media Posts',
    title: 'SHRM Tech 2026 — Meet Stella, AI Recruiter',
    year: '2027',
    desc: 'Futuristic dark-violet event creative introducing Stella, Harjai.AI’s AI Recruiter for Smart Hiring at SHRM Tech 2026.',
    image: '/work/harjai-ai/social-post-1/1.jpg',
  },
  {
    id: 'hai-wall-1',
    brandId: 'harjai-ai',
    brandName: 'Harjai.AI',
    type: 'Wall Designs',
    title: 'Exhibition Booth Backdrop — Meet Stella',
    year: '2027',
    desc: '3-view exhibition booth backdrop and 3D stall renders featuring Stella AI Recruiter for SHRM Tech.',
    image: '/work/harjai-ai/wall-design-1/1.jpg',
    gallery: [
      '/work/harjai-ai/wall-design-1/1.jpg',
      '/work/harjai-ai/wall-design-1/2.jpg',
      '/work/harjai-ai/wall-design-1/3.jpg',
    ],
  },
  {
    id: 'hai-wall-2',
    brandId: 'harjai-ai',
    brandName: 'Harjai.AI',
    type: 'Wall Designs',
    title: 'Conference Stage Backdrop — Powering Intelligent Enterprises',
    year: '2027',
    desc: '2-view corporate event wall backdrop and live conference installation photo.',
    image: '/work/harjai-ai/wall-design-2/1.jpg',
    gallery: [
      '/work/harjai-ai/wall-design-2/1.jpg',
      '/work/harjai-ai/wall-design-2/2.jpg',
    ],
  },
  {
    id: 'hai-wall-3',
    brandId: 'harjai-ai',
    brandName: 'Harjai.AI',
    type: 'Wall Designs',
    title: 'Expo Side Wall — Stella, Your AI Recruiter',
    year: '2027',
    desc: '3-item exhibition booth side wall showcase featuring flat backdrop artwork, live expo stall photo, and walkthrough video.',
    image: '/work/harjai-ai/wall-design-3/1.jpg',
    gallery: [
      '/work/harjai-ai/wall-design-3/1.jpg',
      '/work/harjai-ai/wall-design-3/2.jpg',
      '/work/harjai-ai/wall-design-3/3.mp4',
    ],
  },
  {
    id: 'hai-wall-4',
    brandId: 'harjai-ai',
    brandName: 'Harjai.AI',
    type: 'Wall Designs',
    title: 'Expo Wall — Reinvent Hiring with AI',
    year: '2027',
    desc: 'Exhibition stall wall design showcasing Stella AI Recruiter, AI Interviewer, AI Assessments, and Global Presence.',
    image: '/work/harjai-ai/wall-design-4/1.jpg',
    gallery: [
      '/work/harjai-ai/wall-design-4/1.jpg',
      '/work/harjai-ai/wall-design-4/2.jpg',
    ],
  },

  // 6. Harjai Global Gurukul
  {
    id: 'hgg-social-1',
    brandId: 'harjai-global-gurukul',
    brandName: 'Harjai Global Gurukul',
    type: 'Social Media Posts',
    title: 'Study in India — Expert Career Counselling',
    year: '2027',
    desc: 'Diagonal duotone campaign visual promoting career counselling and top college guidance across India.',
    image: '/work/hgg/social-post-1/1.jpg',
  },
  {
    id: 'hgg-social-2',
    brandId: 'harjai-global-gurukul',
    brandName: 'Harjai Global Gurukul',
    type: 'Social Media Posts',
    title: 'Not Sure What to Do in Your Career?',
    year: '2027',
    desc: 'Editorial serif-led counselling promo turning student career doubt into clear university direction.',
    image: '/work/hgg/social-post-2/1.jpg',
  },
];

export interface ProjectItem {
  id: string;
  title: string;
  client: string;
  category: 'Brand Identity' | 'Print & Collateral' | 'Retouch & Vector' | 'Campaign Visuals';
  year: string;
  tagline: string;
  desc: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  accent: string;
  stat: string;
  tools: string[];
  colors: { name: string; hex: string }[];
  typography: string;
  span?: 'wide' | 'normal';
}

export const projects: ProjectItem[] = [
  {
    id: 'harjai-system',
    title: 'Brand Social & Deck System',
    client: 'Harjai Technologies',
    category: 'Brand Identity',
    year: '2027',
    tagline: 'Cohesive daily social creatives, mailers, welcome posts & executive PPT decks.',
    desc: 'Unified visual templates keeping corporate messaging unmistakable across LinkedIn, email campaigns, and boardroom decks.',
    challenge:
      'Daily brand posts, new-hire welcome banners, and enterprise client decks previously lacked a unified typographic and grid rhythm.',
    solution:
      'Built a modular visual system across Illustrator, Photoshop, and PowerPoint with crisp cobalt hierarchy and reusable master grids.',
    deliverables: ['Social Posts', 'Mail Creatives', 'PPT Decks', 'Onboard Posts'],
    accent: '#4f75ff',
    stat: 'Unified Visual System',
    tools: ['Illustrator', 'Photoshop', 'PowerPoint'],
    colors: [
      { name: 'Titanium', hex: '#0a0d14' },
      { name: 'Cobalt', hex: '#4f75ff' },
      { name: 'Silver', hex: '#e2e8f0' },
      { name: 'Cyan', hex: '#00f0ff' },
    ],
    typography: 'Satoshi Display + Inter',
    span: 'wide',
  },
  {
    id: 'print-collateral',
    title: 'Print, Brochures & Visiting Cards',
    client: 'Corporate & Event Campaigns',
    category: 'Print & Collateral',
    year: '2027',
    tagline: 'Press-ready tri-fold brochures, flyers, visiting cards & custom certificates.',
    desc: 'High-clarity print communication engineered with exact CMYK bleeds, balanced spacing, and metallic foil aesthetics.',
    challenge:
      'Translating digital identities onto tactile paper stocks without losing legibility on small formats like visiting cards.',
    solution:
      'Engineered crisp print layouts in CorelDRAW and Adobe InDesign with structured margins, custom seals, and 300 DPI press PDFs.',
    deliverables: ['Brochures & Flyers', 'Visiting Cards', 'Certificates', 'Press PDFs'],
    accent: '#f2b31b',
    stat: '300 DPI Press Ready',
    tools: ['CorelDRAW', 'InDesign', 'Illustrator'],
    colors: [
      { name: 'Charcoal', hex: '#161311' },
      { name: 'Foil Gold', hex: '#f2b31b' },
      { name: 'Cotton', hex: '#f6f4ee' },
      { name: 'Copper', hex: '#c86432' },
    ],
    typography: 'Instrument Serif + Sans',
    span: 'normal',
  },
  {
    id: 'retouch-redraw',
    title: 'Image Retouching & Vector Redraws',
    client: 'Knowledge Works Pvt. Ltd.',
    category: 'Retouch & Vector',
    year: '2025',
    tagline: 'Clean background cutouts, text removal, clarity boost & vector redrawing.',
    desc: 'Precision post-production turning cluttered or low-res client assets into crystal-clear, publication-grade visuals.',
    challenge:
      'Restoring low-resolution images containing unwanted text overlays into spotless visuals under fast client turnaround.',
    solution:
      'Combined non-destructive Photoshop retouching, Lightroom tonal calibration, and crisp Illustrator vector tracing.',
    deliverables: ['Text Removal', 'Subject Cutouts', 'Vector Redraws', 'Clarity Fix'],
    accent: '#e8412c',
    stat: '14 Months Precision',
    tools: ['Photoshop', 'Illustrator', 'Lightroom'],
    colors: [
      { name: 'Slate', hex: '#1c1e24' },
      { name: 'Signal Red', hex: '#e8412c' },
      { name: 'Warm Paper', hex: '#f4f1ea' },
      { name: 'Graphite', hex: '#353a36' },
    ],
    typography: 'Satoshi + JetBrains Mono',
    span: 'normal',
  },
  {
    id: 'big-media-campaigns',
    title: 'B.I.G Media Visual Campaigns',
    client: 'B.I.G Media',
    category: 'Campaign Visuals',
    year: '2027',
    tagline: 'Scroll-stopping media graphics, bold campaign layouts & color grading.',
    desc: 'Contemporary graphic storytelling built for fast-moving social feeds and high-impact promotional launches.',
    challenge:
      'Capturing viewer attention within the first half-second on crowded mobile social feeds.',
    solution:
      'Paired oversized headline contrasts with Lightroom color grading and dynamic layered compositions.',
    deliverables: ['Campaign Visuals', 'Social Grids', 'Promo Posters', 'Brand Assets'],
    accent: '#a855f7',
    stat: 'Active Studio Role',
    tools: ['Photoshop', 'Illustrator', 'Lightroom'],
    colors: [
      { name: 'Obsidian', hex: '#090a10' },
      { name: 'Violet', hex: '#a855f7' },
      { name: 'Electric Cyan', hex: '#06b6d4' },
      { name: 'Pure White', hex: '#f8fafc' },
    ],
    typography: 'Unbounded + Satoshi',
    span: 'wide',
  },
  {
    id: 'bombay-coffee',
    title: 'Bombay Coffee Co. Collateral',
    client: 'Bombay Coffee Co.',
    category: 'Print & Collateral',
    year: '2025',
    tagline: 'Artisanal cafe menu layouts, roast labels & launch promo posters.',
    desc: 'Warm Mumbai cafe aesthetic blending classic roast typography with clean packaging badges.',
    challenge: 'Making print menus and bag labels feel artisanal while staying quick to scan.',
    solution: 'Crafted cream-and-gold roast labels, clean menu grids, and warm table tent graphics.',
    deliverables: ['Menu Layouts', 'Roast Labels', 'Promo Flyers'],
    accent: '#d4af37',
    stat: 'Print & Social Kit',
    tools: ['CorelDRAW', 'InDesign', 'Photoshop'],
    colors: [
      { name: 'Espresso', hex: '#111113' },
      { name: 'Crema Gold', hex: '#d4af37' },
      { name: 'Cream', hex: '#faf7f2' },
      { name: 'Roast', hex: '#8a5a36' },
    ],
    typography: 'Instrument Serif + Inter',
    span: 'normal',
  },
  {
    id: 'event-posters',
    title: 'Event Posters & Onboarding Series',
    client: 'Events & Internal Brands',
    category: 'Campaign Visuals',
    year: '2027',
    tagline: 'Bold event posters, "Thought of the Day" & welcome onboard graphics.',
    desc: 'Energetic typographic posters and internal culture visuals crafted for instant readability.',
    challenge: 'Keeping recurring cultural posts and event announcements fresh every week.',
    solution: 'Designed bold kinetic type locks and vibrant color-coded series templates.',
    deliverables: ['Event Posters', 'Welcome Posts', 'Thought Series'],
    accent: '#22c55e',
    stat: 'Multi-Channel Engagement',
    tools: ['Illustrator', 'Photoshop', 'CorelDRAW'],
    colors: [
      { name: 'Carbon', hex: '#05070a' },
      { name: 'Acid Green', hex: '#22c55e' },
      { name: 'White', hex: '#ffffff' },
      { name: 'Cobalt', hex: '#2563eb' },
    ],
    typography: 'Satoshi Black + Mono',
    span: 'normal',
  },
];

export const services = [
  {
    id: 'brand-identity',
    number: '01',
    title: 'Social Media & Mail Creatives',
    tagline: 'Scroll-stopping posts aligned with your brand voice.',
    desc: 'Brand posts, emailers, welcome onboarding visuals, and recurring creative series.',
    deliverables: ['Social Posts', 'Mail Creatives', 'Onboard Banners', 'PPT Decks'],
    timeline: '2 – 5 Days',
  },
  {
    id: 'packaging',
    number: '02',
    title: 'Print, Brochures & Visiting Cards',
    tagline: 'Sharp physical collateral engineered for clean press output.',
    desc: 'CMYK press-ready brochures, flyers, business cards, and marketing handouts.',
    deliverables: ['Brochures', 'Flyers', 'Visiting Cards', 'Press PDFs'],
    timeline: '3 – 7 Days',
  },
  {
    id: 'typography',
    number: '03',
    title: 'Event Posters & Certificates',
    tagline: 'Bold typographic hierarchy built for instant visual clarity.',
    desc: 'High-impact promo posters, customized award certificates, and formatted PDFs.',
    deliverables: ['Event Posters', 'Certificates', 'PDF Formatting', 'Campaigns'],
    timeline: '2 – 4 Days',
  },
  {
    id: 'retouch',
    number: '04',
    title: 'Photo Retouching & Redrawing',
    tagline: 'Spotless cutouts, text removal, and crisp vector tracing.',
    desc: 'Transforming low-res assets into clean, sharp visuals with Photoshop & Illustrator.',
    deliverables: ['Cutouts', 'Text Removal', 'Color Grading', 'Vector Redraws'],
    timeline: '1 – 3 Days',
  },
];

export const experience = [
  {
    period: 'Present',
    role: 'Graphic Designer',
    company: 'B.I.G Media',
    location: 'Mumbai',
    active: true,
    summary: 'Driving campaign graphics, social storytelling, and brand visual assets.',
    highlights: ['Campaign Visuals', 'Social Systems', 'Print & Digital'],
  },
  {
    period: '10/2025 — 11/2026',
    role: 'Executive Graphic Designer',
    company: 'Harjai Technologies',
    location: 'Mumbai',
    active: false,
    summary: 'Delivered brand posts, emailers, brochures, flyers, visiting cards, posters & PPTs.',
    highlights: ['Social & Mail Posts', 'Brochures & Cards', 'PPTs & Certificates'],
  },
  {
    period: '07/2024 — 09/2025',
    role: 'Junior Associate',
    company: 'Knowledge Works Pvt. Ltd.',
    location: 'Mumbai',
    active: false,
    summary: 'Edited client visuals: cutouts, text removal, clarity enhancement & vector redraws.',
    highlights: ['Image Retouching', 'Cutouts & Cleanup', 'Vector Redraws'],
  },
];

export const education = [
  {
    period: '02/2024 — 06/2024',
    title: 'Diploma in Graphic Design',
    institution: 'Shankar MultiMedia',
  },
  {
    period: '07/2023 — 01/2024',
    title: 'Early Industry Experience',
    institution: 'Full-Time Work',
  },
  {
    period: '08/2020 — 04/2023',
    title: 'Bachelor of Commerce (B.Com)',
    institution: 'University Degree',
  },
];

export const tools = [
  { name: 'Photoshop', short: 'Ps', role: 'Retouch & Social', color: '#31A8FF', bg: 'rgba(49, 168, 255, 0.14)' },
  { name: 'Illustrator', short: 'Ai', role: 'Vectors & Logos', color: '#FF9A00', bg: 'rgba(255, 154, 0, 0.14)' },
  { name: 'InDesign', short: 'Id', role: 'Brochures & PDFs', color: '#FF3366', bg: 'rgba(255, 51, 102, 0.14)' },
  { name: 'Lightroom', short: 'Lr', role: 'Color Grading', color: '#38BDF8', bg: 'rgba(56, 189, 248, 0.14)' },
  { name: 'CorelDRAW', short: 'Cdr', role: 'Print & Cards', color: '#4ADE80', bg: 'rgba(74, 222, 128, 0.14)' },
  { name: 'PowerPoint', short: 'PPT', role: 'Executive Decks', color: '#FB7185', bg: 'rgba(251, 113, 133, 0.14)' },
];

export const languages = [
  { name: 'English', percent: 85 },
  { name: 'Hindi', percent: 95 },
  { name: 'Marathi', percent: 95 },
  { name: 'Marwadi', percent: 95 },
];

export const interests = [
  { name: 'Games', emoji: '🎮' },
  { name: 'Drawing', emoji: '🎨' },
  { name: 'Music', emoji: '🎵' },
  { name: 'Travel', emoji: '🧳' },
];

export const testimonials = [
  {
    highlight: 'elevated our daily communications.',
    quote:
      'Devansh consistently delivered clean social media creatives, mail posts, and executive PPTs on tight deadlines—',
    author: 'Rohan Mehta',
    role: 'Marketing Lead',
    company: 'Harjai Technologies',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=160&auto=format&fit=crop&q=80',
  },
  {
    highlight: 'remarkable speed and precision.',
    quote:
      'From crisp cutouts and tricky text removals to vector redraws, Devansh handled high-volume visual edits with ',
    author: 'Ananya Deshmukh',
    role: 'Production Coordinator',
    company: 'Knowledge Works Pvt. Ltd.',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=160&auto=format&fit=crop&q=80',
  },
  {
    highlight: 'always sharp and print-ready.',
    quote:
      'Our event posters, brochures, and welcome visuals looked effortlessly polished—making every launch smoother and ',
    author: 'Vikram Nair',
    role: 'Brand Manager',
    company: 'Bombay Coffee Co.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=160&auto=format&fit=crop&q=80',
  },
  {
    highlight: 'reliable graphic craftsmanship every day.',
    quote:
      'Whether an executive deck, custom certificate, or campaign visual, Devansh brings fresh energy and ',
    author: 'Priya Kapoor',
    role: 'Creative Producer',
    company: 'B.I.G Media Partner',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=160&auto=format&fit=crop&q=80',
  },
];
