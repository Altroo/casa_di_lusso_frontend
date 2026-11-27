import type { Metadata } from 'next';
import InformationPageView from '@/components/site/informationPages';
import { fetchSiteContent } from '@/utils/websiteApi';

export const metadata: Metadata = { title: 'Catalogues', alternates: { canonical: '/catalogues' } };

export default async function Page() {
	return <InformationPageView page="catalogues" content={await fetchSiteContent()} />;
}
