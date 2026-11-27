import type { Metadata } from 'next';
import InformationPageView from '@/components/site/informationPages';
import { fetchSiteContent } from '@/utils/websiteApi';

export const metadata: Metadata = {
	title: 'Politique de confidentialité',
	alternates: { canonical: '/confidentialite' },
};
export default async function Page() {
	return <InformationPageView page="confidentialite" content={await fetchSiteContent()} />;
}
