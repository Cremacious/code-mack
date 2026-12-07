// ─── Site-wide constants ─────────────────────────────────────────
// Used by metadata, structured data (JSON-LD), the sitemap and the UI.

export const SITE = {
  name: 'CodeMack',
  altNames: ['Code Mack', 'Code-Mack', 'CodeMack Apps'],
  url: 'https://code-mack.dev',
  tagline: 'App & web development studio',
  description:
    'CodeMack is an independent app and web development studio in Sarasota, Florida. We build mobile apps, custom websites and web apps, and offer low-cost monthly website hosting as an alternative to Squarespace and Wix.',
  city: 'Sarasota',
  region: 'FL',
  country: 'US',
  // Not shown on the page. Only used in structured data so search engines
  // can connect the founder's name to CodeMack.
  founder: 'Chris Mackall',
  github: 'https://github.com/Cremacious',
  // Store developer pages. iOS apps are published under the founder's legal
  // name; Android apps under CodeMack. Both are linked to CodeMack in JSON-LD.
  appStoreDeveloper: { name: 'Chris Mackall', url: 'https://apps.apple.com/us/developer/chris-mackall/id6802409867' },
  playDeveloper: { name: 'CodeMack', url: null as string | null }, // add the Google Play developer page URL when live
} as const;
