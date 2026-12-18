'use client';

import { useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { normalizeSearch } from './search';

export function SearchJump() {
	const path = usePathname();
	const query = normalizeSearch(useSearchParams().get('recherche') ?? '');

	useEffect(() => {
		if (!query) return;
		let animation: Animation | undefined;
		const frame = requestAnimationFrame(() => {
			const candidates = Array.from(document.querySelectorAll<HTMLElement>('main :is(h1,h2,h3,summary,li,p,address,label,blockquote,a,button)'));
			const words = query.split(' ');
			const text = (node: HTMLElement) => normalizeSearch(node.textContent);
			const hit = candidates.find((node) => text(node).includes(query))
				?? candidates.find((node) => words.every((word) => text(node).includes(word)));
			if (!hit) return;
			const details = hit.closest('details');
			if (details) details.open = true;
			hit.scrollIntoView({ block: 'center', behavior: 'instant' });
			if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
				animation = hit.animate([{ backgroundColor: '#b996654d' }, { backgroundColor: 'transparent' }], { duration: 1800 });
			}
		});
		return () => { cancelAnimationFrame(frame); animation?.cancel(); };
	}, [path, query]);
	return null;
}
