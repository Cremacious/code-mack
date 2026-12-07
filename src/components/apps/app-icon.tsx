import Image from 'next/image';
import type { App } from '@/lib/apps';

export function AppIcon({ app, size = 72, preload = false }: { app: App; size?: number; preload?: boolean }) {
  return (
    <Image
      src={app.icon}
      alt={`${app.name} app icon`}
      width={size}
      height={size}
      preload={preload}
      className="icon-pop shrink-0"
      style={{ width: size, height: size }}
    />
  );
}
