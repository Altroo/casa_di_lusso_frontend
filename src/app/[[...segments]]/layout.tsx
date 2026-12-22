import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { decodeRoute, studioPaths } from '@/studio/localization';
import { Opening } from '@/studio/opening';
import { StudioSite } from '@/studio/site';
import { siteIcons } from '@/studio/siteIcons';
import '@/styles/studio.scss';

export const metadata: Metadata = {
	metadataBase: new URL(process.env.NEXT_PUBLIC_DOMAIN_URL_PREFIX ?? 'https://casadilusso.ma'),
	applicationName: 'Casa Di Lusso',
	title: { default: 'Casa Di Lusso', template: '%s | Casa Di Lusso' },
	...siteIcons,
};
export const viewport: Viewport = { themeColor: '#f8f6f1', width: 'device-width', initialScale: 1 };

export default async function StudioLayout({ children, params }: { children: ReactNode; params: Promise<{ segments?: string[] }> }) {
	const { language, path } = decodeRoute((await params).segments);
	return <html lang={language} dir={language === 'ar' ? 'rtl' : 'ltr'} data-scroll-behavior="smooth" suppressHydrationWarning>
		<body>
			{studioPaths.has(path) ? <Opening language={language} /> : <StudioSite path="/404" language={language} />}
			{children}
		</body>
	</html>;
}
