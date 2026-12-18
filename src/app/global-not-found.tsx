import type { Metadata } from 'next';
import { StudioSite } from '@/studio/site';
import '@/styles/studio.scss';

export const metadata: Metadata = {
	title: 'Page introuvable | Casa Di Lusso',
	robots: { index: false },
};

export default function GlobalNotFound() {
	return <html lang="fr" dir="ltr" data-scroll-behavior="smooth">
		<body><StudioSite path="/404" language="fr" /></body>
	</html>;
}
