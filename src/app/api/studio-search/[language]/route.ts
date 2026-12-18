import { studioRoutes, isLanguage, translate, type Language } from '@/studio/localization';
import { studioViews } from '@/studio/views';
import { studioText } from '@/studio/renderer';
import type { SearchEntry } from '@/studio/search';

const indexes = new Map<Language, SearchEntry[]>();

export async function GET(_request: Request, { params }: { params: Promise<{ language: string }> }) {
	const { language } = await params;
	if (!isLanguage(language)) return Response.json([], { status: 404 });
	if (!indexes.has(language)) {
		indexes.set(language, studioRoutes.map(([path, title]) => {
			const view = studioViews(path, language);
			const extras = path === '/' ? [1, 2, 3].map((i) => view.notes(i) + view.quote(i)).join('') : '';
			return {
				path,
				title: translate(language, title),
				text: (path === '/sav' ? 'SAV ' : '') + studioText(view.content() + extras, language),
			};
		}));
	}
	return Response.json(indexes.get(language), { headers: { 'Cache-Control': 'public, max-age=3600' } });
}
