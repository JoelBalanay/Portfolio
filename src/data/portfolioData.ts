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
    favoriteGame: string;
    gamesList: string[];
    malLink: { label: string; handle: string; url: string };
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
    codename: 'JOEL // DLSU-CCS',
    navItems: [
      { id: 'status', label: 'STATUS', highlightIndex: 0 },
      { id: 'capabilities', label: 'CAPABILITIES', highlightIndex: 2 },
      { id: 'certifications', label: 'TROPHIES', highlightIndex: 1 },
      { id: 'calling-card', label: 'CALLING CARD', highlightIndex: 0 },
    ],
  },
  intro: {
    topTag: 'SYSTEM OVERRIDE // JOEL PILAPIL BALANAY II',
    headline: 'TAKE YOUR HEART',
    subline: 'LOADING DLSU-CCS PROTAGONIST DOSSIER...',
  },
  hero: {
    codename: 'JOEL PILAPIL BALANAY II',
    firstName: 'JOEL',
    lastName: 'BALANAY II',
    roleTag: 'FULL-STACK DEVELOPER // CLOUD & CYBER DEFENSE ANALYST',
    tagline:
      'Fourth-year BS Information Technology student at De La Salle University – Manila specializing in full-stack web engineering, AWS cloud infrastructure, Cisco enterprise networking, and cyber defense operations.',
    avatarCaption: 'DLSU-CCS // BSIT • AUG 2026',
    hp: { current: 999, max: 999 },
    sp: { current: 920, max: 999 },
    quickStats: [
      { label: 'CLASS', value: 'FULL-STACK & CYBER OPS', accent: 'crimson' },
      { label: 'LOCATION', value: 'LAS PIÑAS, METRO MANILA', accent: 'cyan' },
      { label: 'EDUCATION', value: 'DLSU MANILA • BSIT (2026)', accent: 'gold' },
    ],
    loreTitle: 'ABOUT ME',
    loreParagraphs: [
      'Outside of coding, cloud labs, and cybersecurity, I love unwinding with story-driven RPGs, action games, and competitive matches with friends. Persona 4 Golden is my all-time favorite game (I am completely obsessed with it), and it is a huge reason this site has a Persona-inspired 8-bit vibe.',
      'I also love listening to music—especially game soundtracks and chill beats while building projects (try the BGM toggle in the top bar!)—and watching anime in my free time, alongside staying active in Japanese culture initiatives with DLSU Nihon Kenkyuu Kai (NKK).',
    ],
    favoriteGame: 'Persona 4 Golden',
    gamesList: [
      'Metaphor: ReFantazio',
      'NieR:Automata',
      'Elden Ring',
      'Monster Hunter: World',
      'Wuthering Waves',
      'League of Legends',
      'Apex Legends',
      'Left 4 Dead 2',
    ],
    malLink: {
      label: 'MYANIMELIST',
      handle: 'Kirizaki_Hishiki',
      url: 'https://myanimelist.net/profile/Kirizaki_Hishiki',
    },
    primaryCta: { label: 'INSPECT LOADOUT', href: '#capabilities' },
    secondaryCta: { label: 'SEND CALLING CARD', href: '#calling-card' },
  },
  capabilities: {
    bannerCode: 'PHASE 02 // TACTICAL MATRIX',
    bannerTitle: 'CAPABILITIES',
    bannerSub: 'TECHNICAL STATS & EQUIPPED SKILL LOADOUT',
    radarTitle: 'CORE TECHNICAL PARAMETERS',
    radarSubtitle: 'DLSU-CCDA × AWS × CCNA // SYNC 99.4%',
    radarStats: [
      {
        axis: 'FRONTEND',
        shortLabel: 'FRT',
        rank: 'RANK S',
        value: 95,
        description:
          'React.js, Tailwind CSS, Shadcn UI, TanStack Query, HTML5, CSS3, JavaScript, and Figma—battle-tested leading the AdRIC multi-lab asset platform.',
      },
      {
        axis: 'CYBER OPS',
        shortLabel: 'CYB',
        rank: 'RANK S',
        value: 94,
        description:
          'DLSU Certified Cyber Defense Analyst (top final exam scorer): SOC tools, digital forensics, threat intelligence, and malicious artifact analysis.',
      },
      {
        axis: 'CLOUD & NET',
        shortLabel: 'CLD',
        rank: 'RANK A+',
        value: 90,
        description:
          'AWS (EC2, VPC, Cloud Foundations, Cloud Practitioner), Firebase, Google Cloud Console, and CCNA enterprise networking, routing, and SDN.',
      },
      {
        axis: 'BACKEND',
        shortLabel: 'BCK',
        rank: 'RANK A+',
        value: 88,
        description:
          'Node.js, Express.js, Prisma ORM, MySQL, MongoDB, PHP, SQL, plus Python, Java (OpenJDK), and C for scalable APIs and data pipelines.',
      },
      {
        axis: 'ANALYSIS',
        shortLabel: 'ANL',
        rank: 'RANK S',
        value: 92,
        description:
          'NLP text mining, Ishikawa (4Ms) root-cause analysis, requirements engineering, and ITIL 4 service strategy & data democratization.',
      },
    ],
    loadoutTitle: 'EQUIPPED SKILL LOADOUT',
    skills: [
      {
        id: 'sk-1',
        name: 'REACT, TAILWIND & SHADCN UI',
        category: 'FRONTEND',
        level: 96,
        exp: 95,
        icon: 'frontend',
        tag: 'LEAD // CAPSTONE',
        description:
          'React.js, Tailwind CSS, Shadcn UI, TanStack Query, HTML5, CSS3, and JavaScript—engineered the AdRIC Asset Management System with QR workflows.',
      },
      {
        id: 'sk-2',
        name: 'UI/UX & SYSTEMS DESIGN',
        category: 'DESIGN',
        level: 91,
        exp: 90,
        icon: 'uiux',
        tag: 'BUFF // UX FLOW',
        description:
          'Figma prototyping, user personas, journey maps, task analyses, and brand identity crafted for the Archex DLSU Arrows Express reservation platform.',
      },
      {
        id: 'sk-3',
        name: 'NODE.JS, EXPRESS & PRISMA',
        category: 'BACKEND',
        level: 90,
        exp: 88,
        icon: 'backend',
        tag: 'ACTIVE // API',
        description:
          'Full-stack REST APIs and relational/NoSQL data modeling with Node.js, Express.js, Prisma ORM, MySQL, MongoDB, PHP, and SQL.',
      },
      {
        id: 'sk-4',
        name: 'PYTHON, NLP & DATA MINING',
        category: 'BACKEND',
        level: 93,
        exp: 92,
        icon: 'problem',
        tag: 'RESEARCH // NLP',
        description:
          'Python, Google Colab, text classification, frequency analysis, and network visualization pipelines for Southeast Asian aviation safety research (1908–2026).',
      },
      {
        id: 'sk-5',
        name: 'CYBER DEFENSE & SOC OPS',
        category: 'SYSTEMS',
        level: 95,
        exp: 94,
        icon: 'security',
        tag: 'DISTINCTION // CCDA',
        description:
          'Threat & vulnerability management, SOC tools, digital forensics, threat intelligence, network defense, and malicious artifact analysis.',
      },
      {
        id: 'sk-6',
        name: 'AWS CLOUD & VIRTUALIZATION',
        category: 'SYSTEMS',
        level: 90,
        exp: 89,
        icon: 'cloud',
        tag: 'CREDLY // AWS',
        description:
          'Amazon Web Services (EC2, VPC), Cloud Computing, Virtualization, SaaS, Firebase, and Google Cloud Console deployments.',
      },
      {
        id: 'sk-7',
        name: 'CISCO NETWORKING & SDN',
        category: 'SYSTEMS',
        level: 91,
        exp: 90,
        icon: 'architecture',
        tag: 'VERIFIED // CCNA',
        description:
          'Enterprise networking, routing protocols, network automation, Software Defined Networking (SDN), and network security.',
      },
      {
        id: 'sk-8',
        name: 'SYSTEMS ANALYSIS & ITIL 4',
        category: 'DESIGN',
        level: 89,
        exp: 88,
        icon: 'motion',
        tag: 'STRATEGY // ITSM',
        description:
          'Requirements engineering, Ishikawa (4Ms) root-cause modeling (Essentiels Manila), ITIL 4 service strategy (URC), Git, GitHub, Java, and C.',
      },
    ],
  },
  certifications: {
    bannerCode: 'PHASE 03 // VERIFIED CREDENTIALS',
    bannerTitle: 'CERTIFICATIONS',
    bannerSub: 'UNLOCKED TROPHIES & CREDLY BADGES',
    trophyCountLabel: '7 / 7 TROPHIES UNLOCKED',
    items: [
      {
        id: 'cert-1',
        title: 'DLSU CERTIFIED CYBER DEFENSE ANALYST',
        issuer: 'DE LA SALLE UNIVERSITY – MANILA',
        date: 'NOV 27, 2026',
        rarity: 'PLATINUM',
        xpReward: 'TOP SCORER',
        credentialId: 'DLSU-CCDA',
        credentialUrl: 'https://www.credly.com/users/joel-balanay/badges/credly',
        summary:
          'Recognized as one of the highest scorers in the Cybersecurity Operations Final Exam, demonstrating proficiency in SOC tools, digital forensics, threat intelligence, and malicious artifact analysis.',
        details: [
          'Earned academic distinction among the top scorers in the DLSU Cybersecurity Operations Final Exam.',
          'Hands-on mastery of SOC monitoring workflows, threat intelligence correlation, and network defense.',
          'Practical proficiency in digital forensics investigation and malicious artifact analysis.',
        ],
        tags: ['DLSU-CCDA', 'SOC TOOLS', 'DIGITAL FORENSICS', 'THREAT INTEL'],
      },
      {
        id: 'cert-2',
        title: 'CCNA: ENTERPRISE NETWORKING, SECURITY & AUTOMATION',
        issuer: 'CISCO NETWORKING ACADEMY',
        date: 'JUL 29, 2025',
        rarity: 'PLATINUM',
        xpReward: 'CREDLY VERIFIED',
        credentialId: 'CISCO-CCNA-ENSA',
        credentialUrl: 'https://www.credly.com/badges/f8c0e2c2-3fee-4fa6-b33a-addeaa389135',
        summary:
          'Foundation in scalable network architectures, dynamic routing, security threat mitigation, WANs, virtualization, and programmable network automation across up to 41 hands-on Cisco lab activities.',
        details: [
          'Mastered dynamic routing, NAT, Quality of Service (QoS), and Wide Area Networks (WAN).',
          'Implemented security threat mitigation, Software Driven Networks (SDN), and network automation basics.',
          'Completed comprehensive Cisco Networking Academy hands-on labs and final exam.',
        ],
        tags: ['CCNA', 'DYNAMIC ROUTING', 'SDN', 'NETWORK AUTOMATION', 'QOS'],
      },
      {
        id: 'cert-3',
        title: 'NETWORK DEFENSE',
        issuer: 'CISCO',
        date: 'DEC 1, 2026',
        rarity: 'PLATINUM',
        xpReward: 'CREDLY VERIFIED',
        credentialId: 'CISCO-NETDEF',
        credentialUrl: 'https://www.credly.com/badges/061b3592-57af-49a2-bc8d-3eddfcef602c',
        summary:
          'Broad understanding of techniques to monitor and protect networks, including access controls, firewalls, cloud security, cryptography, and evaluating and responding to security alerts.',
        details: [
          'Applied defense-in-depth, network hardening, firewalls, access controls, and cloud/application security.',
          'Analyzed end-device and network logs to evaluate and respond to live security alerts.',
          'Implemented hashing, public key cryptography, integrity/authenticity checks, and security policies.',
        ],
        tags: ['NETWORK DEFENSE', 'FIREWALLS', 'DEFENSE-IN-DEPTH', 'CRYPTOGRAPHY'],
      },
      {
        id: 'cert-4',
        title: 'AWS CLOUD QUEST: CLOUD PRACTITIONER',
        issuer: 'AWS TRAINING AND CERTIFICATION',
        date: 'NOV 4, 2025',
        rarity: 'GOLD',
        xpReward: 'CREDLY VERIFIED',
        credentialId: 'AWS-QUEST-CP',
        credentialUrl: 'https://www.credly.com/badges/353d700c-d040-49e5-b583-2a345263d960',
        summary:
          'Hands-on AWS Training Badge earned by completing live solution-building assignments across AWS compute, networking, database, and security services.',
        details: [
          'Completed all role-based solution building assignments aligned to the AWS Cloud Practitioner track.',
          'Acquired practical experience configuring compute, networking, database, and security services in AWS.',
          'Verified on Credly via Amazon Web Services Training and Certification.',
        ],
        tags: ['AWS CLOUD QUEST', 'CLOUD PRACTITIONER', 'AWS CLOUD', 'HANDS-ON LABS'],
      },
      {
        id: 'cert-5',
        title: 'AWS ACADEMY GRADUATE – CLOUD FOUNDATIONS',
        issuer: 'AWS TRAINING AND CERTIFICATION',
        date: 'NOV 4, 2025',
        rarity: 'GOLD',
        xpReward: 'CREDLY VERIFIED',
        credentialId: 'AWS-ACAD-CF',
        credentialUrl: 'https://www.credly.com/badges/78ede399-dcc2-4cb5-adc4-028c22a52181',
        summary:
          'Credly-verified AWS Academy Training Badge validating foundational proficiency in AWS architecture, core cloud services, pricing models, and cloud support.',
        details: [
          'Completed the AWS Academy Cloud Foundations curriculum covering AWS Architecture and Core Services.',
          'Evaluated AWS pricing, billing models, cloud economics, and AWS Support tiers.',
          'Applied core AWS Cloud security and infrastructure concepts (EC2, VPC, IAM).',
        ],
        tags: ['AWS ARCHITECTURE', 'AWS CORE SERVICES', 'AWS PRICING', 'AWS CLOUD'],
      },
      {
        id: 'cert-6',
        title: 'PYTHON ESSENTIALS 1',
        issuer: 'CISCO & OPENEDG PYTHON INSTITUTE',
        date: 'DEC 1, 2026',
        rarity: 'RARE',
        xpReward: 'CREDLY VERIFIED',
        credentialId: 'CISCO-PY1',
        credentialUrl: 'https://www.credly.com/badges/48dc7c08-6e96-41b9-ad97-166a19ef44b8',
        summary:
          'Verified by Cisco in collaboration with OpenEDG Python Institute for proficiency in Python syntax, semantics, algorithmic thinking, and solving coding challenges with the Python Standard Library.',
        details: [
          'Mastered core Python programming concepts, procedural programming, and script debugging.',
          'Applied algorithmic and analytical thinking to solve implementation challenges with the Python Standard Library.',
          'Passed the comprehensive Cisco / OpenEDG Python Essentials 1 certification exam.',
        ],
        tags: ['PYTHON', 'ALGORITHMIC THINKING', 'SCRIPTING', 'OPENEDG'],
      },
      {
        id: 'cert-7',
        title: 'INTRODUCTION TO CYBERSECURITY',
        issuer: 'CISCO',
        date: 'DEC 1, 2026',
        rarity: 'RARE',
        xpReward: 'CREDLY VERIFIED',
        credentialId: 'CISCO-INTRO-CYB',
        credentialUrl: 'https://www.credly.com/badges/ea5d2303-69e1-4f3c-b358-b26da5232efc',
        summary:
          'Cisco Networking Academy credential validating foundational knowledge of cyber threats, network vulnerabilities, threat detection and defense, and privacy/data confidentiality.',
        details: [
          'Analyzed the global implications of cyber threats and industry-wide cybersecurity best practices.',
          'Learned core principles of network vulnerabilities, threat detection, and defensive controls.',
          'Passed the Cisco Networking Academy comprehensive final exam.',
        ],
        tags: ['CYBERSECURITY', 'THREAT DETECTION', 'DATA PRIVACY', 'CYBER BEST PRACTICES'],
      },
    ],
  },
  callingCard: {
    bannerCode: 'FINAL PHASE // TRANSMISSION',
    bannerTitle: 'CALLING CARD',
    bannerSub: 'ESTABLISH SECURE UPLINK // LAS PIÑAS, METRO MANILA',
    cardHeading: 'READY FOR THE NEXT MISSION,',
    cardBody:
      'Whether you need a full-stack frontend lead, an AWS & Cisco-trained cloud/network engineer, or a certified cyber defense analyst—let us build resilient, high-impact systems together. Reach out via email, phone (09694155906), or any verified channel on the right.',
    signature: '— JOEL PILAPIL BALANAY II',
    email: 'joel_p_balanay@dlsu.edu.ph',
    terminalPrompt: 'P3R-TERM://JOEL_BALANAY_II > UPLINK_READY_',
    socials: [
      {
        id: 'soc-email',
        label: 'DLSU EMAIL',
        handle: 'joel_p_balanay@dlsu.edu.ph',
        href: 'mailto:joel_p_balanay@dlsu.edu.ph',
        accent: 'crimson',
      },
      {
        id: 'soc-github',
        label: 'GITHUB REPO',
        handle: 'github.com/JoelBalanay',
        href: 'https://github.com/JoelBalanay',
        accent: 'cyan',
      },
      {
        id: 'soc-linkedin',
        label: 'LINKEDIN PROFILE',
        handle: 'joel-pilapil-balanay-ii',
        href: 'https://www.linkedin.com/in/joel-pilapil-balanay-ii-40a910343',
        accent: 'gold',
      },
      {
        id: 'soc-credly',
        label: 'CREDLY BADGES',
        handle: 'credly.com/users/joel-balanay',
        href: 'https://www.credly.com/users/joel-balanay',
        accent: 'white',
      },
    ],
    footerNote:
      'JOEL PILAPIL BALANAY II // DLSU-MANILA BSIT • PHANTOM RELOAD 8-BIT PORTFOLIO',
  },
};
