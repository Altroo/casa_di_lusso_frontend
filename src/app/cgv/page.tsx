import type { Metadata } from 'next';
import InformationPageView from '@/components/site/informationPages';
import { fetchSiteContent } from '@/utils/websiteApi';

export const metadata: Metadata = { title: 'Conditions générales de vente', alternates: { canonical: '/cgv' } };

export default async function Page() {
	return <InformationPageView page="cgv" content={await fetchSiteContent()} />;
}
