import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Check, MapPin } from 'lucide-react';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { PageHero } from '@/components/layout/page-hero';
import { AppIcon } from '@/components/apps/app-icon';
import { Steps } from '@/components/sections/steps';
import { Contact } from '@/components/sections/contact';
import { JsonLd } from '@/components/json-ld';
import { Reveal } from '@/components/Reveal';
import { APPS } from '@/lib/apps';
import { EXAMPLE_SITES, PERSONAL_PROJECTS } from '@/lib/projects';
import { SITE } from '@/lib/site';
import { localServiceJsonLd } from '@/lib/structured-data';
import type { LocalService } from '@/lib/local-services';

export function localServiceMetadata(service: LocalService): Metadata {
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: `/${service.slug}` },
    keywords: service.kind === 'apps'
      ? ['app developer Sarasota', 'app development Sarasota FL', 'iPhone app developer Sarasota', 'Android app developer Sarasota', 'mobile app developer Bradenton', 'CodeMack']
      : ['web design Sarasota', 'website design Sarasota FL', 'web developer Sarasota', 'Sarasota website designer', 'Squarespace alternative Sarasota', 'CodeMack'],
    openGraph: { title: service.metaTitle, description: service.metaDescription, url: `/${service.slug}`, type: 'website', images: ['/opengraph-image'] },
    twitter: { card: 'summary_large_image', title: service.metaTitle, description: service.metaDescription },
  };
}

const cardShadow = 'shadow-[0_6px_0_rgba(11,46,107,.07),0_24px_50px_-28px_rgba(11,46,107,.4)]';

