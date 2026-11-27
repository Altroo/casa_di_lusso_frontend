import type { Metadata } from 'next';
import InformationPageView from '@/components/site/informationPages';
import { fetchSiteContent } from '@/utils/websiteApi';

export const metadata: Metadata = { title: 'Mentions légales', alternates: { canonical: '/mentions-legales' } };

export default async function Page() {
	return <InformationPageView page="mentions-legales" content={await fetchSiteContent()} />;
}
