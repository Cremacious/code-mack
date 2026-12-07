// ─── CodeMack apps ───────────────────────────────────────────────
// Each app gets a card on the home page and its own page at /apps/<slug>.
// Reorder this array to change display order.
// Every app is planned for both iOS and Android. When `appStoreUrl` or
// `playStoreUrl` is null, that store shows as "Coming soon". Add the link when
// the version goes live; structured data and the sitemap pick it up.

export type AppStatus = 'live' | 'in-review' | 'coming-soon';

export type App = {
  slug: string;
  name: string;
  storeName?: string; // full App Store listing name, used in SEO
  tagline: string;
  description: string;
  features: string[];
  category: string; // schema.org applicationCategory, e.g. 'GameApplication'
  categoryLabel: string; // shown on the page
  platforms: string[];
  status: AppStatus;
  appStoreUrl: string | null; // iOS. null = not out yet ("Coming soon")
  playStoreUrl: string | null; // Android. null = not out yet ("Coming soon")
  websiteUrl: string | null;
  statusNote?: string;
  icon: string; // 512px app icon in /public/images/apps
  glow: string; // accent color used for the icon's glow
  short: string; // one-line blurb for showcase cards
  tint: [string, string]; // pastel gradient behind the app's showcase card
  screenshots?: string[]; // phone screenshots (featured card), in /public/images/showcase
};

export const APPS: App[] = [
  {
    slug: 'doughmate',
    name: 'DoughMate',
    storeName: "DoughMate: Baker's Companion",
    tagline: 'Recipes and a baking calculator in your pocket.',
    description:
      'DoughMate is a baking companion app for your phone. Convert units, scale recipes, track your sourdough starter, and plan a bake backward from the time you want it ready. Your recipes stay on your device, with no account needed.',
    features: [
      'Recipe box with scaling and a step-by-step cook mode',
      'Sourdough starter tracking with feeding reminders',
      'Bake planner that works backward from your ready time',
      'Unit conversions and ingredient substitutions',
      'Named timers and a baking journal',
    ],
    category: 'LifestyleApplication',
    categoryLabel: 'Food & Drink',
    platforms: ['Mobile'],
    status: 'live',
    appStoreUrl: 'https://apps.apple.com/us/app/doughmate-bakers-companion/id6802765361',
    playStoreUrl: null,
    websiteUrl: null,
    icon: '/images/apps/doughmate.png',
    glow: '#ff8a6b',
    short: 'Recipes, a baking calculator and sourdough starter tracking in your pocket.',
    tint: ['#ffe2d2', '#ffc7ad'],
  },
  {
    slug: 'puzzle-ops',
    name: 'Puzzle Ops',
    storeName: 'Puzzle Ops: Logic Puzzles',
    tagline: 'Sudoku-style logic puzzles, one operation at a time.',
    description:
      'Puzzle Ops is a logic puzzle game for your phone. Work through a campaign of Operations that grow harder as you go, use Recon hints that reveal one logical step at a time, and play fully offline with no account.',
    features: [
      'A campaign of Operations that ramps up in difficulty',
      'Boot Camp mission that teaches the rules',
      'Recon hints that reveal one step at a time',
      'Plays fully offline, progress saves automatically',
    ],
    category: 'GameApplication',
    categoryLabel: 'Puzzle game',
    platforms: ['Mobile'],
    status: 'live',
    appStoreUrl: 'https://apps.apple.com/us/app/puzzle-ops-logic-puzzles/id6817792181',
    playStoreUrl: null,
    websiteUrl: null,
    icon: '/images/apps/puzzle-ops.png',
    glow: '#4caf50',
    short: 'Sudoku-style logic puzzles with a drill sergeant in your corner. Find every hidden enemy, earn Recon hints, and work through a campaign of Operations. Plays fully offline.',
    tint: ['#d9f5c8', '#9fdc80'],
    screenshots: ['/images/showcase/puzzle-ops-board.jpg', '/images/showcase/puzzle-ops-win.jpg'],
  },
  {
    slug: 'dragonwilds-tracker',
    name: 'Dragonwilds Tracker',
    tagline: 'Track your RuneScape: Dragonwilds collection.',
    description:
      'Dragonwilds Tracker is a free, unofficial collection tracker for RuneScape: Dragonwilds. It tracks more than 800 weapons, armour pieces, vestiges, quests, recipes, ammo and tools, with no sign-up and save codes to move your progress between devices.',
    features: [
      'Tracks 800+ items across 7 categories',
      'No account needed, progress stays in your browser',
      'Save codes to move progress between devices',
    ],
    category: 'GameApplication',
    categoryLabel: 'Game companion',
    platforms: ['Web', 'Mobile'],
    status: 'in-review',
    statusNote: 'Website live now. Mobile app coming soon.',
    appStoreUrl: null,
    playStoreUrl: null,
    websiteUrl: 'https://dragonwilds-tracker.com/',
    icon: '/images/apps/dragonwilds-tracker.png',
    glow: '#f0a830',
    short: 'Track 800+ items in RuneScape: Dragonwilds. No sign-up needed.',
    tint: ['#ffefc4', '#ffd98a'],
  },
  {
    slug: 'roost',
    name: 'Roost',
    tagline: 'Coming soon from CodeMack.',
    description:
      'Roost is the next app from CodeMack, currently in development. Check back soon for the launch.',
    features: [],
    category: 'MobileApplication',
    categoryLabel: 'In development',
    platforms: ['Mobile'],
    status: 'coming-soon',
    appStoreUrl: null,
    playStoreUrl: null,
    websiteUrl: null,
    icon: '/images/apps/roost.png',
    glow: '#e53935',
    short: 'Our next app, launching on iPhone and Android.',
    tint: ['#ffd9d9', '#ffb3b3'],
  },
];

export const STATUS_LABEL: Record<AppStatus, string> = {
  live: 'Live on the App Store',
  'in-review': 'Live on the web',
  'coming-soon': 'Coming soon',
};

// Where the app can actually be used today, derived from its links.
export function availableOn(app: App): string[] {
  return [
    ...(app.appStoreUrl ? ['iOS'] : []),
    ...(app.playStoreUrl ? ['Android'] : []),
    ...(app.websiteUrl ? ['Web'] : []),
  ];
}

export function storeLinks(app: App): string[] {
  return [app.appStoreUrl, app.playStoreUrl, app.websiteUrl].filter((u): u is string => Boolean(u));
}

export function getApp(slug: string) {
  return APPS.find((a) => a.slug === slug);
}
