import type { Metadata } from 'next';
import InformationPageView from '@/components/site/informationPages';
import { fetchSiteContent } from '@/utils/websiteApi';

export const metadata: Metadata = { title: 'Cookies & préférences', alternates: { canonical: '/cookies' } };
export default async function Page() {
	return <InformationPageView page="cookies" content={await fetchSiteContent()} />;
}
