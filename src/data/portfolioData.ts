export type SkillCategory = 'ALL' | 'FRONTEND' | 'BACKEND' | 'DESIGN' | 'SYSTEMS';

export type PixelSkillIconId =
  | 'frontend'
  | 'backend'
  | 'uiux'
  | 'architecture'
  | 'problem'
  | 'motion'
  | 'cloud'
  | 'security';

export type TrophyRarity = 'PLATINUM' | 'GOLD' | 'RARE';

export interface QuickStat {
  label: string;
  value: string;
  accent: 'crimson' | 'cyan' | 'gold';
}

export interface RadarStat {
  axis: string;
  shortLabel: string;
  rank: string;
  value: number; // 0 to 100
  description: string;
}

export interface SkillLoadoutItem {
  id: string;
  name: string;
  category: Exclude<SkillCategory, 'ALL'>;
  level: number; // 1-99
  exp: number; // 0-100 (maps to 10 segments)
  icon: PixelSkillIconId;
  tag: string;
  description: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  rarity: TrophyRarity;
  xpReward: string;
  credentialId: string;
  credentialUrl: string;
  summary: string;
  details: string[];
  tags: string[];
}

export interface SocialLinkItem {
  id: string;
  label: string;
  handle: string;
  href: string;
  accent: 'crimson' | 'cyan' | 'gold' | 'white';
}

export interface PortfolioData {
  hud: {
    levelBadge: string;
    statusText: string;
    codename: string;
    navItems: { id: string; label: string; highlightIndex: number }[];
  };
  intro: {
    topTag: string;
    headline: string;
    subline: string;
  };
  hero: {
    codename: string;
    firstName: string;
    lastName: string;
    roleTag: string;
    tagline: string;
    avatarCaption: string;
    hp: { current: number; max: number };
    sp: { current: number; max: number };
    quickStats: QuickStat[];
    loreTitle: string;
    loreParagraphs: string[];
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
  };
  capabilities: {
    bannerCode: string;
    bannerTitle: string;
    bannerSub: string;
    radarTitle: string;
    radarSubtitle: string;
    radarStats: RadarStat[];
    loadoutTitle: string;
    skills: SkillLoadoutItem[];
  };
  certifications: {
    bannerCode: string;
    bannerTitle: string;
    bannerSub: string;
    trophyCountLabel: string;
    items: CertificationItem[];
  };
  callingCard: {
    bannerCode: string;
    bannerTitle: string;
    bannerSub: string;
    cardHeading: string;
    cardBody: string;
    signature: string;
    email: string;
    terminalPrompt: string;
    socials: SocialLinkItem[];
    footerNote: string;
  };
}

