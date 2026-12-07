import type { Metadata } from 'next';
import { LegalPage, legalMetadata, legalStaticParams, type LegalPageProps } from '@/components/apps/legal-page';

export const dynamicParams = false;

export function generateStaticParams() {
  return legalStaticParams();
}

export function generateMetadata(props: LegalPageProps): Promise<Metadata> {
  return legalMetadata('support', props);
}

export default function Page(props: LegalPageProps) {
  return <LegalPage kind="support" {...props} />;
}
