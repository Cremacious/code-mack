import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { PageHero } from '@/components/layout/page-hero';
import { getApp } from '@/lib/apps';
import { LEGAL_KINDS, LEGAL_LABEL, LEGAL_SLUGS, getLegalDoc, type LegalKind } from '@/lib/app-legal';

// Shared by /apps/[slug]/privacy, /terms and /support.

export type LegalPageProps = { params: Promise<{ slug: string }> };

export function legalStaticParams() {
  return LEGAL_SLUGS.map((slug) => ({ slug }));
}

export async function legalMetadata(kind: LegalKind, { params }: LegalPageProps): Promise<Metadata> {
  const { slug } = await params;
  const doc = getLegalDoc(slug, kind);
  if (!doc) return {};
  const path = `/apps/${slug}/${kind}`;
  return {
    title: `${doc.title} | CodeMack`,
    description: `${doc.title} for the ${getApp(slug)?.name ?? slug} app by CodeMack.`,
    alternates: { canonical: path },
    openGraph: { title: doc.title, url: path, type: 'website' },
  };
}

export async function LegalPage({ kind, params }: LegalPageProps & { kind: LegalKind }) {
  const { slug } = await params;
  const app = getApp(slug);
  const doc = getLegalDoc(slug, kind);
  if (!app || !doc) notFound();

  return (
    <>
      <Navbar />
      <main>
        <PageHero>
          <Link href={`/apps/${app.slug}`} className="inline-flex items-center gap-2 font-bold text-white/90 hover:text-white">
            <ArrowLeft className="w-4 h-4" /> {app.name}
          </Link>
          <h1
            className="font-display font-extrabold h1-shadow mt-6"
            style={{ fontSize: 'clamp(34px, 4.5vw, 56px)', lineHeight: 1.05, letterSpacing: '-0.03em' }}
          >
            {doc.title}
          </h1>
          {doc.updated && <p className="text-[17px] font-semibold text-white/90 mt-2">Last updated: {doc.updated}</p>}
        </PageHero>

        <div className="max-w-[820px] mx-auto px-5 sm:px-7 -mt-6 pb-24 relative z-[3]">
          <article
            className={[
              'bg-white rounded-[32px] p-8 sm:p-10 text-[16px] leading-relaxed text-[color:var(--ink-2)]',
              'shadow-[0_6px_0_rgba(11,46,107,.07),0_24px_50px_-28px_rgba(11,46,107,.4)]',
              '[&_p]:mb-4 [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_li]:mb-2',
              '[&_h2]:font-display [&_h2]:font-extrabold [&_h2]:text-[22px] [&_h2]:text-[color:var(--ink)] [&_h2]:mt-8 [&_h2]:mb-3',
              '[&_h3]:font-bold [&_h3]:text-[17px] [&_h3]:text-[color:var(--ink)] [&_h3]:mt-6 [&_h3]:mb-2',
              '[&_strong]:text-[color:var(--ink)] [&_a]:font-bold [&_a]:underline [&_a]:underline-offset-2',
            ].join(' ')}
          >
            {doc.body}
          </article>

          <nav aria-label={`${app.name} legal and support`} className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-8 font-bold">
            {LEGAL_KINDS.filter((k) => k !== kind).map((k) => (
              <Link key={k} href={`/apps/${app.slug}/${k}`} className="underline underline-offset-2">
                {LEGAL_LABEL[k]}
              </Link>
            ))}
          </nav>
        </div>
      </main>
      <Footer />
    </>
  );
}