export const portfolioData: PortfolioData = {
  hud: {
    levelBadge: 'LV. 99',
    statusText: 'ONLINE',
    codename: 'PHANTOM // 01',
    navItems: [
      { id: 'status', label: 'STATUS', highlightIndex: 0 },
      { id: 'capabilities', label: 'CAPABILITIES', highlightIndex: 2 },
      { id: 'certifications', label: 'TROPHIES', highlightIndex: 1 },
      { id: 'calling-card', label: 'CALLING CARD', highlightIndex: 0 },
    ],
  },
  intro: {
    topTag: 'SYSTEM OVERRIDE // P5R × P3R × 8-BIT',
    headline: 'TAKE YOUR HEART',
    subline: 'INITIALIZING PROTAGONIST DOSSIER...',
  },
  hero: {
    codename: 'CODENAME: JOKER-3R',
    firstName: 'ALEX',
    lastName: 'VANCE',
    roleTag: 'FULL-STACK ARCHITECT // UI TACTICIAN',
    tagline:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    avatarCaption: 'ARCANA: THE FOOL // LV.99',
    hp: { current: 999, max: 999 },
    sp: { current: 840, max: 999 },
    quickStats: [
      { label: 'CLASS', value: 'CREATIVE ENGINEER', accent: 'crimson' },
      { label: 'LOCATION', value: 'SHIBUYA / REMOTE', accent: 'cyan' },
      { label: 'STATUS', value: 'OPEN FOR MISSIONS', accent: 'gold' },
    ],
    loreTitle: 'CHARACTER LORE // DOSSIER',
    loreParagraphs: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
      'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Curabitur pretium tincidunt lacus, nulla gravida orci a odio nullam varius turpis.',
    ],
    primaryCta: { label: 'INSPECT LOADOUT', href: '#capabilities' },
    secondaryCta: { label: 'SEND CALLING CARD', href: '#calling-card' },
  },
  capabilities: {
    bannerCode: 'PHASE 02 // TACTICAL MATRIX',
    bannerTitle: 'CAPABILITIES',
    bannerSub: 'RPG STATS & EQUIPPED SKILL LOADOUT',
    radarTitle: 'SOCIAL & COMBAT PARAMETERS',
    radarSubtitle: 'ALL-OUT PERFORMANCE METRICS // SYNC 99.4%',
    radarStats: [
      {
        axis: 'FRONTEND',
        shortLabel: 'FRT',
        rank: 'RANK S',
        value: 96,
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      },
      {
        axis: 'UI / UX',
        shortLabel: 'UIX',
        rank: 'RANK S',
        value: 92,
        description: 'Sed do eiusmod tempor incididunt ut labore et dolore.',
      },
      {
        axis: 'ARCHITECTURE',
        shortLabel: 'ARC',
        rank: 'RANK A+',
        value: 89,
        description: 'Ut enim ad minim veniam, quis nostrud exercitation.',
      },
      {
        axis: 'BACKEND',
        shortLabel: 'BCK',
        rank: 'RANK A',
        value: 85,
        description: 'Duis aute irure dolor in reprehenderit in voluptate.',
      },
      {
        axis: 'PROBLEM SOLVING',
        shortLabel: 'PRB',
        rank: 'RANK S',
        value: 95,
        description: 'Excepteur sint occaecat cupidatat non proident.',
      },
    ],
    loadoutTitle: 'EQUIPPED SKILL LOADOUT',
    skills: [
      {
        id: 'sk-1',
        name: 'REACT & TYPESCRIPT',
        category: 'FRONTEND',
        level: 99,
        exp: 96,
        icon: 'frontend',
        tag: 'PASSIVE // MAX',
        description:
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus lacinia odio vitae vestibulum vestibulum.',
      },
      {
        id: 'sk-2',
        name: 'MOTION CHOREOGRAPHY',
        category: 'DESIGN',
        level: 94,
        exp: 92,
        icon: 'motion',
        tag: 'ACTIVE // CRIT',
        description:
          'Cras vehicula, mi eget laoreet venenatis, sem nulla laoreet enim, at dapibus arcu sapien ac eros.',
      },
      {
        id: 'sk-3',
        name: 'DESIGN SYSTEMS & UI',
        category: 'DESIGN',
        level: 92,
        exp: 90,
        icon: 'uiux',
        tag: 'BUFF // AOE',
        description:
          'Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.',
      },
      {
        id: 'sk-4',
        name: 'NODE & API ENGINES',
        category: 'BACKEND',
        level: 88,
        exp: 86,
        icon: 'backend',
        tag: 'ACTIVE // HEAVY',
        description:
          'Suspendisse potenti. Nullam ac erat ante. Integer ac orci et mauris convallis tempor non nec nulla.',
      },
      {
        id: 'sk-5',
        name: 'SYSTEM ARCHITECTURE',
        category: 'SYSTEMS',
        level: 91,
        exp: 89,
        icon: 'architecture',
        tag: 'PASSIVE // CORE',
        description:
          'Fusce euismod consequat ante. Lorem ipsum dolor sit amet, consectetuer adipiscing elit pellentesque.',
      },
      {
        id: 'sk-6',
        name: 'CLOUD & EDGE OPS',
        category: 'SYSTEMS',
        level: 84,
        exp: 82,
        icon: 'cloud',
        tag: 'SUPPORT // AUTO',
        description:
          'Aliquam tincidunt mauris eu risus. Vestibulum auctor dapibus neque nunc dignissim risus id metus.',
      },
      {
        id: 'sk-7',
        name: 'ALGORITHMIC STRATEGY',
        category: 'BACKEND',
        level: 95,
        exp: 94,
        icon: 'problem',
        tag: 'SPECIAL // EX',
        description:
          'Donec quis dui at dolor tempor interdum. Vivamus molestie gravida turpis morbi in sem quis dui.',
      },
      {
        id: 'sk-8',
        name: 'APPSEC & HARDENING',
        category: 'SYSTEMS',
        level: 86,
        exp: 84,
        icon: 'security',
        tag: 'SHIELD // NULL',
        description:
          'Praesent dapibus, neque id cursus faucibus, tortor neque egestas auguae, eu vulputate magna eros.',
      },
    ],
  },
  certifications: {
    bannerCode: 'PHASE 03 // THIEVES DEN VAULT',
    bannerTitle: 'CERTIFICATIONS',
    bannerSub: 'UNLOCKED TROPHIES & VERIFIED CREDENTIALS',
    trophyCountLabel: '6 / 6 TROPHIES UNLOCKED',
    items: [
      {
        id: 'cert-1',
        title: 'CLOUD SOLUTIONS ARCHITECT',
        issuer: 'LOREM CLOUD INSTITUTE',
        date: '2026 // Q1',
        rarity: 'PLATINUM',
        xpReward: '+5,000 EXP',
        credentialId: 'PHM-9921-PLT',
        credentialUrl: 'https://example.com/credential/phm-9921-plt',
        summary:
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mastered distributed resilience and multi-region failover.',
        details: [
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.',
          'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo.',
          'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla.',
        ],
        tags: ['ARCHITECTURE', 'DISTRIBUTED', 'HIGH-AVAILABILITY'],
      },
      {
        id: 'cert-2',
        title: 'ADVANCED FRONTEND ENGINEERING',
        issuer: 'IPSUM ACADEMY OF WEB',
        date: '2025 // Q4',
        rarity: 'PLATINUM',
        xpReward: '+4,500 EXP',
        credentialId: 'RLD-4088-PLT',
        credentialUrl: 'https://example.com/credential/rld-4088-plt',
        summary:
          'Consectetur adipiscing elit. Verified expertise in zero-jank rendering pipelines, accessibility, and motion systems.',
        details: [
          'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.',
          'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit sed quia consequuntur.',
          'Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet consectetur adipisci velit.',
        ],
        tags: ['REACT', 'PERFORMANCE', 'A11Y'],
      },
      {
        id: 'cert-3',
        title: 'HUMAN-CENTERED UI/UX MASTERY',
        issuer: 'DOLOR DESIGN GUILD',
        date: '2025 // Q2',
        rarity: 'GOLD',
        xpReward: '+3,200 EXP',
        credentialId: 'UIX-7712-GLD',
        credentialUrl: 'https://example.com/credential/uix-7712-gld',
        summary:
          'Quis nostrud exercitation ullamco laboris. Focused on kinetic typography, micro-interaction systems, and usability.',
        details: [
          'At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum.',
          'Deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non.',
        ],
        tags: ['DESIGN SYSTEMS', 'PROTOTYPING', 'INTERACTION'],
      },
      {
        id: 'cert-4',
        title: 'FULL-STACK SECURITY SPECIALIST',
        issuer: 'AMET CYBER FOUNDATION',
        date: '2024 // Q4',
        rarity: 'GOLD',
        xpReward: '+3,000 EXP',
        credentialId: 'SEC-3309-GLD',
        credentialUrl: 'https://example.com/credential/sec-3309-gld',
        summary:
          'Duis aute irure dolor in reprehenderit. Hardening modern web applications against OWASP threats and supply-chain attacks.',
        details: [
          'Et harum quidem rerum facilis est et expedita distinctio nam libero tempore cum soluta nobis.',
          'Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet.',
        ],
        tags: ['OWASP', 'ZERO-TRUST', 'AUTH'],
      },
      {
        id: 'cert-5',
        title: 'KUBERNETES & EDGE RUNTIME',
        issuer: 'CONSECTETUR CNC LABS',
        date: '2024 // Q2',
        rarity: 'RARE',
        xpReward: '+2,400 EXP',
        credentialId: 'K8S-1140-RAR',
        credentialUrl: 'https://example.com/credential/k8s-1140-rar',
        summary:
          'Excepteur sint occaecat cupidatat non proident. Orchestrating containerized workloads and edge serverless workers.',
        details: [
          'Itaque earum rerum hic tenetur a sapiente delectus ut aut reiciendis voluptatibus maiores.',
          'Alias consequatur aut perferendis doloribus asperiores repellat lorem ipsum dolor sit amet.',
        ],
        tags: ['CONTAINERS', 'CI/CD', 'EDGE'],
      },
      {
        id: 'cert-6',
        title: 'CREATIVE CODING & WEBGL',
        issuer: 'PIXEL & SHADER COLLECTIVE',
        date: '2024 // Q1',
        rarity: 'RARE',
        xpReward: '+2,200 EXP',
        credentialId: 'GFX-8080-RAR',
        credentialUrl: 'https://example.com/credential/gfx-8080-rar',
        summary:
          'Curabitur pretium tincidunt lacus. Real-time procedural animation, canvas graphics, and synthesized Web Audio.',
        details: [
          'Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus.',
          'Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae.',
        ],
        tags: ['WEB AUDIO', 'SVG MOTION', 'GSAP'],
      },
    ],
  },
  callingCard: {
    bannerCode: 'FINAL PHASE // TRANSMISSION',
    bannerTitle: 'CALLING CARD',
    bannerSub: 'ESTABLISH SECURE UPLINK // SEND A MISSION',
    cardHeading: 'SIR / MADAM OF DISTINGUISHED TASTE,',
    cardBody:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. We have set our sights on your next ambitious product, design system, or interactive experience. Prepare for an all-out collaboration—reply via the terminal channels below.',
    signature: '— THE PHANTOM DEVELOPER',
    email: 'phantom.dev@example.com',
    terminalPrompt: 'P3R-TERM://UPLINK_READY > AWAITING_TRANSMISSION_',
    socials: [
      {
        id: 'soc-email',
        label: 'DIRECT EMAIL',
        handle: 'phantom.dev@example.com',
        href: 'mailto:phantom.dev@example.com',
        accent: 'crimson',
      },
      {
        id: 'soc-github',
        label: 'GITHUB REPO',
        handle: 'github.com/phantom-reload',
        href: 'https://github.com',
        accent: 'cyan',
      },
      {
        id: 'soc-linkedin',
        label: 'LINKEDIN DOSSIER',
        handle: 'linkedin.com/in/phantom-reload',
        href: 'https://linkedin.com',
        accent: 'gold',
      },
      {
        id: 'soc-x',
        label: 'X / COMMS',
        handle: '@phantom_8bit',
        href: 'https://x.com',
        accent: 'white',
      },
    ],
    footerNote: 'PHANTOM RELOAD 8-BIT // BUILT WITH REACT, FRAMER MOTION & GSAP // ALL PLACEHOLDER COPY IN src/data/portfolioData.ts',
  },
};
