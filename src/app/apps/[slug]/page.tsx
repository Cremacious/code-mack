import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Check } from 'lucide-react';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { AppIcon } from '@/components/apps/app-icon';
import { AppButtons } from '@/components/apps/app-buttons';
import { JsonLd } from '@/components/json-ld';
import { PageHero } from '@/components/layout/page-hero';
import { APPS, STATUS_LABEL, getApp } from '@/lib/apps';
import { appJsonLd } from '@/lib/structured-data';
import { LEGAL_KINDS, LEGAL_LABEL, hasLegalPages } from '@/lib/app-legal';

type Props = { params: Promise<{ slug: string }> };

const LISTED = APPS.filter((a) => a.status !== 'coming-soon');

export const dynamicParams = false;

export function generateStaticParams() {
  return LISTED.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const app = getApp(slug);
  if (!app) return {};
  const title = `${app.storeName ?? app.name} | ${app.categoryLabel} app by CodeMack`;
  return {
    title,
    description: `${app.tagline} ${app.description}`.slice(0, 300),
    alternates: { canonical: `/apps/${app.slug}` },
    keywords: [app.name, app.storeName ?? app.name, `${app.name} app`, 'CodeMack', 'Code Mack', app.categoryLabel],
    openGraph: { title, description: app.tagline, url: `/apps/${app.slug}`, type: 'website', images: ['/opengraph-image'] },
    twitter: { card: 'summary_large_image', title, description: app.tagline },
    ...(app.appStoreUrl ? { itunes: { appId: app.appStoreUrl.match(/id(\d+)/)?.[1] ?? '' } } : {}),
  };
}

export default async function AppPage({ params }: Props) {
  const { slug } = await params;
  const app = getApp(slug);
  if (!app || app.status === 'coming-soon') notFound();
  const others = LISTED.filter((a) => a.slug !== app.slug);

  return (
    <>
      <JsonLd data={appJsonLd(app)} />
      <Navbar />
      <main>
        <PageHero>
          <Link href="/#work" className="inline-flex items-center gap-2 font-bold text-white/90 hover:text-white">
            <ArrowLeft className="w-4 h-4" /> All CodeMack apps
          </Link>
          <div className="flex flex-col sm:flex-row sm:items-center gap-6 mt-8">
            <AppIcon app={app} size={112} preload />
            <div>
              <span className="tag-pill bg-white/90 text-[color:var(--ink)]">
                {STATUS_LABEL[app.status]} · {app.categoryLabel}
              </span>
              <h1
                className="font-display font-extrabold h1-shadow mt-2"
                style={{ fontSize: 'clamp(40px, 5.5vw, 68px)', lineHeight: 1.02, letterSpacing: '-0.03em' }}
              >
                {app.name}
              </h1>
              <p className="text-[19px] font-semibold text-white/95 mt-1">{app.tagline}</p>
            </div>
          </div>
        </PageHero>

        <div className="max-w-[920px] mx-auto px-5 sm:px-7 -mt-6 pb-24 relative z-[3]">
          <div
            className="card-pop p-8 sm:p-10"
            style={{ background: `linear-gradient(150deg, ${app.tint[0]}, ${app.tint[1]})` }}
          >
            <span className="card-deco" style={{ width: 260, height: 260, right: -80, top: -90 }} />
            <div className="relative">
              <p className="text-[17px] leading-relaxed font-semibold mb-8">{app.description}</p>

              {app.features.length > 0 && (
                <>
                  <h2 className="font-display font-extrabold text-2xl mb-4">What {app.name} does</h2>
                  <ul className="grid sm:grid-cols-2 gap-3 mb-8">
                    {app.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 font-bold text-[15px]">
                        <span className="flex-none mt-0.5 w-[22px] h-[22px] rounded-full grid place-items-center bg-white text-[color:var(--ink)]">
                          <Check className="w-3.5 h-3.5" strokeWidth={3.5} />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </>
              )}

              {app.statusNote && <p className="mb-5 font-bold">{app.statusNote}</p>}
              <AppButtons app={app} />
              {hasLegalPages(app.slug) && (
                <p className="flex flex-wrap gap-x-5 gap-y-1 mt-6 text-sm font-bold">
                  {LEGAL_KINDS.map((k) => (
                    <Link key={k} href={`/apps/${app.slug}/${k}`} className="underline underline-offset-2">
                      {LEGAL_LABEL[k]}
                    </Link>
                  ))}
                </p>
              )}
            </div>
          </div>

          <div className="bg-white rounded-[32px] p-8 sm:p-10 mt-8 text-center shadow-[0_6px_0_rgba(11,46,107,.07),0_24px_50px_-28px_rgba(11,46,107,.4)]">
            <h2 className="font-display font-extrabold text-[28px] mb-2">Built by CodeMack</h2>
            <p className="font-semibold text-[color:var(--ink-2)] max-w-xl mx-auto mb-6">
              {app.name} was designed, built and published by CodeMack, an app and web studio in Sarasota, Florida.
              Want an app or website of your own?
            </p>
            <Link href="/#contact" className="btn btn-coral">Get a free quote</Link>
          </div>

          {others.length > 0 && (
            <div className="mt-14">
              <h2 className="font-display font-extrabold text-2xl mb-4">More apps from CodeMack</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {others.map((o) => (
                  <Link
                    key={o.slug}
                    href={`/apps/${o.slug}`}
                    className="card-pop items-center gap-4 p-5"
                    style={{ flexDirection: 'row', background: `linear-gradient(150deg, ${o.tint[0]}, ${o.tint[1]})` }}
                  >
                    <AppIcon app={o} size={56} />
                    <div>
                      <p className="font-display font-extrabold text-lg">{o.name}</p>
                      <p className="text-sm font-semibold opacity-80">{o.tagline}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
