import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { languages } from '@/studio/content';
import { asset, decodeRoute, isLanguage, localizedPath, studioPaths, studioRoutes, translate } from '@/studio/localization';
import { StudioSite } from '@/studio/site';

type Props = { params: Promise<{ segments?: string[] }> };
const description = 'Casa Di Lusso : distribution de 13 marques partenaires au Maroc et bureau de design intérieur. Découvrez notre showroom à Tanger et nos études d’aménagement.';

export function generateStaticParams() {
	return Object.keys(languages).filter(isLanguage).flatMap((language) => studioRoutes.map(([path]) => {
		const localized = localizedPath(language, path);
		return { segments: localized.split('/').filter(Boolean) };
	}));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { language, path } = decodeRoute((await params).segments);
	const label = studioPaths.get(path);
	if (!label) return { title: translate(language, 'Page introuvable') + ' | Casa Di Lusso', robots: { index: false } };

	const title = path === '/' ? translate(language, 'Mobilier et design intérieur.') : translate(language, label);
	const summary = translate(language, description);
	return {
		title: title + ' | Casa Di Lusso',
		description: summary,
		alternates: {
			canonical: localizedPath(language, path),
			languages: Object.fromEntries(Object.keys(languages).filter(isLanguage).map((lang) => [lang, localizedPath(lang, path)])),
		},
		openGraph: { title: title + ' | Casa Di Lusso', description: summary, type: 'website', images: [asset('salon-02.webp')] },
	};
}

export default async function StudioPage({ params }: Props) {
	const { language, path } = decodeRoute((await params).segments);
	if (!studioPaths.has(path)) notFound();
	return <StudioSite key={language + path} language={language} path={path} />;
}
