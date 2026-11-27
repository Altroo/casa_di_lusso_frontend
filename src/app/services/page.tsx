import type { Metadata } from 'next';
import InformationPageView from '@/components/site/informationPages';
import { fetchSiteContent } from '@/utils/websiteApi';

export const metadata: Metadata = { title: 'Nos services', alternates: { canonical: '/services' } };

export default async function Page() {
	return <InformationPageView page="services" content={await fetchSiteContent()} />;
}
