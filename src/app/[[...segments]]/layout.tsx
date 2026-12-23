import { existsSync } from 'node:fs';
import { join } from 'node:path';
import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { decodeRoute, studioPaths } from '@/studio/localization';
import { Opening } from '@/studio/opening';
import { PageTransition } from '@/studio/pageTransition';
import { StudioSite } from '@/studio/site';
import { siteIcons } from '@/studio/siteIcons';
import '@/styles/studio.scss';

const safaaWeights = ['Light', 'Regular', 'Medium', 'Bold'];
const hasSafaaFonts = safaaWeights.every((weight) =>
	existsSync(join(process.cwd(), 'public/assets/studio-v5/ts-safaa', `TSSafaa-${weight}.otf`)),
);

export const metadata: Metadata = {
	metadataBase: new URL(process.env.NEXT_PUBLIC_DOMAIN_URL_PREFIX ?? 'https://casadilusso.ma'),
	applicationName: 'Casa Di Lusso',
	title: { default: 'Casa Di Lusso', template: '%s | Casa Di Lusso' },
	...siteIcons,
};
export const viewport: Viewport = { themeColor: '#f8f6f1', width: 'device-width', initialScale: 1 };

export default async function StudioLayout({ children, params }: { children: ReactNode; params: Promise<{ segments?: string[] }> }) {
	const { language, path } = decodeRoute((await params).segments);
	return <html
		lang={language}
		dir={language === 'ar' ? 'rtl' : 'ltr'}
		data-arabic-font={language === 'ar' && hasSafaaFonts ? 'ts-safaa' : undefined}
		data-scroll-behavior="smooth"
		suppressHydrationWarning
	>
		<body>
			{studioPaths.has(path) && <PageTransition />}
			{path === '/' && <Opening language={language} />}
			{!studioPaths.has(path) && <StudioSite path="/404" language={language} />}
			{children}
		</body>
	</html>;
}
