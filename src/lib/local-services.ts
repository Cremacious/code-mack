// ─── Sarasota service pages ──────────────────────────────────────
// Each entry is a page at /<slug> aimed at local searches like
// "app developer Sarasota" or "web design Sarasota FL".
// Copy rules: "we" voice, no pricing, say "built" (not "shipped").

export type LocalService = {
  slug: string;
  kind: 'apps' | 'web';
  metaTitle: string;
  metaDescription: string;
  serviceName: string; // schema.org Service name
  title: string; // h1
  intro: string;
  overview: string[];
  offers: string[];
  fitsTitle: string;
  fits: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
  related: { href: string; label: string };
};

export const LOCAL_SERVICES: LocalService[] = [
  {
    slug: 'app-development-sarasota',
    kind: 'apps',
    metaTitle: 'App Developer in Sarasota, FL | iPhone & Android Apps | CodeMack',
    metaDescription:
      'CodeMack is an app development studio in Sarasota, Florida. We design and build iPhone and Android apps for local businesses and startups, from first idea to the App Store and Google Play.',
    serviceName: 'Mobile app development',
    title: 'App development in Sarasota, FL',
    intro:
      'We design and build iPhone and Android apps for businesses, creators and startups across Sarasota and the Suncoast, from the first sketch to the App Store and Google Play.',
    overview: [
      'CodeMack is a small app studio based in Sarasota. We build and publish our own apps, so we know the whole path: design, development, testing, store review and the updates that come after launch.',
      'You work directly with the developer building your app, not a sales team. We meet in person around Sarasota and Bradenton or over video, whichever suits you.',
    ],
    offers: [
      'iPhone and iPad apps',
      'Android apps for Google Play',
      'One codebase for both platforms',
      'App design and prototypes you can tap through',
      'App Store and Google Play publishing',
      'Accounts, payments, notifications and offline use',
      'Updates and support after launch',
      'A website to go with your app',
    ],
    fitsTitle: 'Apps that make sense for local businesses',
    fits: [
      { title: 'Booking and loyalty', text: 'Let customers book, reorder or collect rewards without calling.' },
      { title: 'Internal tools', text: 'Replace paper forms and spreadsheets with an app your team carries in their pocket.' },
      { title: 'Your startup idea', text: 'Turn an idea into a real app you can put in front of users and investors.' },
    ],
    faqs: [
      {
        q: 'How long does it take to build an app?',
        a: 'A focused first version usually takes a few weeks to a few months, depending on features. We give you a timeline with your quote and show you working previews along the way.',
      },
      {
        q: 'Do you build for both iPhone and Android?',
        a: 'Yes. We build one app that runs on both, then publish it to the App Store and Google Play under your own developer accounts.',
      },
      {
        q: 'How much does an app cost?',
        a: 'Every app is different, so every project is quoted on its own. Tell us what you have in mind and we will send a clear, free quote with no packages to squeeze into.',
      },
      {
        q: 'Do I need to be in Sarasota to work with you?',
        a: 'No. We are based in Sarasota and happy to meet locally in Sarasota, Bradenton, Lakewood Ranch or Venice, and we also work with clients anywhere in the US over video.',
      },
      {
        q: 'What happens after the app is live?',
        a: 'We can keep it up to date with new iOS and Android versions, fix issues, and add features as your business grows.',
      },
    ],
    related: { href: '/web-design-sarasota', label: 'Need a website too? Website design in Sarasota' },
  },
  {
    slug: 'web-design-sarasota',
    kind: 'web',
    metaTitle: 'Web Design in Sarasota, FL | Custom Websites & Hosting | CodeMack',
    metaDescription:
      'Custom website design and development in Sarasota, Florida. CodeMack builds fast, mobile-first websites and web apps for local businesses, with low-cost monthly hosting as an alternative to Squarespace and Wix.',
    serviceName: 'Website design and development',
    title: 'Website design in Sarasota, FL',
    intro:
      'Custom, mobile-first websites for Sarasota businesses, built to load fast, show up on Google and turn visitors into calls and bookings.',
    overview: [
      'CodeMack designs and builds websites for local businesses across Sarasota, Bradenton, Lakewood Ranch and Venice. Every site is custom, with no templates, and built with search and speed in mind from the start.',
      'Already on Squarespace or Wix? We can move your site over and host it for a low monthly fee, so you own your site and still have someone to call when you need a change.',
    ],
    offers: [
      'Custom design, no templates',
      'Mobile-first and fast loading',
      'Local SEO and Google Business Profile setup',
      'Contact forms, booking and online menus',
      'Web apps with logins, dashboards and databases',
      'Moving off Squarespace or Wix',
      'Low-cost monthly hosting',
      'Help with changes whenever you need them',
    ],
    fitsTitle: 'Sites we build for local businesses',
    fits: [
      { title: 'Restaurants and cafes', text: 'Menus, reservations, hours and directions that work on any phone.' },
      { title: 'Service businesses', text: 'Clear services, reviews and a quote form that sends leads straight to you.' },
      { title: 'Authors and creatives', text: 'Portfolios, books and galleries, like the site we built for Honeythorn Press.' },
    ],
    faqs: [
      {
        q: 'How long does a new website take?',
        a: 'Most small business sites take a few weeks from first call to launch. You see previews as we go and approve everything before it goes live.',
      },
      {
        q: 'Can you move my site off Squarespace or Wix?',
        a: 'Yes. We rebuild your site, move your content and domain, and host it for a low monthly fee so you are not locked into a site builder.',
      },
      {
        q: 'Will my website show up on Google?',
        a: 'Every site we build includes the basics search engines look for: fast pages, clean structure, page titles and descriptions, a sitemap and structured data. We can also help set up your Google Business Profile.',
      },
      {
        q: 'How much does a website cost?',
        a: 'Every project is quoted on its own. Tell us what you need and we will send a clear, free quote.',
      },
      {
        q: 'Do you work with businesses outside Sarasota?',
        a: 'Yes. We are based in Sarasota and meet locally around Sarasota, Bradenton, Lakewood Ranch and Venice, and we work with clients anywhere in the US over video.',
      },
    ],
    related: { href: '/app-development-sarasota', label: 'Thinking about an app? App development in Sarasota' },
  },
];

export const getLocalService = (slug: string) => LOCAL_SERVICES.find((s) => s.slug === slug)!;
