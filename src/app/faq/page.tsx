import type { Metadata } from 'next';
import InformationPageView from '@/components/site/informationPages';
import { fetchSiteContent } from '@/utils/websiteApi';

export const metadata: Metadata = { title: 'Questions fréquentes', alternates: { canonical: '/faq' } };

export default async function Page() {
	return <InformationPageView page="faq" content={await fetchSiteContent()} />;
}
