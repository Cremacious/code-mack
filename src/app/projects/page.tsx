import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { PageHero } from '@/components/layout/page-hero';
import { Showcase } from '@/components/sections/showcase';
import { JsonLd } from '@/components/json-ld';
import { projectsJsonLd } from '@/lib/structured-data';

export const metadata: Metadata = {
  title: 'Apps & Websites | CodeMack Portfolio',
  description:
    'Everything CodeMack has built: DoughMate and Puzzle Ops for iPhone and Android, Dragonwilds Tracker, the Honeythorn Press website, and example sites for restaurants, dashboards and portfolios.',
  alternates: { canonical: '/projects' },
};

export default function ProjectsPage() {
  return (
    <>
      <JsonLd data={projectsJsonLd()} />
      <Navbar />
      <main>
        <PageHero>
          <Link href="/" className="inline-flex items-center gap-2 font-bold text-white/90 hover:text-white">
            <ArrowLeft className="w-4 h-4" /> Back to home
          </Link>
          <h1
            className="font-display font-extrabold h1-shadow mt-6"
            style={{ fontSize: 'clamp(40px, 5.5vw, 68px)', lineHeight: 1.02, letterSpacing: '-0.03em' }}
          >
            Apps and websites by CodeMack
          </h1>
          <p className="text-[18px] font-semibold text-white/95 max-w-[620px] mt-4 leading-relaxed">
            Our own apps on the App Store and Google Play, plus websites built for real businesses.
          </p>
        </PageHero>
        <div className="-mt-10">
          <Showcase showAll heading={false} />
        </div>
      </main>
      <Footer />
    </>
  );
}
