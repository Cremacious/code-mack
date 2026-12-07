'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { SectionHeading } from '@/components/section-heading';
import { AppButtons } from '@/components/apps/app-buttons';
import { Bubble } from '@/components/decor';
import { SHOWCASE, SHOWCASE_INITIAL, showcaseKinds, type ShowcaseItem } from '@/lib/showcase';
import type { App } from '@/lib/apps';
import type { Project } from '@/lib/projects';

type Filter = 'all' | 'app' | 'web';

function AppCard({ app, featured }: { app: App; featured: boolean }) {
  const comingSoon = app.status === 'coming-soon';
  const pill = comingSoon ? 'In development' : app.websiteUrl ? 'App + web' : 'Mobile app';
  const shots = featured ? app.screenshots ?? [] : [];

  return (
    <article
      className={`card-pop p-7 sm:p-[30px] ${featured ? 'md:col-span-4' : 'md:col-span-2'}`}
      style={{ background: `linear-gradient(150deg, ${app.tint[0]}, ${app.tint[1]})` }}
    >
      <span className="card-deco" style={featured ? { width: 300, height: 300, right: -80, bottom: -120 } : { width: 180, height: 180, right: -50, top: -50 }} />

      {shots.length > 0 && (
        <div className="hidden md:block" aria-hidden="true">
          {shots.slice(0, 2).map((src, i) => (
            <div
              key={src}
              className="absolute w-[178px] aspect-[600/1230] rounded-[30px] overflow-hidden border-[7px] border-[color:var(--ink)] shadow-2xl z-[1]"
              style={i === 0 ? { right: 175, top: 40, transform: 'rotate(-6deg)' } : { right: 28, top: 76, transform: 'rotate(7deg)' }}
            >
              <Image src={src} alt="" fill sizes="178px" className="object-cover object-top" />
            </div>
          ))}
          {app.slug === 'puzzle-ops' && (
            <Image
              src="/images/showcase/sarge.webp"
              alt=""
              width={150}
              height={225}
              className="absolute -right-3.5 -bottom-8 z-[2] drop-shadow-xl"
            />
          )}
        </div>
      )}

      <div className={`relative z-[2] flex flex-col h-full ${featured ? 'md:max-w-[47%]' : ''}`}>
        <div className="flex items-center gap-[18px]">
          <Image
            src={app.icon}
            alt={`${app.name} app icon`}
            width={featured ? 110 : 86}
            height={featured ? 110 : 86}
            className="icon-pop shrink-0"
          />
          <div>
            <span className="tag-pill bg-white/75 text-[color:var(--ink)]">{pill}</span>
            <h3 className={`font-display font-extrabold mt-1.5 ${featured ? 'text-4xl' : 'text-[28px]'}`}>{app.name}</h3>
            <p className="font-bold text-sm opacity-75">{comingSoon ? 'Coming soon' : app.categoryLabel}</p>
          </div>
        </div>

        <p className="mt-[18px] text-[15.5px] leading-relaxed font-semibold flex-1">{app.short}</p>

        <div className={`mt-6 flex gap-3 flex-wrap ${featured ? 'flex-col items-start' : 'items-center justify-between'}`}>
          <AppButtons app={app} />
          {!comingSoon && featured && (
            <Link href={`/apps/${app.slug}`} className="font-extrabold text-sm bg-white/70 px-3.5 py-2 rounded-full hover:bg-white transition-colors">
              About {app.name} →
            </Link>
          )}
        </div>
        {!comingSoon && !featured && (
          <Link href={`/apps/${app.slug}`} className="mt-4 self-start font-extrabold text-sm underline-offset-4 hover:underline">
            About {app.name} →
          </Link>
        )}
      </div>
    </article>
  );
}

const SITE_PILL: Record<string, string> = {
  'Live website': 'bg-[#e6f9d8] text-[#2f7a12]',
};

