import type { MetadataRoute } from 'next';
import { languages } from '@/studio/content';
import { isLanguage, localizedPath, studioRoutes } from '@/studio/localization';

export default function sitemap(): MetadataRoute.Sitemap {
	const base = process.env.NEXT_PUBLIC_DOMAIN_URL_PREFIX ?? 'https://casadilusso.ma';
	return studioRoutes.map(([path]) => ({
		url: new URL(path, base).href,
		alternates: { languages: Object.fromEntries(Object.keys(languages).filter(isLanguage)
			.map((language) => [language, new URL(localizedPath(language, path), base).href])) },
	}));
}
