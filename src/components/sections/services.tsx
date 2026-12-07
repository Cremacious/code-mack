import Link from 'next/link';
import { Smartphone, Globe, Cloud, Check, ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/section-heading';
import { Bubble, Wave } from '@/components/decor';

const SERVICES = [
  {
    icon: Smartphone,
    title: 'Mobile apps',
    tint: '#ffe2d2',
    iconColor: '#e2552f',
    tick: 'var(--coral)',
    description:
      'From idea to the App Store and Google Play. Design, development, testing and publishing, the same way we publish our own apps.',
    features: ['App design and development', 'App Store and Google Play publishing', 'Updates and support after launch'],
    more: { href: '/app-development-sarasota', label: 'App development in Sarasota' },
  },
  {
    icon: Globe,
    title: 'Websites & web apps',
    tint: '#dff3ff',
    iconColor: 'var(--ocean)',
    tick: 'var(--ocean)',
    description:
      'Custom, mobile-first websites for local businesses, plus full web apps with accounts, dashboards and databases.',
    features: ['Custom design, no templates', 'Built-in SEO and fast load times', 'Booking, forms, logins and more'],
    more: { href: '/web-design-sarasota', label: 'Website design in Sarasota' },
  },
  {
    icon: Cloud,
    title: 'Low-cost hosting',
    tint: '#e6f9d8',
    iconColor: '#3f9a1f',
    tick: '#4caf50',
    description:
      'Tired of paying Squarespace or Wix every month? We host your site for a low monthly fee and keep it fast and secure.',
    features: ['Simple, low monthly fee', 'Domain, SSL and uptime handled', 'Help with changes when you need it'],
    more: { href: '/web-design-sarasota', label: 'Moving off Squarespace or Wix' },
  },
];

export function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden text-white pt-36 pb-40"
      style={{ background: 'linear-gradient(180deg, #1a78d8, #0f5cb8 60%, #0b4a9c)' }}
    >
      <Wave position="top" shape="b" />
      <Bubble size={60} style={{ left: '5%', top: '30%' }} />
      <Bubble size={26} motion="bob2" style={{ left: '20%', top: '16%' }} />
      <Bubble size={100} motion="bob3" style={{ right: '4%', top: '22%' }} />

      <div className="relative max-w-[1180px] mx-auto px-5 sm:px-7">
        <SectionHeading
          light
          title="Apps, websites, and a home for them."
          intro="Every project is quoted on its own. Tell us what you need and we'll send a clear price, with no packages to squeeze into."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-14">
          {SERVICES.map(({ icon: Icon, title, tint, iconColor, tick, description, features, more }, i) => (
            <Reveal key={title} delay={i * 120}>
              <div
                className={`bg-white text-[color:var(--ink)] rounded-[32px] p-8 h-full shadow-[0_8px_0_rgba(3,20,60,.25)] ${i === 1 ? 'md:translate-y-6' : ''}`}
              >
                <div className="blob mb-5" style={{ background: tint, color: iconColor }}>
                  <Icon className="w-8 h-8" strokeWidth={2.2} />
                </div>
                <h3 className="font-display font-extrabold text-[25px] mb-2.5">{title}</h3>
                <p className="text-[15px] leading-relaxed font-semibold text-[color:var(--ink-2)]">{description}</p>
                <ul className="mt-5 grid gap-2.5">
                  {features.map((f) => (
                    <li key={f} className="flex gap-2.5 font-bold text-[14.5px]">
                      <span className="flex-none w-[22px] h-[22px] rounded-full grid place-items-center text-white" style={{ background: tick }}>
                        <Check className="w-3.5 h-3.5" strokeWidth={3.5} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href={more.href} className="inline-flex items-center gap-1.5 mt-6 font-extrabold text-[14.5px] hover:underline" style={{ color: iconColor }}>
                  {more.label} <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="text-center mt-16">
            <a href="#contact" className="btn btn-white">Ask for a quote</a>
          </div>
        </Reveal>
      </div>

      <Wave shape="c" />
    </section>
  );
}
