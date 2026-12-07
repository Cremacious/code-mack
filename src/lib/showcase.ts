// ─── Home page showcase ──────────────────────────────────────────
// Apps and websites share one section. This list sets the order.
// The first entry is the big featured card. Entries after
// SHOWCASE_INITIAL are hidden until the visitor taps "See more work".
// To add a website: add it to src/lib/projects.ts, then list it here.

import { APPS, type App } from '@/lib/apps';
import { ALL_PROJECTS, type Project } from '@/lib/projects';

export type ShowcaseItem =
  | { kind: 'app'; app: App; featured: boolean }
  | { kind: 'site'; site: Project };

const ORDER: Array<{ app: string } | { site: string }> = [
  { app: 'puzzle-ops' },
  { site: 'Honeythorn Press' },
  { app: 'doughmate' },
  { app: 'dragonwilds-tracker' },
  { site: 'Restaurant Site' },
  { site: 'Admin Dashboard' },
  { site: 'Portfolio Site' },
  { app: 'roost' },
];

export const SHOWCASE_INITIAL = 5;

export const SHOWCASE: ShowcaseItem[] = ORDER.flatMap((entry, i): ShowcaseItem[] => {
  if ('app' in entry) {
    const app = APPS.find((a) => a.slug === entry.app);
    return app ? [{ kind: 'app', app, featured: i === 0 }] : [];
  }
  const site = ALL_PROJECTS.find((p) => p.title === entry.site);
  return site ? [{ kind: 'site', site }] : [];
});

// Which filter tabs an item shows under.
export function showcaseKinds(item: ShowcaseItem): Array<'app' | 'web'> {
  if (item.kind === 'site') return ['web'];
  return item.app.websiteUrl ? ['app', 'web'] : ['app'];
}
