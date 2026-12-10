// Single source of truth for the homepage list, the Projects page and the detail pages.
export const projects = [
  {
    slug: 'ntunes',
    title: 'NTunes',
    tagline: 'Music Streaming, Wherever You Are',
    description:
      'A cross-platform music streaming app on 5 platforms that pulls from YouTube Music with a Piped fallback. Features a redesigned player and artist screens with smooth animations, real-time synced lyrics with Malayalam, Tamil and Hindi transliteration, and a built-in equalizer.',
    platform: 'Cross-platform (5 platforms)',
    categories: ['Flutter', 'GetX', 'Hive'],
    homeTags: ['Flutter', 'Music Streaming', 'GetX'],
    highlights: [
      'Streams from YouTube Music with an automatic Piped fallback',
      'Redesigned player and artist screens with smooth animations',
      'Real-time synced lyrics with Malayalam, Tamil and Hindi transliteration',
      'Built-in equalizer',
      'One codebase running on 5 platforms',
    ],
    image: '/images/projects/ntunes.webp',
    link: 'https://ntunes.vercel.app',
    linkLabel: 'Visit website',
    year: '2026',
  },
  {
    slug: 'zon',
    title: 'ZON',
    tagline: 'Every Download. One Quiet App.',
    description:
      'A desktop download manager for macOS, Windows and Linux. Splits files into up to 32 parallel parts and auto-resumes after crashes, and unifies video, audio and torrent downloads from 1000+ sites in one library. Backed by 9 automated test suites in CI and its own product website.',
    platform: 'Desktop: macOS, Windows, Linux',
    categories: ['Flutter', 'Dart', 'Desktop'],
    homeTags: ['Flutter', 'Download Manager', 'Desktop'],
    highlights: [
      'Splits files into up to 32 parallel parts',
      'Auto-resumes downloads after crashes',
      'Video, audio and torrent downloads from 1000+ sites in one library',
      '9 automated test suites running in CI',
      'Ships with its own product website',
    ],
    image: '/images/projects/zon.webp',
    link: 'https://zon-zeta.vercel.app',
    linkLabel: 'Visit website',
    year: '2026',
  },
  {
    slug: 'living-particles',
    title: 'Living Particles',
    tagline: 'A Generative Portrait Experiment',
    description:
      'An interactive art piece that samples any photo into thousands of particles that breathe, drift and respond to your cursor across 5 visual modes. No frameworks, no build step: plain HTML, CSS and JavaScript on a full-screen canvas.',
    platform: 'Web',
    categories: ['JavaScript', 'HTML Canvas', 'Generative Art'],
    homeTags: ['JavaScript', 'HTML Canvas', 'Generative Art'],
    highlights: [
      'Samples any photo into thousands of particles',
      'Particles breathe, drift and respond to the cursor',
      '5 distinct visual modes',
      'Plain HTML, CSS and JavaScript: no frameworks and no build step',
    ],
    image: '/images/projects/living-particles.webp',
    link: 'https://livingparticles.vercel.app',
    linkLabel: 'Visit website',
    year: '2026',
  },
  {
    slug: 'macry',
    title: 'Macry',
    tagline: 'Your Disk Called. It Wants Its Life Back.',
    description:
      'A native macOS app for finding and reclaiming disk space: smart scans for caches and logs, a storage browser, application uninstalls with leftovers, duplicate detection and developer-tool cache cleanup. Nothing is removed without review, and cleanups can run on a schedule.',
    platform: 'macOS 14+',
    categories: ['Swift', 'SwiftUI', 'macOS'],
    homeTags: ['Swift', 'SwiftUI', 'macOS'],
    highlights: [
      'Smart Scan across caches, logs, temporary files and app leftovers',
      'Cleanup review: every category is labelled Safe to Clean or Check First, and nothing is deleted without confirmation',
      'Storage browser to drill into any folder and sort by size, name or date',
      'Applications view showing app size and the leftovers an uninstall would leave behind',
      'Duplicate finder across folders you choose',
      'Developer tools: global caches (Xcode, Homebrew, npm, Docker and more), simulators, Xcode components and stale project artifacts',
      'Scheduled cleaning of Safe to Clean items on a weekly, monthly or custom interval',
      'Shared MacryCore library powering both the app and its widget extension',
    ],
    image: '/images/projects/macry.webp',
    link: 'https://macry.vercel.app',
    linkLabel: 'Visit website',
    year: '2026',
  },
  {
    slug: 'edith',
    title: 'EDITH',
    tagline: "Even Dead I'm The Hero",
    description:
      'A privacy-first ephemeral messaging app with anonymous sign-in, daily identity rotation, self-destructing messages and media, a secret-code vault, ghost mode, screenshot detection and an emergency wipe.',
    platform: 'Mobile',
    categories: ['Flutter', 'Supabase', 'Privacy'],
    homeTags: ['Flutter', 'Supabase', 'Privacy'],
    highlights: [
      'Anonymous sign-in with daily identity rotation',
      'Self-destructing messages and media',
      'Secret-code vault',
      'Ghost mode',
      'Screenshot detection',
      'Emergency wipe',
    ],
    image: '/images/projects/edith.webp',
    link: 'https://github.com/txngerine/edith',
    linkLabel: 'View source',
    year: '2026',
  },
];

export const homeProjectSlugs = ['ntunes', 'zon', 'living-particles', 'macry'];

export const getProject = (slug) => projects.find((p) => p.slug === slug);
export const getNextProject = (slug) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};
