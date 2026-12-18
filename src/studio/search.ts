export type SearchEntry = { path: string; title: string; text: string };

export function normalizeSearch(text: string) {
	return text.toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u065f\u0670]/g, '')
		.replace(/[إأآ]/g, 'ا').replace(/[’']/g, ' ').replace(/\s+/g, ' ').trim();
}

export function findPages(entries: SearchEntry[], query: string) {
	const term = normalizeSearch(query);
	const parts = term.split(' ').filter(Boolean);
	if (!parts.length) return [];
	return entries.flatMap((entry) => {
		const flat = normalizeSearch(entry.title + ' ' + entry.text);
		if (!parts.every((part) => flat.includes(part))) return [];
		const title = normalizeSearch(entry.title);
		const rank = entry.path === '/sav' && term === 'sav' ? -1 : term === title ? 0
			: title.includes(term) ? 1 : flat.includes(term) ? 2 : 3;
		const offset = Math.max(0, normalizeSearch(entry.text).indexOf(parts[0]) - 34);
		const summary = (offset ? '…' : '') + entry.text.slice(offset, offset + 132) + (entry.text.length > offset + 132 ? '…' : '');
		return [{ ...entry, rank, summary }];
	}).sort((a, b) => a.rank - b.rank);
}
