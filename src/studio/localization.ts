import { languages, routes } from './content';
import translations from './translations.json';

export type Language = keyof typeof languages;

export function isLanguage(value: string): value is Language {
	return Object.hasOwn(languages, value);
}

export function translate(language: Language, phrase: string) {
	const dictionary = language === 'fr' ? undefined : translations[language] as Record<string, string>;
	return dictionary && Object.hasOwn(dictionary, phrase) ? dictionary[phrase] : phrase;
}

export function localizedPath(language: Language, path: string) {
	if (language === 'fr') return path;
	return '/' + language + (path === '/' ? '' : path);
}

export function decodeRoute(segments: string[] = []) {
	const first = segments[0] ?? '';
	const language = isLanguage(first) ? first : 'fr';
	const parts = isLanguage(first) ? segments.slice(1) : segments;
	return { language, path: '/' + parts.join('/') };
}

export function asset(file: string) {
	return '/assets/studio-v5/' + file.replace(/\.jpg$/, '.webp');
}

export const studioRoutes = routes.filter(([path]) => path !== '/404').map(([path, title]) => [path, title] as const);
export const studioPaths = new Map(studioRoutes);
