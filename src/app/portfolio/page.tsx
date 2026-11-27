import type { Metadata } from 'next';
import InformationPageView from '@/components/site/informationPages';
import { fetchSiteContent } from '@/utils/websiteApi';

export const metadata: Metadata = { title: 'Nos projets', alternates: { canonical: '/portfolio' } };

export default async function Page() {
	return <InformationPageView page="portfolio" content={await fetchSiteContent()} />;
}
