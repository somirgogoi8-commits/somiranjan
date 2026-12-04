export interface CinematicMilestone {
  id: string;
  index: string;
  start: number;
  end: number;
  kicker: string;
  heading: string;
  description: string;
  focusNote: string;
  accent: 'cerulean' | 'rose' | 'dual';
}

export interface RealProjectShowcase {
  id: 'flexafit' | 'morning-miles';
  index: string;
  name: string;
  subtitle: string;
  domainLabel: string;
  liveUrl: string;
  ctaLabel: string;
  locationNote: string;
  tagline: string;
  description: string;
  architectureNote: string;
  highlights: string[];
  verifiedTechnologies: string[];
  desktopImage: string;
  desktopImageAlt: string;
  mobileImage: string;
  mobileImageAlt: string;
  accentTone: 'cerulean' | 'rose';
}

export interface ProgressStatItem {
  id: string;
  value: string;
  label: string;
  detail: string;
}

export interface SkillItem {
  id: string;
  name: string;
  domain: 'Core Web' | 'Frontend & Frameworks' | 'Motion, 3D & Cloud';
  focus: string;
  application: string;
  depthFactor: number;
  driftPhase: number;
}

export interface JourneyMilestone {
  id: string;
  chapter: string;
  title: string;
  category: string;
  description: string;
}

export interface SocialLinkItem {
  id: string;
  label: string;
  handle: string;
  href: string;
  verified?: boolean;
}

/**
 * SOMIR Portfolio — Single Centralized Editable Configuration
 * Personalize copy, stack, milestones, or contact details below without modifying layout components.
 */
