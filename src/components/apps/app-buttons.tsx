import type { App } from '@/lib/apps';

function AppleIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16.37 12.62c-.02-2.3 1.88-3.4 1.96-3.46-1.07-1.56-2.73-1.78-3.32-1.8-1.41-.14-2.76.83-3.47.83-.72 0-1.82-.81-3-.79-1.54.02-2.96.9-3.75 2.28-1.6 2.78-.41 6.89 1.15 9.14.76 1.1 1.67 2.34 2.86 2.3 1.15-.05 1.58-.74 2.97-.74 1.38 0 1.77.74 2.98.72 1.23-.02 2.01-1.12 2.77-2.23.87-1.28 1.23-2.52 1.25-2.58-.03-.01-2.39-.92-2.4-3.67zM14.1 5.86c.63-.77 1.06-1.83.94-2.89-.91.04-2.01.61-2.66 1.37-.58.68-1.1 1.77-.96 2.81 1.02.08 2.05-.52 2.68-1.29z" />
    </svg>
  );
}

function PlayIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#00d7fe" d="M3.6 2.3 13.4 12l-9.8 9.7c-.4-.2-.6-.6-.6-1.1V3.4c0-.5.2-.9.6-1.1z" />
      <path fill="#ffce00" d="m16.8 15.4-3.4-3.4 3.4-3.4 3.9 2.2c1.1.6 1.1 1.7 0 2.4z" />
      <path fill="#ff3a44" d="M16.8 15.4 13.4 12l-9.8 9.7c.4.2.9.1 1.4-.2z" />
      <path fill="#00f076" d="M16.8 8.6 5 2.5c-.5-.3-1-.4-1.4-.2l9.8 9.7z" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20" />
    </svg>
  );
}

function Badge({
  href,
  icon,
  small,
  label,
  variant = 'store',
  ariaLabel,
}: {
  href: string | null;
  icon: React.ReactNode;
  small: string;
  label: string;
  variant?: 'store' | 'web';
  ariaLabel: string;
}) {
  const content = (
    <>
      {icon}
      <span>
        <small>{small}</small>
        <strong>{label}</strong>
      </span>
    </>
  );
  if (!href) {
    return (
      <span className="badge badge-soon" aria-label={ariaLabel}>
        {content}
      </span>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      className={`badge ${variant === 'web' ? 'badge-web' : ''}`}
      aria-label={ariaLabel}
    >
      {content}
    </a>
  );
}

// Store badges for an app. Every app shows iOS and Android: a store that isn't
// out yet shows a dashed "Coming soon" badge instead of a link.
export function AppButtons({ app }: { app: App }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {app.websiteUrl && (
        <Badge
          href={app.websiteUrl}
          variant="web"
          icon={<GlobeIcon />}
          small="Use it now"
          label="On the web"
          ariaLabel={`Open ${app.name} on the web`}
        />
      )}
      {app.appStoreUrl ? (
        <Badge
          href={app.appStoreUrl}
          icon={<AppleIcon />}
          small="Download on the"
          label="App Store"
          ariaLabel={`Download ${app.name} on the App Store`}
        />
      ) : (
        <Badge href={null} icon={<AppleIcon />} small="iPhone" label="Coming soon" ariaLabel={`${app.name} for iPhone is coming soon`} />
      )}
      {app.playStoreUrl ? (
        <Badge
          href={app.playStoreUrl}
          icon={<PlayIcon />}
          small="GET IT ON"
          label="Google Play"
          ariaLabel={`Get ${app.name} on Google Play`}
        />
      ) : (
        <Badge href={null} icon={<PlayIcon />} small="Android" label="Coming soon" ariaLabel={`${app.name} for Android is coming soon`} />
      )}
    </div>
  );
}
