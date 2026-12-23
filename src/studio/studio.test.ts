import { existsSync, readFileSync } from 'node:fs';
import { parseFragment, type DefaultTreeAdapterMap } from 'parse5';
import { decodeRoute, localizedPath, studioPaths, studioRoutes } from './localization';
import { studioViews } from './views';
import { findPages } from './search';

test('localized routes round trip without changing the canonical French paths', () => {
	for (const lang of ['fr', 'en', 'it', 'ar', 'de', 'es'] as const) {
		for (const [path] of studioRoutes) {
			const url = localizedPath(lang, path);
			expect(decodeRoute(url.split('/').filter(Boolean))).toEqual({ language: lang, path });
		}
	}
});

test('every Studio page has a heading, available local artwork and working internal paths', () => {
	const links = new Set<string>();
	const artwork = new Set<string>();
	function visit(node: DefaultTreeAdapterMap['childNode']) {
		if (!('tagName' in node)) return;
		for (const { name, value } of node.attrs) {
			if (name === 'href' && value.startsWith('/')) links.add(value.split('?')[0]);
			if (name === 'src' && value.startsWith('/')) artwork.add(value);
		}
		node.childNodes.forEach(visit);
	}

	for (const [path] of studioRoutes) {
		const page = studioViews(path, 'fr');
		const content = page.content();
		expect(content).toMatch(/<h1[\s>]/);
		parseFragment(page.header() + content + page.footer() + page.menu()).childNodes.forEach(visit);
	}
	for (const target of links) expect(studioPaths.has(target)).toBe(true);
	for (const asset of artwork) expect(existsSync('public' + asset)).toBe(true);
	expect(artwork.size).toBeGreaterThan(50);
	expect(readFileSync('public/assets/studio-v5/opening-motion.webp').length).toBeGreaterThan(0);
});

test('search ranks title matches and ignores accents', () => {
	const entries = [
		{ path: '/a-propos', title: 'La maison', text: 'Le showroom est bientôt ouvert.' },
		{ path: '/showroom', title: 'Showroom', text: 'Venez voir les matières.' },
		{ path: '/sav', title: 'Service après-vente', text: 'Votre demande SAV.' },
	];
	expect(findPages(entries, 'showroom').map(({ path }) => path)).toEqual(['/showroom', '/a-propos']);
	expect(findPages(entries, 'matieres').map(({ path }) => path)).toEqual(['/showroom']);
	expect(findPages(entries, 'SAV')[0].path).toBe('/sav');
});
