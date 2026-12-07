import Link from 'next/link';
import { MapPin } from 'lucide-react';
import { APPS } from '@/lib/apps';
import { PERSONAL_PROJECTS } from '@/lib/projects';
import { SITE } from '@/lib/site';
import { Wave } from '@/components/decor';
import { Logo } from '@/components/layout/navbar';

export function Footer() {
  const year = new Date().getFullYear();
  const linkClass = 'text-[14.5px] font-bold text-white/85 hover:text-white transition-colors';
  const headClass = 'font-extrabold text-[13px] tracking-[0.1em] uppercase text-[color:var(--sun)] mb-3.5';
  return (
    <footer className="relative bg-[color:var(--ink)] text-white pt-32 pb-10">
      <Wave position="top" shape="d" />
      <div className="max-w-[1180px] mx-auto px-5 sm:px-7">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-8">
          <div>
            <Logo dark />
            <p className="text-white/75 font-semibold text-[14.5px] leading-relaxed mt-2.5 max-w-[280px]">
              App and web development studio in {SITE.city}, Florida. Apps, websites and affordable hosting.
            </p>
            <address className="not-italic text-white/75 font-semibold text-[14.5px] leading-relaxed mt-4 space-y-1">
              <p className="flex items-center gap-1.5 text-white font-bold">
                <MapPin className="w-4 h-4 text-[color:var(--sun)]" /> {SITE.city}, {SITE.region}
              </p>
              <p className="max-w-[280px]">Serving {SITE.serviceAreas.slice(0, 4).join(', ')} and the Suncoast.</p>
              {SITE.email && (
                <p><a href={`mailto:${SITE.email}`} className={linkClass}>{SITE.email}</a></p>
              )}
              {SITE.phone && (
                <p><a href={`tel:${SITE.phone.replace(/[^+\d]/g, '')}`} className={linkClass}>{SITE.phone}</a></p>
              )}
            </address>
          </div>

          <nav aria-label="Our apps">
            <p className={headClass}>Our apps</p>
            <ul className="space-y-2">
              {APPS.map((a) => (
                <li key={a.slug}>
                  {a.status === 'coming-soon' ? (
                    <span className="text-[14.5px] font-bold text-white/55">{a.name} (coming soon)</span>
                  ) : (
                    <Link href={`/apps/${a.slug}`} className={linkClass}>{a.name}</Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Websites we built">
            <p className={headClass}>Websites</p>
            <ul className="space-y-2">
              {PERSONAL_PROJECTS.map((p) => (
                <li key={p.title}>
                  <a href={p.liveUrl} target="_blank" rel="noopener" className={linkClass}>{p.title}</a>
                </li>
              ))}
              <li><Link href="/projects" className={linkClass}>Example sites</Link></li>
            </ul>
          </nav>

          <nav aria-label="Site">
            <p className={headClass}>CodeMack</p>
            <ul className="space-y-2">
              <li><Link href="/#services" className={linkClass}>Services</Link></li>
              <li><Link href="/app-development-sarasota" className={linkClass}>App development in Sarasota</Link></li>
              <li><Link href="/web-design-sarasota" className={linkClass}>Web design in Sarasota</Link></li>
              <li><Link href="/#how" className={linkClass}>How it works</Link></li>
              <li><Link href="/projects" className={linkClass}>All apps and sites</Link></li>
              <li><Link href="/#contact" className={linkClass}>Get a quote</Link></li>
            </ul>
          </nav>
        </div>
        <div className="border-t border-white/10 mt-11 pt-5 flex flex-wrap justify-between gap-2 text-[13px] text-white/60">
          <span>&copy; {year} CodeMack. All rights reserved.</span>
          <span>Made in Sarasota, FL</span>
        </div>
      </div>
    </footer>
  );
}