export const PORTFOLIO_CONFIG = {
  brand: {
    name: 'SOMIR',
    fullName: 'Somiranjan Gogoi',
    identityLine: 'WEB DEVELOPER · CREATIVE TECHNOLOGIST · ASPIRING ENTREPRENEUR',
    heroHeadlineTop: 'BUILDING IDEAS.',
    heroHeadlineBottom: 'CREATING EXPERIENCES.',
    heroDescription:
      'I explore the intersection of technology, creativity and entrepreneurship to transform ambitious ideas into meaningful digital experiences.',
    primaryCtaLabel: 'EXPLORE MY WORLD',
    secondaryCtaLabel: 'SCROLL TO DISCOVER',
    tagline: 'WHERE CODE MEETS CREATIVITY.',
    copyrightHolder: 'SOMIR',
    copyrightYear: '2026',
  },

  media: {
    heroWorkspace: '/assets/hero/somir-tuf-workspace.jpg',
    heroWorkspaceAlt:
      'SOMIR working confidently on his matte black ASUS TUF Gaming F17 laptop inside a dark obsidian studio lit with cyan-blue key light and subtle neon-rose rim highlights',
    personalPortrait:
      '/assets/aistudio/WhatsApp_Image_2025-03-30_at_17.13.30_b92edc52_a1332db9.jpg',
    personalPortraitAlt: 'Personal portrait photograph of SOMIR',
    asusTufReference:
      '/assets/aistudio/3VT8MXKh0H_a6A12lCmAir54lgSZS29PGyQuW6rWVkJAiUWlATnIpN-J6RREBJYE7Nc2tZvvWIyRXMehf_N_iqhO_QFb7JczusPHt0RMWq-qdbaxx4QGEZ9ws1pKsK-iXZ9lyHDARO8cx5ua_8clnFosyQboBJs93fMWZGGGgi0yx1t9M6sqw9XF-OgyXqiS_fae3169d.jpg',
    cinematicVideoUrl: null as string | null,
    cinematicPosterImage: '/assets/live/flexafit-desktop.png',
  },

  navigation: [
    { label: 'HOME', href: '#home' },
    { label: 'ABOUT', href: '#about' },
    { label: 'PROJECTS', href: '#projects' },
    { label: 'SKILLS', href: '#skills' },
    { label: 'CONTACT', href: '#contact' },
  ],

  footerNavigation: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Journey', href: '#journey' },
    { label: 'Contact', href: '#contact' },
  ],

  cinematicMilestones: [
    {
      id: 'material-awakening',
      index: '01',
      start: 0.0,
      end: 0.24,
      kicker: 'Phase One · Technology',
      heading: 'Engineering With Intent',
      description:
        'Every digital experience begins with resilient structure—clean semantics, disciplined typography, and responsive architecture built to perform across every screen.',
      focusNote: 'Monolith Lock & Cyan-Blue Studio Key',
      accent: 'cerulean',
    },
    {
      id: 'liquid-kinematics',
      index: '02',
      start: 0.24,
      end: 0.56,
      kicker: 'Phase Two · Creativity',
      heading: 'Visual Storytelling In Motion',
      description:
        'Scroll-synchronized choreography, depth parallax, and organic transitions turn functional web products into memorable interactive journeys.',
      focusNote: 'Fluid Chrome Expansion & Harmonic Wave Field',
      accent: 'dual',
    },
    {
      id: 'modular-decomposition',
      index: '03',
      start: 0.56,
      end: 0.81,
      kicker: 'Phase Three · Entrepreneurship',
      heading: 'Ideas Built For Real People',
      description:
        'From studio fitness ecosystems to live city-wide event registration platforms, technology matters most when it solves real problems for real communities.',
      focusNote: 'Modular Shell Separation & Neon Rose Rim Convergence',
      accent: 'rose',
    },
    {
      id: 'human-resonance',
      index: '04',
      start: 0.81,
      end: 1.0,
      kicker: 'Phase Four · Digital World',
      heading: 'Built To Be Remembered',
      description:
        'Technology, creativity, and ambition converge into focused digital products designed to feel distinct, effortless, and enduring.',
      focusNote: 'Unified Dual-Spectrum Alignment',
      accent: 'dual',
    },
  ] as CinematicMilestone[],

  about: {
    heading: 'BEYOND THE SCREEN.',
    subtitle: 'I BUILD DIGITAL EXPERIENCES.',
    introPrimary:
      'I am SOMIR, a web developer interested in technology, creativity and entrepreneurship.',
    introSecondary:
      'I enjoy transforming ideas into digital products, exploring new technologies and building experiences that combine functionality with visual storytelling.',
    philosophyLabel: 'Personal Philosophy',
    philosophyQuote:
      'I believe technology should be more than just code. It should transform ideas into experiences that solve meaningful problems.',
    pillars: [
      {
        index: '01',
        title: 'Technology',
        detail: 'Writing clean, modern web code with attention to speed and responsiveness.',
      },
      {
        index: '02',
        title: 'Creativity',
        detail: 'Blending editorial typography, cinematic lighting, and interactive motion.',
      },
      {
        index: '03',
        title: 'Entrepreneurship',
        detail: 'Turning ambitious concepts into live products used by real communities.',
      },
    ],
  },

  progressSection: {
    kicker: '02. My Progress',
    heading: 'MEASURED BY WHAT IS BUILT.',
    statement:
      'Every number here reflects real, verifiable milestones in my journey—shipping live platforms, expanding my technical toolkit, and continuously pushing toward the next bold idea.',
    stats: [
      {
        id: 'shipped-platforms',
        value: '02',
        label: 'Live Platforms Shipped',
        detail: 'FlexaFit Studios and Morning Miles Club deployed in production.',
      },
      {
        id: 'technologies-explored',
        value: '10',
        label: 'Core Technologies Explored',
        detail: 'Spanning modern frontend, interactive motion, 3D graphics, and cloud tools.',
      },
      {
        id: 'journey-chapters',
        value: '04',
        label: 'Active Journey Chapters',
        detail: 'From first lines of code to shipping community-facing web platforms.',
      },
      {
        id: 'next-experiments',
        value: '∞',
        label: 'Ideas In Exploration',
        detail: 'Editable milestone slot — continuously experimenting with new creative tech.',
      },
    ] as ProgressStatItem[],
  },

  projectsSection: {
    kicker: '03. Featured Work',
    heading: 'TWO REAL PLATFORMS.',
    lead: 'Two live, production-deployed digital experiences built for real communities—presented across desktop and mobile.',
  },

  /**
   * EXACTLY TWO REAL VERIFIED PROJECTS — inspected directly from live URLs.
   */
  projects: [
    {
      id: 'flexafit',
      index: '01',
      name: 'FLEXAFIT',
      subtitle: 'Flexa Fit Studios · Digital Fitness Platform',
      domainLabel: 'flexafit.in',
      liveUrl: 'https://flexafit.in',
      ctaLabel: 'EXPLORE FLEXAFIT',
      locationNote: 'Golaghat, Assam',
      tagline: 'Train Stronger. Fuel Smarter. Live Better.',
      description:
        'The official digital platform for Flexa Fit Studio in Golaghat—uniting strength and conditioning gym training, Yoga, Dance, and Zumba divisions under one structured web experience.',
      architectureNote:
        'Built around real daily member workflows: dedicated trainer pages with in-browser workout PDF booklets, an interactive Diet Creator, live morning and evening floor batch schedules, transparent Adults and Students pricing, monthly Member & Trainer of the Month awards, and a Studio Wall of Honor.',
      highlights: [
        'Three Coaching Divisions (Gym, Yoga, Dance & Zumba)',
        'In-Browser Trainer Workout PDFs & Diet Creator',
        'Daily Batch Schedules & Transparent Price List',
        'Monthly Awards Spotlight & Wall of Honor',
      ],
      verifiedTechnologies: ['Web Application', 'Responsive UI', 'Interactive Directory', 'Custom Domain'],
      desktopImage: '/assets/live/flexafit-desktop.png',
      desktopImageAlt:
        'Live desktop capture of Flexa Fit Studios website at flexafit.in showing hero branding, Member of the Month spotlight, Trainers & PDFs, Diet Creator, and studio timings',
      mobileImage: '/assets/live/flexafit-mobile.png',
      mobileImageAlt:
        'Live mobile capture of Flexa Fit Studios website at flexafit.in showing mobile Trainer of the Month banner, hero typography, and quick division tabs',
      accentTone: 'cerulean',
    },
    {
      id: 'morning-miles',
      index: '02',
      name: 'MORNING MILES',
      subtitle: 'Morning Miles Club · Manhunt Event & Ticketing Platform',
      domainLabel: 'morning-miles.vercel.app',
      liveUrl: 'https://morning-miles.vercel.app/',
      ctaLabel: 'EXPLORE MORNING MILES',
      locationNote: 'Golaghat, Assam',
      tagline: 'The City Is Your Playground.',
      description:
        'The official event management, direct UPI registration, digital QR ticketing, and private host operations platform for Morning Miles Club’s real-world Manhunt urban chase and evasion event.',
      architectureNote:
        'Engineered for high-energy live event onboarding: features a live Early Bird countdown timer (₹69 Early Bird vs ₹99 Normal), streamlined Manhunt 2.0 registration, instant ticket lookup under My Tickets, official SCRAM gameplay rules, First Edition podium highlights, and a dedicated Host Portal.',
      highlights: [
        'Manhunt 2.0 Registration & Live Early Bird Countdown',
        'Direct UPI Registration & Digital QR Ticketing',
        'Ticket Status Lookup & SCRAM Event Rules',
        'Private Host Portal & Edition Highlights Gallery',
      ],
      verifiedTechnologies: ['React', 'Firebase / Firestore', 'Digital QR Ticketing', 'Vercel'],
      desktopImage: '/assets/live/morning-miles-desktop.png',
      desktopImageAlt:
        'Live desktop capture of Morning Miles Club Manhunt website at morning-miles.vercel.app showing Manhunt 2.0 Early Bird registration offer, live countdown timer, and Register Now actions',
      mobileImage: '/assets/live/morning-miles-mobile.png',
      mobileImageAlt:
        'Live mobile capture of Morning Miles Club Manhunt website at morning-miles.vercel.app showing mobile hero, registration CTA, and Early Bird offer card',
      accentTone: 'rose',
    },
  ] as RealProjectShowcase[],

  skillsSection: {
    kicker: '04. My Technology Stack',
    heading: 'THE DIGITAL TOOLKIT.',
    lead: 'Technologies I explore and work with across frontend architecture, interactive motion, 3D visuals, and web deployment. Scroll to feel the stack respond organically.',
  },

  skills: [
    {
      id: 'html',
      name: 'HTML',
      domain: 'Core Web',
      focus: 'Semantic Structure & Accessibility',
      application: 'Clean document landmarks, SEO metadata, and accessible web foundations.',
      depthFactor: 1.0,
      driftPhase: 0.2,
    },
    {
      id: 'css',
      name: 'CSS',
      domain: 'Core Web',
      focus: 'Editorial Layout & Visual Craft',
      application: 'Responsive grids, atmospheric dark design tokens, and smooth UI choreography.',
      depthFactor: 1.35,
      driftPhase: 1.1,
    },
    {
      id: 'javascript',
      name: 'JavaScript',
      domain: 'Core Web',
      focus: 'Interactive Client Engineering',
      application: 'Event-driven browser logic, live countdowns, and responsive user flows.',
      depthFactor: 0.85,
      driftPhase: 2.0,
    },
    {
      id: 'typescript',
      name: 'TypeScript',
      domain: 'Frontend & Frameworks',
      focus: 'Type-Safe Architecture',
      application: 'Predictable data models, maintainable component contracts, and confident scaling.',
      depthFactor: 1.45,
      driftPhase: 2.9,
    },
    {
      id: 'react',
      name: 'React',
      domain: 'Frontend & Frameworks',
      focus: 'Modular UI Systems',
      application: 'Composable interfaces powering interactive directories, ticketing views, and portals.',
      depthFactor: 1.1,
      driftPhase: 3.7,
    },
    {
      id: 'nextjs',
      name: 'Next.js',
      domain: 'Frontend & Frameworks',
      focus: 'Modern Web Routing & Delivery',
      application: 'Structured full-stack frontend architecture and optimized page loading.',
      depthFactor: 1.5,
      driftPhase: 4.5,
    },
    {
      id: 'nodejs',
      name: 'Node.js',
      domain: 'Frontend & Frameworks',
      focus: 'JavaScript Runtime & Tooling',
      application: 'Build workflows, API experimentation, and modern web development pipelines.',
      depthFactor: 0.9,
      driftPhase: 5.3,
    },
    {
      id: 'gsap',
      name: 'GSAP',
      domain: 'Motion, 3D & Cloud',
      focus: 'Cinematic Scroll Choreography',
      application: 'ScrollTrigger timelines, pinned visual stories, and velocity-reactive motion.',
      depthFactor: 1.6,
      driftPhase: 0.7,
    },
    {
      id: 'threejs',
      name: 'Three.js',
      domain: 'Motion, 3D & Cloud',
      focus: 'Spatial Web & WebGL Shaders',
      application: 'Real-time 3D reflections, procedural surfaces, and interactive WebGL depth.',
      depthFactor: 1.2,
      driftPhase: 1.8,
    },
    {
      id: 'firebase',
      name: 'Firebase',
      domain: 'Motion, 3D & Cloud',
      focus: 'Cloud Data & Live App Operations',
      application: 'Real-time Firestore workflows and backend services supporting live event apps.',
      depthFactor: 1.4,
      driftPhase: 3.2,
    },
  ] as SkillItem[],

  journeySection: {
    kicker: '05. My Journey',
    heading: 'THE JOURNEY SO FAR.',
    lead: 'Editable milestones tracing my path across code, visual storytelling, and building real digital products.',
  },

  journey: [
    {
      id: 'chapter-01',
      chapter: 'CHAPTER 01 — THE BEGINNING',
      title: 'The Beginning',
      category: 'Origins',
      description:
        'My introduction to web development and the beginning of my interest in technology.',
    },
    {
      id: 'chapter-02',
      chapter: 'CHAPTER 02 — EXPLORATION',
      title: 'Exploration',
      category: 'Frontend & Motion',
      description:
        'Learning modern frontend technologies and experimenting with website development.',
    },
    {
      id: 'chapter-03',
      chapter: 'CHAPTER 03 — BUILDING',
      title: 'Building',
      category: 'Live Production',
      description:
        'Developing my own digital projects, including FlexaFit and Morning Miles.',
    },
    {
      id: 'chapter-04',
      chapter: 'CHAPTER 04 — THE NEXT FRONTIER',
      title: 'The Next Frontier',
      category: 'Vision Ahead',
      description:
        'Exploring new ideas, creative technologies and entrepreneurial opportunities.',
    },
  ] as JourneyMilestone[],

  philosophySection: {
    kicker: '06. Personal Ethos',
    heading: 'THINK BEYOND WHAT EXISTS.',
    statement:
      "I don't want to limit myself to using technology. I want to understand it, experiment with it and use it to build things that make a difference.",
    caption: 'Curiosity · Craft · Ambition',
  },

  contact: {
    kicker: '07. Get In Touch',
    headingLine1: 'HAVE AN IDEA?',
    headingLine2: "LET'S BUILD IT.",
    supportingText:
      'Whether it is a web product, creative collaboration, or an ambitious digital concept, send a note and let us bring it to life.',
    email: 'hello@somir.dev',
    emailHelper:
      'Editable placeholder email — replace hello@somir.dev in src/data/portfolioData.ts with your preferred inbox.',
    ctaLabel: 'Send Inquiry',
    socials: [
      {
        id: 'instagram',
        label: 'Instagram',
        handle: '@the_forsaken_blade',
        href: 'https://www.instagram.com/the_forsaken_blade',
        verified: true,
      },
      {
        id: 'github',
        label: 'GitHub',
        handle: 'Add your GitHub profile URL',
        href: 'https://github.com/',
        verified: false,
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        handle: 'Add your LinkedIn profile URL',
        href: 'https://linkedin.com/',
        verified: false,
      },
    ] as SocialLinkItem[],
  },
};
