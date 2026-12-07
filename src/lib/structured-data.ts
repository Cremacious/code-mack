import { SITE } from '@/lib/site';
import { APPS, availableOn, storeLinks, type App } from '@/lib/apps';
import { ALL_PROJECTS, PERSONAL_PROJECTS } from '@/lib/projects';
import type { LocalService } from '@/lib/local-services';

// Stable ids so every page (and the app sites themselves) can point at the
// same CodeMack entities. App sites should reference ORG_ID in their own JSON-LD.
export const ORG_ID = `${SITE.url}/#organization`;
export const FOUNDER_ID = `${SITE.url}/#founder`;
export const WEBSITE_ID = `${SITE.url}/#website`;

const appUrl = (app: App) => `${SITE.url}/apps/${app.slug}`;
const appId = (app: App) => `${appUrl(app)}#app`;

function appType(app: App) {
  return app.websiteUrl && !app.appStoreUrl && !app.playStoreUrl ? 'WebApplication' : 'MobileApplication';
}

function areaServed() {
  return [
    ...SITE.serviceAreas.map((name) => ({ '@type': 'City', name: `${name}, FL` })),
    { '@type': 'State', name: 'Florida' },
    { '@type': 'Country', name: 'United States' },
  ];
}

function founderNode() {
  return {
    '@type': 'Person',
    '@id': FOUNDER_ID,
    name: SITE.founder,
    jobTitle: 'Founder',
    worksFor: { '@id': ORG_ID },
    // The App Store lists iOS apps under the founder's legal name, so that
    // developer page belongs to this Person and ties the apps to CodeMack.
    sameAs: [SITE.appStoreDeveloper.url, SITE.github].filter(Boolean),
  };
}

export function organizationJsonLd() {
  const liveApps = APPS.filter((a) => a.status !== 'coming-soon');
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Organization', 'ProfessionalService'],
        '@id': ORG_ID,
        name: SITE.name,
        alternateName: SITE.altNames,
        url: SITE.url,
        logo: `${SITE.url}/images/logo-cropped.png`,
        image: `${SITE.url}/opengraph-image`,
        description: SITE.description,
        founder: { '@id': FOUNDER_ID },
        address: {
          '@type': 'PostalAddress',
          addressLocality: SITE.city,
          addressRegion: SITE.region,
          addressCountry: SITE.country,
        },
        areaServed: areaServed(),
        ...(SITE.email ? { email: SITE.email } : {}),
        ...(SITE.phone ? { telephone: SITE.phone } : {}),
        knowsAbout: ['Mobile app development', 'iOS app development', 'Android app development', 'Web development', 'Website hosting', 'Next.js', 'React'],
        // sameAs is only for profiles that ARE CodeMack. App listings are linked
        // as products below, not as sameAs.
        sameAs: [SITE.github, SITE.playDeveloper.url].filter(Boolean),
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'CodeMack services',
          itemListElement: [
            'Mobile app development',
            'Custom website design and development',
            'Web application development',
            'Affordable monthly website hosting',
          ].map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })),
        },
      },
      founderNode(),
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: SITE.url,
        name: SITE.name,
        alternateName: SITE.altNames,
        publisher: { '@id': ORG_ID },
      },
      // Each app as its own entity, published by CodeMack, with links out to
      // every store listing and site. Search engines use these to connect
      // code-mack.dev with the listings and with the app sites.
      ...liveApps.map((a) => appNode(a)),
      {
        '@type': 'ItemList',
        name: 'Apps by CodeMack',
        itemListElement: liveApps.map((a, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@id': appId(a) } })),
      },
      {
        '@type': 'ItemList',
        name: 'Websites built by CodeMack',
        itemListElement: PERSONAL_PROJECTS.map((p, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: { '@type': 'WebSite', name: p.title, url: p.liveUrl, creator: { '@id': ORG_ID } },
        })),
      },
    ],
  };
}

function appNode(app: App) {
  const links = storeLinks(app);
  const os = availableOn(app).filter((o) => o !== 'Web');
  const install = app.appStoreUrl ?? app.playStoreUrl;
  return {
    '@type': appType(app),
    '@id': appId(app),
    name: app.storeName ?? app.name,
    alternateName: app.name,
    description: app.description,
    url: appUrl(app),
    image: `${SITE.url}${app.icon}`,
    applicationCategory: app.category,
    ...(os.length ? { operatingSystem: os.join(', ') } : {}),
    ...(install ? { installUrl: install, downloadUrl: links.filter((l) => l !== app.websiteUrl) } : {}),
    ...(links.length ? { sameAs: links } : {}),
    offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
    // iOS seller name is the founder's legal name; CodeMack is the brand.
    author: { '@id': FOUNDER_ID },
    publisher: { '@id': ORG_ID },
    brand: { '@id': ORG_ID },
  };
}

export function appJsonLd(app: App) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      appNode(app),
      { '@type': 'Organization', '@id': ORG_ID, name: SITE.name, url: SITE.url },
      founderNode(),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'CodeMack', item: SITE.url },
          { '@type': 'ListItem', position: 2, name: 'Apps', item: `${SITE.url}/projects` },
          { '@type': 'ListItem', position: 3, name: app.name, item: appUrl(app) },
        ],
      },
    ],
  };
}

export function projectsJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Apps and websites by CodeMack',
    url: `${SITE.url}/projects`,
    publisher: { '@id': ORG_ID },
    hasPart: [
      ...APPS.filter((a) => a.status !== 'coming-soon').map((a) => ({
        '@type': appType(a),
        '@id': appId(a),
        name: a.name,
        url: appUrl(a),
      })),
      ...ALL_PROJECTS.map((p) => ({
        '@type': 'WebSite',
        name: p.title,
        url: p.liveUrl,
        creator: { '@id': ORG_ID },
      })),
    ],
  };
}


export function localServiceJsonLd(service: LocalService) {
  const url = `${SITE.url}/${service.slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: `${service.serviceName} in ${SITE.city}, FL`,
        serviceType: service.serviceName,
        description: service.metaDescription,
        url,
        provider: { '@id': ORG_ID },
        areaServed: areaServed(),
      },
      { '@type': 'Organization', '@id': ORG_ID, name: SITE.name, url: SITE.url },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: service.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'CodeMack', item: SITE.url },
          { '@type': 'ListItem', position: 2, name: service.title, item: url },
        ],
      },
    ],
  };
}
