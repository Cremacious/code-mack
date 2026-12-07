import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/section-heading';

const STEPS = [
  { title: 'Tell us your idea', color: 'var(--coral)', text: 'Send a message about your app or site. We reply within 24 hours with a free, clear quote.' },
  { title: 'We design and build', color: 'var(--ocean)', text: 'You see progress as we go, with real previews you can tap through on your phone.' },
  { title: 'Launch and host', color: '#4caf50', text: 'We publish to the stores or the web, then keep it online and up to date for a low monthly fee.' },
];

export function Steps() {
  return (
    <section id="how" className="relative pt-24 pb-14">
      <div className="max-w-[1180px] mx-auto px-5 sm:px-7">
        <SectionHeading title={<>From idea to <span className="highlight">launch day</span>, in three steps.</>} />
        <div className="relative grid md:grid-cols-3 gap-10 md:gap-8 mt-14">
          <span aria-hidden="true" className="hidden md:block absolute top-11 left-[16%] right-[16%] border-t-4 border-dashed border-[#c9def3]" />
          {STEPS.map((s, i) => (
            <Reveal key={s.title} delay={i * 120}>
              <div className="relative text-center">
                <div className="step-num font-display font-extrabold text-[34px] mx-auto mb-5" style={{ background: s.color }}>
                  {i + 1}
                </div>
                <h3 className="font-display font-extrabold text-[23px]">{s.title}</h3>
                <p className="text-[color:var(--ink-2)] font-semibold text-[15.5px] leading-relaxed max-w-[300px] mx-auto mt-2">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
