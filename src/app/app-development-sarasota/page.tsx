import type { Metadata } from 'next';
import { LocalServicePage, localServiceMetadata } from '@/components/local-service-page';
import { getLocalService } from '@/lib/local-services';

const service = getLocalService('app-development-sarasota');

export const metadata: Metadata = localServiceMetadata(service);

export default function Page() {
  return <LocalServicePage service={service} />;
}
