import type { Metadata } from 'next';
import { Nunito, Outfit } from 'next/font/google';
import './globals.css';
import { ScrollToTop } from '@/components/ScrollToTop';
import { SITE } from '@/lib/site';

const nunito = Nunito({
  variable: '--font-sans',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
});

const outfit = Outfit({
  variable: '--font-outfit',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
});

const TITLE = 'CodeMack | App & Web Development Studio in Sarasota, FL';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: TITLE, template: '%s' },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: [
    'CodeMack', 'Code Mack', 'code-mack', 'app developer', 'mobile app development', 'iOS app development', 'Android app development',
    'web developer Sarasota', 'website design Sarasota FL', 'Squarespace alternative',
    'cheap website hosting', 'DoughMate', 'Puzzle Ops', 'Dragonwilds Tracker', 'Honeythorn Press website',
  ],
  alternates: { canonical: '/' },
  verification: {
    google: 'f5fy0Q1G2Zj71ada6JQGk2RodnjI3cWbNZNyEVdgcKY',
  },
  openGraph: {
    title: TITLE,
    description: SITE.description,
    url: SITE.url,
    siteName: SITE.name,
    locale: 'en_US',
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: SITE.description },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${nunito.variable} ${outfit.variable} antialiased`}>
        <ScrollToTop />
        {children}
      </body>
    </html>
  );
}
