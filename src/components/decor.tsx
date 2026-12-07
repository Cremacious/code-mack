// Decorative pieces shared across sections: wave edges and floating bubbles.

const WAVES = {
  a: 'M0 60 C 180 110 360 10 540 50 S 900 110 1080 55 S 1340 20 1440 50 V110 H0Z',
  b: 'M0 60 C 200 10 380 100 600 55 S 980 0 1180 50 S 1380 90 1440 60 V110 H0Z',
  c: 'M0 50 C 220 100 420 10 660 50 S 1060 100 1260 45 S 1400 30 1440 40 V110 H0Z',
  d: 'M0 40 C 240 90 480 0 720 40 S 1200 90 1440 30 V110 H0Z',
} as const;

export function Wave({
  position = 'bottom',
  shape = 'a',
  fill = 'var(--cream)',
}: {
  position?: 'top' | 'bottom';
  shape?: keyof typeof WAVES;
  fill?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className={`wave ${position === 'top' ? 'wave-top' : 'wave-bottom'}`}
      viewBox="0 0 1440 110"
      preserveAspectRatio="none"
    >
      <path d={WAVES[shape]} fill={fill} />
    </svg>
  );
}

export function Bubble({
  size,
  className = '',
  style,
  light = false,
  motion = 'bob',
}: {
  size: number;
  className?: string;
  style?: React.CSSProperties;
  light?: boolean;
  motion?: 'bob' | 'bob2' | 'bob3' | 'none';
}) {
  return (
    <span
      aria-hidden="true"
      className={`bub ${light ? 'bub-light' : ''} ${motion === 'none' ? '' : motion} ${className}`}
      style={{ width: size, height: size, ...style }}
    />
  );
}
