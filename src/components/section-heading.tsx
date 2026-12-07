import { Reveal } from '@/components/Reveal';

export function SectionHeading({
  title,
  intro,
  light = false,
}: {
  title: React.ReactNode;
  intro?: React.ReactNode;
  light?: boolean; // white text, for blue sections
}) {
  return (
    <Reveal>
      <div className="text-center mb-10">
        <h2
          className={`font-display font-extrabold ${light ? 'text-white' : 'text-[color:var(--ink)]'}`}
          style={{ fontSize: 'clamp(36px, 4.6vw, 58px)', lineHeight: 1.04, letterSpacing: '-0.03em' }}
        >
          {title}
        </h2>
        {intro && (
          <p
            className={`text-[17px] sm:text-[18.5px] leading-relaxed font-semibold max-w-[640px] mx-auto mt-4 ${
              light ? 'text-white/90' : 'text-[color:var(--ink-2)]'
            }`}
          >
            {intro}
          </p>
        )}
      </div>
    </Reveal>
  );
}
