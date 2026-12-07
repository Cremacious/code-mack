import Image from 'next/image';
import { Reveal } from '@/components/Reveal';
import { Bubble, Wave } from '@/components/decor';
import { APPS } from '@/lib/apps';

const CHIPS = [
  { label: 'iPhone apps', color: 'var(--coral)' },
  { label: 'Android apps', color: 'var(--lime)' },
  { label: 'Custom websites', color: 'var(--aqua)' },
  { label: 'Web apps', color: 'var(--sun)' },
  { label: 'Low-cost hosting', color: 'var(--pink)' },
  { label: 'SEO built in', color: '#9fd0ff' },
];

function Squiggle() {
  return (
    <svg aria-hidden="true" viewBox="0 0 300 20" preserveAspectRatio="none" className="absolute left-0 -bottom-3.5 w-full h-5">
      <path d="M4 14 Q 40 2 75 12 T 150 11 T 225 10 T 296 8" fill="none" stroke="var(--sun)" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

export function Hero() {
  return (
    <section id="top" className="hero-bg relative overflow-hidden text-white pt-36 sm:pt-[150px] pb-36">
      <Bubble size={90} style={{ left: '6%', top: '62%' }} />
      <Bubble size={34} motion="bob2" style={{ left: '44%', top: '18%' }} />
      <Bubble size={56} motion="bob3" style={{ left: '48%', top: '56%' }} />
      <Bubble size={20} style={{ left: '12%', top: '24%' }} />
      <Bubble size={140} motion="bob2" style={{ right: -40, top: '70%' }} />

      <div className="relative z-[2] max-w-[1180px] mx-auto px-5 sm:px-7">
        <div className="grid lg:grid-cols-[1.05fr_.95fr] gap-8 items-center">
          <div>
            <Reveal>
              <h1
                className="font-display font-extrabold h1-shadow mb-6"
                style={{ fontSize: 'clamp(46px, 6.4vw, 84px)', lineHeight: 0.98, letterSpacing: '-0.035em' }}
              >
                Apps and websites,
                <br />
                <span className="relative inline-block text-[color:var(--sun)]">
                  built to ship.
                  <Squiggle />
                </span>
              </h1>
            </Reveal>

            <Reveal delay={100}>
              <p className="text-[17px] sm:text-[19.5px] leading-relaxed font-semibold text-white/95 max-w-[540px] mt-8">
                CodeMack builds mobile apps, custom websites and web apps, and hosts them for less than the big site
                builders. Our own apps are live in the App Store, so yours is in good hands.
              </p>
            </Reveal>

            <Reveal delay={200}>
              <div className="flex flex-wrap gap-4 mt-9">
                <a href="#contact" className="btn btn-coral flex-1 sm:flex-none">Start a project →</a>
                <a href="#work" className="btn btn-white flex-1 sm:flex-none">See our work</a>
              </div>
            </Reveal>

            <Reveal delay={300}>
              <div className="flex items-center gap-3.5 mt-10 font-bold text-[14.5px]">
                <div className="flex">
                  {APPS.map((a, i) => (
                    <Image
                      key={a.slug}
                      src={a.icon}
                      alt=""
                      width={42}
                      height={42}
                      className="rounded-xl border-[3px] border-white shadow-md"
                      style={{ marginLeft: i === 0 ? 0 : -12 }}
                    />
                  ))}
                </div>
                <span>
                  {APPS.length} apps built and counting
                  <br />
                  <span className="opacity-80 font-semibold">Made in Sarasota, FL</span>
                </span>
              </div>
            </Reveal>
          </div>

          {/* Phone in front of a live website */}
          <Reveal delay={150} variant="right">
            <div className="relative h-[420px] sm:h-[560px] max-w-[560px] mx-auto lg:mx-0 mt-6 lg:mt-0">
              <div className="browser-frame absolute right-[-10px] sm:right-[-70px] top-5 w-[86%] sm:w-[500px] rotate-[4deg] z-[1]">
                <div className="browser-dots"><i /><i /><i /></div>
                <div className="relative aspect-[16/10] rounded-xl overflow-hidden">
                  <Image
                    src="/images/portfolio/honeythorn.png"
                    alt="Honeythorn Press website, built by CodeMack"
                    fill
                    sizes="(min-width: 640px) 500px, 86vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
              <div className="phone-frame absolute left-0 sm:left-2.5 top-16 w-[200px] h-[410px] sm:w-[250px] sm:h-[510px] -rotate-6 z-[2]">
                <div className="screen">
                  <span className="notch" />
                  <Image
                    src="/images/showcase/doughmate-screen.jpg"
                    alt="DoughMate app on iPhone"
                    fill
                    sizes="250px"
                    preload
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={250}>
          <ul className="flex flex-wrap gap-3 mt-12 lg:mt-14" aria-label="What we do">
            {CHIPS.map((c) => (
              <li key={c.label} className="chip-glass">
                <i style={{ background: c.color }} />
                {c.label}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <Wave shape="a" />
    </section>
  );
}
