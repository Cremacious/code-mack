import { Bubble, Wave } from '@/components/decor';

// Blue header band for inner pages (projects, app pages).
export function PageHero({ children }: { children: React.ReactNode }) {
  return (
    <section className="hero-bg relative overflow-hidden text-white pt-36 pb-32">
      <Bubble size={70} style={{ left: '5%', top: '55%' }} />
      <Bubble size={28} motion="bob2" style={{ left: '40%', top: '28%' }} />
      <Bubble size={110} motion="bob3" style={{ right: -30, top: '45%' }} />
      <div className="relative z-[2] max-w-[1180px] mx-auto px-5 sm:px-7">{children}</div>
      <Wave shape="a" />
    </section>
  );
}
