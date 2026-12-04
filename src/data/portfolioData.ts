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

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: 'Interactive' | 'Architecture' | 'Visual Systems';
  summary: string;
  details: string;
  technologies: string[];
  image: string;
  imageAlt: string;
  liveUrl: string;
  sourceUrl: string;
  isPlaceholderLinks: boolean;
}

export interface SkillItem {
  id: string;
  name: string;
  domain: 'Core Web' | 'Frontend Frameworks' | 'Architecture & Motion';
  focus: string;
  application: string;
}

export interface JourneyMilestone {
  id: string;
  phase: string;
  title: string;
  category: string;
  description: string;
  editableNote: string;
}

export interface SocialLinkItem {
  id: string;
  label: string;
  handle: string;
  href: string;
}

/**
 * SOMIR Portfolio Editable Configuration
 * Update any text, links, projects, technologies, or media URLs below
 * to personalize the portfolio without modifying layout components.
 */
export const PORTFOLIO_CONFIG = {
  brand: {
    name: 'SOMIR',
    title: 'WEB DEVELOPER',
    eyebrow: 'A CALMER TOMORROW.',
    tagline: 'WHERE CODE MEETS CREATIVITY.',
    ctaLabel: 'EXPLORE THE FUTURE',
    copyrightHolder: 'SOMIR',
    copyrightYear: '2026',
  },

  media: {
    heroPortrait: '/src/assets/images/hero_somir_portrait_1796406345217.jpg',
    heroPortraitAlt:
      'Photorealistic futuristic studio side-profile portrait illuminated by cerulean blue and neon rose rim lighting with subtle translucent liquid-chrome contour details along the jawline',
    aboutSculpture: '/src/assets/images/about_chrome_sculpture_1796406351793.jpg',
    aboutSculptureAlt:
      'Sculptural liquid chrome and dark smoked glass kinetic form over an obsidian pedestal lit in cerulean blue and neon rose',
    /**
     * Optional scroll-scrubbed video source.
     * When set to a valid MP4/WebM URL, the Cinematic Scroll Showcase scrubs video.currentTime
     * directly with scroll progress. When null, the real-time Three.js WebGL liquid-chrome
     * architectural monolith drives the same scroll-controlled timeline.
     */
    cinematicVideoUrl: null as string | null,
    cinematicPosterImage: '/src/assets/images/project_liquid_chrome_1796406346529.jpg',
  },

  navigation: [
    { label: 'HOME', href: '#home' },
    { label: 'ABOUT', href: '#about' },
    { label: 'PROJECTS', href: '#projects' },
    { label: 'SKILLS', href: '#skills' },
    { label: 'CONTACT', href: '#contact' },
  ],

  /**
   * Non-uniform milestone boundaries synchronized to specific visual transformation events
   * in the scroll-controlled 3D liquid-chrome monolith (or supplied video timeline).
   */
  cinematicMilestones: [
    {
      id: 'material-awakening',
      index: '01',
      start: 0.0,
      end: 0.24,
      kicker: 'Phase One · Surface Tension',
      heading: 'Precision Engineered Form',
      description:
        'Every interface begins with disciplined structure. Clean geometry, measured typographic rhythm, and purposeful spatial balance establish calm clarity before motion ever begins.',
      focusNote: 'Monolith Lock & Cerulean Key Illumination',
      accent: 'cerulean',
    },
    {
      id: 'liquid-kinematics',
      index: '02',
      start: 0.24,
      end: 0.56,
      kicker: 'Phase Two · Fluid Refraction',
      heading: 'Where Code Flows Like Light',
      description:
        'Scroll-driven shaders and spring physics transform static layouts into tactile surfaces—responding naturally to every gesture, forward or reverse, without sacrificing legibility.',
      focusNote: 'Liquid Chrome Shell Expansion & Harmonic Wave Field',
      accent: 'dual',
    },
    {
      id: 'modular-decomposition',
      index: '03',
      start: 0.56,
      end: 0.81,
      kicker: 'Phase Three · Modular Depth',
      heading: 'Crafted From Core To Surface',
      description:
        'Beneath the visual atmosphere lies maintainable TypeScript architecture, reusable systems, and GPU-aware rendering pipelines built to perform effortlessly across screens.',
      focusNote: 'Layered Core Separation & Neon Rose Rim Convergence',
      accent: 'rose',
    },
    {
      id: 'human-resonance',
      index: '04',
      start: 0.81,
      end: 1.0,
      kicker: 'Phase Four · Digital Presence',
      heading: 'Built For Memorable Impact',
      description:
        'Technology feels timeless when it recedes into pure experience. Each interaction is tuned to leave a lasting impression grounded in craft, restraint, and originality.',
      focusNote: 'Unified Resonance & Full Dual-Spectrum Alignment',
      accent: 'dual',
    },
  ] as CinematicMilestone[],

  about: {
    heading: 'BEYOND THE CODE.',
    subtitle: 'I BUILD DIGITAL EXPERIENCES.',
    intro:
      'I am SOMIR, a web developer focused on crafting refined, responsive, and visually memorable websites. This space introduces my creative direction and engineering approach—replace this placeholder biography with your own personal story, background, and voice.',
    philosophyTitle: 'Developer Philosophy',
    philosophyBody:
      'Great web experiences balance visual restraint with technical precision. Clean architecture, accessible interfaces, and smooth motion should work together quietly so the story always leads.',
    approachTitle: 'Creative Approach',
    approachBody:
      'From initial layout grids to interactive shaders and subtle micro-interactions, I treat every screen as an editorial composition designed to feel fast, tactile, and cohesive on desktop and mobile alike.',
    editablePillars: [
      {
        index: '01',
        title: 'Editorial Clarity',
        detail: 'Intentional hierarchy, breathable negative space, and crisp typography.',
      },
      {
        index: '02',
        title: 'Fluid Motion',
        detail: 'Scroll-synchronized storytelling and organic transitions built with restraint.',
      },
      {
        index: '03',
        title: 'Maintainable Systems',
        detail: 'Modular components and clean codebases prepared to grow with real needs.',
      },
    ],
  },

  projectsSection: {
    heading: 'SELECTED WORK.',
    lead: 'Editable project showcase slots prepared for your real builds, live deployments, and source repositories.',
  },

  projects: [
    {
      id: 'obsidian-commerce',
      index: '01',
      title: 'Project Showcase 01 — Spatial Product Platform',
      category: 'Interactive',
      summary:
        'Editable concept slot for a flagship web application featuring immersive product presentation and fluid page choreography.',
      details:
        'Use this space to document your problem statement, technical architecture, visual direction, and key engineering takeaways once you add your real project.',
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'GSAP'],
      image: '/src/assets/images/project_spatial_commerce_1796406346295.jpg',
      imageAlt:
        'Obsidian glass architectural display monolith resting above reflective liquid chrome with cerulean blue and neon rose edge lighting',
      liveUrl: '#contact',
      sourceUrl: 'https://github.com/',
      isPlaceholderLinks: true,
    },
    {
      id: 'chrome-motion-lab',
      index: '02',
      title: 'Project Showcase 02 — Liquid Shader Experiment',
      category: 'Visual Systems',
      summary:
        'Editable concept slot for a creative coding study exploring reflective surface physics, custom GLSL shaders, and cursor interaction.',
      details:
        'Replace this copy with details about your interactive graphics work, shader techniques, performance optimizations, and browser fallbacks.',
      technologies: ['Three.js', 'WebGL', 'TypeScript', 'CSS'],
      image: '/src/assets/images/project_liquid_chrome_1796406346529.jpg',
      imageAlt:
        'Macro studio view of an iridescent liquid chrome wave reflecting cerulean blue and neon rose studio softboxes',
      liveUrl: '#contact',
      sourceUrl: 'https://github.com/',
      isPlaceholderLinks: true,
    },
    {
      id: 'monolith-editorial',
      index: '03',
      title: 'Project Showcase 03 — Architectural Portfolio System',
      category: 'Architecture',
      summary:
        'Editable concept slot for a responsive editorial platform focused on typography, rapid loading, and structured visual storytelling.',
      details:
        'Customize this case study with your own design constraints, responsive breakpoints, accessibility decisions, and deployment workflow.',
      technologies: ['Next.js', 'React', 'TypeScript', 'Node.js'],
      image: '/src/assets/images/project_obsidian_architecture_1796406348837.jpg',
      imageAlt:
        'Minimalist obsidian glass and brushed titanium architectural pavilion at twilight with cerulean blue and neon rose reflections',
      liveUrl: '#contact',
      sourceUrl: 'https://github.com/',
      isPlaceholderLinks: true,
    },
    {
      id: 'kinetic-audio-interface',
      index: '04',
      title: 'Project Showcase 04 — Tactile Interface Study',
      category: 'Interactive',
      summary:
        'Editable concept slot for a precision web interface combining responsive controls, clean state management, and subtle acoustic feedback.',
      details:
        'Update this summary with your real feature breakdown, state architecture, and lessons learned while building interactive web software.',
      technologies: ['JavaScript', 'HTML', 'CSS', 'React'],
      image: '/src/assets/images/project_optical_synth_1796406350326.jpg',
      imageAlt:
        'Precision dark anodized aluminum and translucent optical glass hardware interface lit by cerulean blue and neon rose accents',
      liveUrl: '#contact',
      sourceUrl: 'https://github.com/',
      isPlaceholderLinks: true,
    },
  ] as ProjectItem[],

  skillsSection: {
    heading: 'MY DIGITAL TOOLKIT.',
    lead: 'Editable technology catalog ready to reflect your confirmed stack and areas of focus.',
  },

  skills: [
    {
      id: 'html',
      name: 'HTML',
      domain: 'Core Web',
      focus: 'Semantic Structure & Accessibility',
      application: 'Accessible document landmarks, clean markup, and standards-compliant foundations.',
    },
    {
      id: 'css',
      name: 'CSS',
      domain: 'Core Web',
      focus: 'Modern Layout & Visual Craft',
      application: 'Fluid responsive grids, custom tokens, SVG filters, and hardware-accelerated transitions.',
    },
    {
      id: 'javascript',
      name: 'JavaScript',
      domain: 'Core Web',
      focus: 'Interactive Browser Logic',
      application: 'Asynchronous workflows, DOM choreography, and responsive client-side interactivity.',
    },
    {
      id: 'typescript',
      name: 'TypeScript',
      domain: 'Frontend Frameworks',
      focus: 'Type-Safe Engineering',
      application: 'Predictable data contracts, scalable component props, and resilient refactoring.',
    },
    {
      id: 'react',
      name: 'React',
      domain: 'Frontend Frameworks',
      focus: 'Modular Component Interfaces',
      application: 'Composable UI architecture, custom hooks, and smooth state-driven experiences.',
    },
    {
      id: 'nextjs',
      name: 'Next.js',
      domain: 'Frontend Frameworks',
      focus: 'Full-Stack Web Applications',
      application: 'Structured routing, optimized asset delivery, and production-ready web foundations.',
    },
    {
      id: 'nodejs',
      name: 'Node.js',
      domain: 'Architecture & Motion',
      focus: 'Server & Tooling Runtime',
      application: 'API endpoints, build pipelines, and modern JavaScript backend workflows.',
    },
    {
      id: 'motion-webgl',
      name: 'GSAP & Three.js',
      domain: 'Architecture & Motion',
      focus: 'Cinematic Motion & Spatial Web',
      application: 'Scroll-controlled timelines, interactive shaders, and GPU-conscious 3D scenes.',
    },
  ] as SkillItem[],

  journeySection: {
    heading: 'MY JOURNEY.',
    lead: 'Editable timeline placeholders for your learning milestones, key builds, and personal growth.',
  },

  journey: [
    {
      id: 'journey-01',
      phase: 'Chapter 01',
      title: 'Web Foundations & Visual Craft',
      category: 'Learning Milestone',
      description:
        'Editable entry — describe how you started with HTML, CSS, and JavaScript and what sparked your interest in building for the web.',
      editableNote: 'Add your own timeframe or milestone label',
    },
    {
      id: 'journey-02',
      phase: 'Chapter 02',
      title: 'Modern Frameworks & Component Systems',
      category: 'Technical Growth',
      description:
        'Editable entry — highlight your transition into React, TypeScript, Next.js, and structuring clean reusable frontend architectures.',
      editableNote: 'Replace with your own project or study milestone',
    },
    {
      id: 'journey-03',
      phase: 'Chapter 03',
      title: 'Creative Engineering & Interactive Motion',
      category: 'Featured Practice',
      description:
        'Editable entry — share how you began blending art direction, scroll choreography, and fluid motion into cohesive digital products.',
      editableNote: 'Customize with key builds or achievements',
    },
    {
      id: 'journey-04',
      phase: 'Chapter 04',
      title: 'Next Frontier — Building With You',
      category: 'Current Focus',
      description:
        'Editable entry — outline the kinds of web projects, collaborations, or creative challenges you are excited to take on next.',
      editableNote: 'Update with your current status or goal',
    },
  ] as JourneyMilestone[],

  contact: {
    heading: "LET'S BUILD SOMETHING EXTRAORDINARY.",
    supportingText: "Have an idea? Let's turn it into something real.",
    email: 'hello@somir.dev',
    emailHelper: 'Replace hello@somir.dev in src/data/portfolioData.ts with your direct email address.',
    ctaLabel: 'Send Inquiry',
    socials: [
      {
        id: 'github',
        label: 'GitHub',
        handle: '@somir-dev',
        href: 'https://github.com/',
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        handle: 'in/somir-dev',
        href: 'https://linkedin.com/',
      },
      {
        id: 'x',
        label: 'X / Twitter',
        handle: '@somir_dev',
        href: 'https://x.com/',
      },
    ] as SocialLinkItem[],
  },
};
