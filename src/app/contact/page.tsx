import type { Metadata } from 'next';
import InformationPageView from '@/components/site/informationPages';
import { fetchSiteContent } from '@/utils/websiteApi';

export const metadata: Metadata = { title: 'Contact', alternates: { canonical: '/contact' } };

export default async function Page() {
	return <InformationPageView page="contact" content={await fetchSiteContent()} />;
}