function SiteCard({ site }: { site: Project }) {
  const label = site.type ?? 'Website';
  return (
    <article className="card-pop bg-white md:col-span-2">
      <div className="relative m-3.5 mb-0 rounded-[20px] overflow-hidden aspect-[16/10] bg-[color:var(--sky)] group">
        <Image
          src={site.imagePath}
          alt={`${site.title} screenshot`}
          fill
          sizes="(min-width: 768px) 380px, 100vw"
          className="object-cover object-top transition-transform duration-1000 group-hover:scale-105"
        />
      </div>
      <div className="px-[26px] pt-5 pb-[26px] flex flex-col flex-1">
        <span className={`tag-pill self-start ${SITE_PILL[label] ?? 'bg-[#f1ecff] text-[#5b3fc4]'}`}>
          {label === 'Live website' && '● '}
          {label}
        </span>
        <h3 className="font-display font-extrabold text-[23px] mt-2">{site.title}</h3>
        <p className="text-[14.5px] leading-relaxed font-semibold text-[color:var(--ink-2)] mt-1.5 flex-1">{site.short}</p>
        <a href={site.liveUrl} target="_blank" rel="noopener" className="btn btn-soft mt-4 self-start">
          Visit site ↗
        </a>
      </div>
    </article>
  );
}

function Card({ item }: { item: ShowcaseItem }) {
  return item.kind === 'app' ? <AppCard app={item.app} featured={item.featured} /> : <SiteCard site={item.site} />;
}

export function Showcase({ showAll = false, heading = true }: { showAll?: boolean; heading?: boolean }) {
  const [filter, setFilter] = useState<Filter>('all');
  const [open, setOpen] = useState(showAll);

  const counts = {
    all: SHOWCASE.length,
    app: SHOWCASE.filter((i) => showcaseKinds(i).includes('app')).length,
    web: SHOWCASE.filter((i) => showcaseKinds(i).includes('web')).length,
  };
  const matching = filter === 'all' ? SHOWCASE : SHOWCASE.filter((i) => showcaseKinds(i).includes(filter));
  const visible = filter === 'all' && !open ? matching.slice(0, SHOWCASE_INITIAL) : matching;
  const hiddenCount = SHOWCASE.length - SHOWCASE_INITIAL;

  const tabs: Array<{ id: Filter; label: string }> = [
    { id: 'all', label: 'All' },
    { id: 'app', label: 'Mobile apps' },
    { id: 'web', label: 'Websites' },
  ];

  return (
    <section id="work" className="relative overflow-hidden pt-24 pb-28">
      <Bubble size={70} light motion="none" style={{ left: '3%', top: 120 }} />
      <Bubble size={36} light motion="none" style={{ right: '7%', top: 200 }} />

      <div className="relative max-w-[1180px] mx-auto px-5 sm:px-7">
        {heading && (
          <SectionHeading
            title={<>Apps and sites <span className="highlight">we&rsquo;ve built.</span></>}
            intro="Our own apps on the App Store and Google Play, plus websites built for real businesses. Tap anything to try it."
          />
        )}

        <div className="flex flex-wrap justify-center gap-2.5 mb-10" role="tablist" aria-label="Filter work">
          {tabs.map((t) => {
            const on = filter === t.id;
            return (
              <button
                key={t.id}
                role="tab"
                aria-selected={on}
                onClick={() => setFilter(t.id)}
                className={`font-extrabold text-[15px] px-5 py-[11px] rounded-full transition-colors ${
                  on ? 'bg-[color:var(--ink)] text-white shadow-[0_4px_0_#061a40]' : 'bg-white text-[color:var(--ink-2)] shadow-[0_4px_0_rgba(11,46,107,.08)] hover:text-[color:var(--ink)]'
                }`}
              >
                {t.label} <span className="opacity-55 ml-0.5">{counts[t.id]}</span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
          {visible.map((item) => (
            <Card key={item.kind === 'app' ? item.app.slug : item.site.title} item={item} />
          ))}
        </div>

        {filter === 'all' && !showAll && hiddenCount > 0 && (
          <div className="flex justify-center mt-12">
            <button onClick={() => setOpen((v) => !v)} className="btn btn-ink" aria-expanded={open}>
              {open ? 'Show less' : (
                <>
                  See more work <span className="bg-white/25 rounded-full px-2.5 py-0.5 text-[13px]">+{hiddenCount}</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
