export type Project = {
  title: string;
  description: string;
  tech: string[];
  liveUrl: string;
  githubUrl: string | null;
  status: 'Live' | 'Example';
  statusColor: string;
  imagePath: string;
  category: 'personal' | 'example';
  type?: string;
  short: string; // one-line blurb for showcase cards
};

// ─── PERSONAL PROJECTS ───────────────────────────────────────────
// Reorder this array to change display order. Add new objects to add projects.
export const PERSONAL_PROJECTS: Project[] = [
  // Beehive Books is hidden for now. Add live web products here.
  {
    title: 'Honeythorn Press',
    description:
      'Website for Honeythorn, a writing services company and independent press that helps authors from brainstorm to published book, with services, resources, a books catalog and a contact page.',
    tech: ['Custom design', 'Mobile-first', 'SEO'],
    liveUrl: 'https://www.honeythornpress.com/',
    githubUrl: null,
    status: 'Live',
    statusColor: 'bg-emerald-400/20 text-emerald-300',
    imagePath: '/images/portfolio/honeythorn.png',
    category: 'personal',
    type: 'Live website',
    short: 'Writing services and an independent press, helping authors from brainstorm to published book.',
  },
];

// ─── EXAMPLE SITES ───────────────────────────────────────────────
// Reorder this array to change display order. Add new objects to add examples.
export const EXAMPLE_SITES: Project[] = [
  {
    title: 'Admin Dashboard',
    description:
      'A fully responsive admin dashboard with live Recharts data visualizations, KPI cards, and a product management table with sorting, order tracking, a multi-tab settings panel, and a data addition workflow.',
    tech: ['React', 'TanStack', 'TypeScript'],
    liveUrl: 'https://sales-dashboard-lyart-two.vercel.app',
    githubUrl: null,
    status: 'Example',
    statusColor: 'bg-sky-400/20 text-sky-300',
    imagePath: '/images/portfolio/dashboard2.png',
    category: 'example',
    type: 'Example web app',
    short: 'Live charts, KPI cards and product management in one responsive dashboard.',
  },
  {
    title: 'Restaurant Site',
    description:
      'A polished restaurant website with a menu, online reservation form, location info, and a photo gallery. Perfect for any food and hospitality business.',
    tech: ['Next.js', 'Tailwind CSS', 'Mobile-first'],
    liveUrl: 'https://food-example.vercel.app',
    githubUrl: null,
    status: 'Example',
    statusColor: 'bg-sky-400/20 text-sky-300',
    imagePath: '/images/portfolio/oleander.png',
    category: 'example',
    type: 'Example site',
    short: 'Menu, reservations, location and a photo gallery for a food business.',
  },
  {
    title: 'Portfolio Site',
    description:
      'A clean personal portfolio with a full-screen gallery, about section, contact form, and project showcase. Great for photographers, designers, and creatives.',
    tech: ['Next.js', 'Tailwind CSS', 'Animations'],
    liveUrl: 'https://art-portfolio-wheat.vercel.app',
    githubUrl: null,
    status: 'Example',
    statusColor: 'bg-sky-400/20 text-sky-300',
    imagePath: '/images/portfolio/art-portfolio.png',
    category: 'example',
    type: 'Example site',
    short: 'Full-screen gallery, about page and contact form for creatives.',
  },
];

// Combined export for /projects page
export const ALL_PROJECTS = [...PERSONAL_PROJECTS, ...EXAMPLE_SITES];