export function LocalServicePage({ service }: { service: LocalService }) {
  const apps = APPS.filter((a) => a.status !== 'coming-soon');
  const sites = [...PERSONAL_PROJECTS, ...EXAMPLE_SITES];

  return (
    <>
      <JsonLd data={localServiceJsonLd(service)} />
      <Navbar />
      <main>
        <PageHero>
          <div>
            <Link href="/" className="inline-flex items-center gap-2 font-bold text-white/90 hover:text-white">
              <ArrowLeft className="w-4 h-4" /> Back to home
            </Link>
          </div>
          <p className="flex items-center gap-1.5 font-bold text-[color:var(--sun)] mt-6">
            <MapPin className="w-4 h-4" /> {SITE.city}, Florida
          </p>
          <h1
            className="font-display font-extrabold h1-shadow mt-2"
            style={{ fontSize: 'clamp(40px, 5.5vw, 68px)', lineHeight: 1.02, letterSpacing: '-0.03em' }}
          >
            {service.title}
          </h1>
          <p className="text-[18px] font-semibold text-white/95 max-w-[640px] mt-4 leading-relaxed">{service.intro}</p>
          <div className="flex flex-wrap gap-3 mt-7">
            <a href="#contact" className="btn btn-coral">Get a free quote</a>
            <Link href="/projects" className="btn btn-white">See our work</Link>
          </div>
        </PageHero>

        <div className="max-w-[1000px] mx-auto px-5 sm:px-7 -mt-6 relative z-[3]">
          {/* Overview + what we offer */}
          <div className={`bg-white rounded-[32px] p-8 sm:p-10 ${cardShadow}`}>
            {service.overview.map((p) => (
              <p key={p} className="text-[17px] leading-relaxed font-semibold text-[color:var(--ink-2)] mb-4">{p}</p>
            ))}
            <h2 className="font-display font-extrabold text-[26px] mt-6 mb-4">What we build</h2>
            <ul className="grid sm:grid-cols-2 gap-3">
              {service.offers.map((o) => (
                <li key={o} className="flex items-start gap-2.5 font-bold text-[15px]">
                  <span
                    className="flex-none mt-0.5 w-[22px] h-[22px] rounded-full grid place-items-center text-white"
                    style={{ background: service.kind === 'apps' ? 'var(--coral)' : 'var(--ocean)' }}
                  >
                    <Check className="w-3.5 h-3.5" strokeWidth={3.5} />
                  </span>
                  {o}
                </li>
              ))}
            </ul>
          </div>

          {/* Good fits */}
          <section className="mt-16">
            <h2 className="font-display font-extrabold text-center" style={{ fontSize: 'clamp(30px, 3.6vw, 42px)', letterSpacing: '-0.02em' }}>
              {service.fitsTitle}
            </h2>
            <div className="grid md:grid-cols-3 gap-5 mt-8">
              {service.fits.map((f, i) => (
                <Reveal key={f.title} delay={i * 100}>
                  <div className={`bg-white rounded-[28px] p-7 h-full ${cardShadow}`}>
                    <h3 className="font-display font-extrabold text-[21px] mb-2">{f.title}</h3>
                    <p className="font-semibold text-[15px] leading-relaxed text-[color:var(--ink-2)]">{f.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          {/* Proof: our own work */}
          <section className="mt-16">
            <h2 className="font-display font-extrabold text-center" style={{ fontSize: 'clamp(30px, 3.6vw, 42px)', letterSpacing: '-0.02em' }}>
              {service.kind === 'apps' ? 'Apps we’ve built' : 'Sites we’ve built'}
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
              {service.kind === 'apps'
                ? apps.map((a) => (
                    <Link
                      key={a.slug}
                      href={`/apps/${a.slug}`}
                      className="card-pop items-center gap-4 p-5"
                      style={{ flexDirection: 'row', background: `linear-gradient(150deg, ${a.tint[0]}, ${a.tint[1]})` }}
                    >
                      <AppIcon app={a} size={56} />
                      <div>
                        <p className="font-display font-extrabold text-lg">{a.name}</p>
                        <p className="text-sm font-semibold opacity-80">{a.short}</p>
                      </div>
                    </Link>
                  ))
                : sites.map((p) => (
                    <a
                      key={p.title}
                      href={p.liveUrl}
                      target="_blank"
                      rel="noopener"
                      className={`bg-white rounded-[24px] overflow-hidden ${cardShadow} hover:-translate-y-1 transition-transform`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.imagePath} alt={`${p.title} website built by CodeMack`} className="w-full aspect-[16/10] object-cover object-top" loading="lazy" />
                      <div className="p-5">
                        <p className="text-xs font-extrabold uppercase tracking-wider text-[color:var(--ink-2)]">{p.type}</p>
                        <p className="font-display font-extrabold text-lg">{p.title}</p>
                        <p className="text-sm font-semibold text-[color:var(--ink-2)] mt-1">{p.short}</p>
                      </div>
                    </a>
                  ))}
            </div>
          </section>
        </div>

        <Steps />

        <div className="max-w-[1000px] mx-auto px-5 sm:px-7">
          {/* Areas served */}
          <section className={`bg-white rounded-[32px] p-8 sm:p-10 mt-6 ${cardShadow}`}>
            <h2 className="font-display font-extrabold text-[26px] mb-2">Areas we serve</h2>
            <p className="font-semibold text-[color:var(--ink-2)] mb-5">
              We&apos;re based in {SITE.city} and meet clients across the Suncoast. We also work with businesses anywhere in the US over video.
            </p>
            <ul className="flex flex-wrap gap-2.5">
              {SITE.serviceAreas.map((town) => (
                <li key={town} className="inline-flex items-center gap-1.5 rounded-full bg-[color:var(--sky,#e8f4ff)] px-4 py-2 font-bold text-[14.5px]">
                  <MapPin className="w-3.5 h-3.5" /> {town}
                </li>
              ))}
            </ul>
          </section>

          {/* FAQ */}
          <section className="mt-16">
            <h2 className="font-display font-extrabold text-center mb-8" style={{ fontSize: 'clamp(30px, 3.6vw, 42px)', letterSpacing: '-0.02em' }}>
              Questions we hear a lot
            </h2>
            <div className="grid gap-3">
              {service.faqs.map((f) => (
                <details key={f.q} className={`group bg-white rounded-[22px] px-6 py-5 ${cardShadow}`}>
                  <summary className="cursor-pointer list-none flex justify-between items-center gap-4 font-display font-extrabold text-[18px]">
                    {f.q}
                    <span className="text-[color:var(--coral)] text-2xl leading-none transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="font-semibold text-[15.5px] leading-relaxed text-[color:var(--ink-2)] mt-3">{f.a}</p>
                </details>
              ))}
            </div>
            <p className="text-center mt-8">
              <Link href={service.related.href} className="inline-flex items-center gap-2 font-extrabold text-[color:var(--ocean)] hover:underline">
                {service.related.label} <ArrowRight className="w-4 h-4" />
              </Link>
            </p>
          </section>
        </div>

        <Contact />
      </main>
      <Footer />
    </>
  );
}
