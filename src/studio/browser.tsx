'use client';

import { useEffect, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { installDepth } from './depth';
import { slides } from './content';
import { asset, isLanguage, localizedPath, translate, type Language } from './localization';

function installHero(root: HTMLElement, language: Language, signal: AbortSignal, capture: boolean) {
	const first = root.querySelector<HTMLImageElement>('img');
	const toggle = root.querySelector<HTMLButtonElement>('.play');
	const counter = root.querySelector<HTMLElement>('.counter');
	if (!first || !toggle || !counter) return () => {};
	const preference = matchMedia('(prefers-reduced-motion: reduce)');
	const deck = [first];
	let index = 0;
	let revision = 0;
	let playing = !preference.matches && !capture;
	let timer: ReturnType<typeof setInterval>;
	let start: Touch | undefined;

	function load(next: number) {
		if (deck[next]) return deck[next];
		const [file, caption, focus] = slides[next];
		const image = new Image();
		image.className = 'back';
		image.alt = translate(language, caption);
		image.setAttribute('aria-hidden', 'true');
		image.style.objectPosition = focus + ' center';
		image.src = asset(file);
		root.prepend(image);
		deck[next] = image;
		return image;
	}

	async function move(step: number) {
		const next = (index + step + slides.length) % slides.length;
		const image = load(next);
		const request = ++revision;
		try {
			await image.decode();
		} catch {
			return;
		}
		if (request !== revision || signal.aborted) return;
		deck[index].className = 'back';
		deck[index].setAttribute('aria-hidden', 'true');
		index = next;
		image.className = 'front';
		image.removeAttribute('aria-hidden');
		counter!.textContent = String(index + 1).padStart(2, '0') + ' / ' + String(slides.length).padStart(2, '0');
	}

	function updatePlay() {
		clearInterval(timer);
		toggle!.textContent = translate(language, playing ? 'Pause' : 'Lecture');
		toggle!.setAttribute('aria-label', translate(language, playing ? 'Mettre le diaporama en pause' : 'Lire le diaporama'));
		if (playing) {
			timer = setInterval(() => {
				if (!document.hidden && !document.querySelector('dialog[open]') && root.getBoundingClientRect().bottom > 0) void move(1);
			}, 6500);
		}
	}

	preference.addEventListener('change', () => { playing = !preference.matches && !capture; updatePlay(); }, { signal });
	toggle.addEventListener('click', () => { playing = !playing; updatePlay(); }, { signal });
	root.querySelector('.previous')?.addEventListener('click', () => { void move(-1); updatePlay(); }, { signal });
	root.querySelector('.next')?.addEventListener('click', () => { void move(1); updatePlay(); }, { signal });
	root.addEventListener('touchstart', (event) => { start = event.touches[0]; }, { passive: true, signal });
	root.addEventListener('touchend', (event) => {
		if (!start) return;
		const dx = event.changedTouches[0].clientX - start.clientX;
		const dy = event.changedTouches[0].clientY - start.clientY;
		if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.5) { void move(dx < 0 ? 1 : -1); updatePlay(); }
		start = undefined;
	}, { passive: true, signal });
	updatePlay();

	return () => {
		clearInterval(timer);
		deck.slice(1).forEach((image) => image.remove());
		first.className = 'front';
		first.removeAttribute('aria-hidden');
		counter.textContent = '01 / 04';
	};
}

export function StudioBrowser({ language, path, menuContent }: { language: Language; path: string; menuContent: ReactNode }) {
	const router = useRouter();

	useEffect(() => {
		const header = document.querySelector<HTMLElement>('.site-header');
		const menu = document.querySelector<HTMLDialogElement>('#menu');
		const viewer = document.querySelector<HTMLDialogElement>('#media-viewer');
		const trigger = header?.querySelector('.menu-trigger');
		const selector = header?.querySelector<HTMLSelectElement>('#language');
		const hero = document.querySelector<HTMLElement>('.hero');
		const controller = new AbortController();
		const { signal } = controller;
		const capture = new URLSearchParams(location.search).has('capture');
		document.documentElement.classList.toggle('capture-mode', capture);

		function closeMenu() {
			menu?.close();
			document.body.classList.remove('menu-open');
			trigger?.setAttribute('aria-expanded', 'false');
		}

		trigger?.addEventListener('click', () => {
			if (!menu || menu.open) return;
			menu.showModal();
			menu.scrollTop = 0;
			document.body.classList.add('menu-open');
			trigger?.setAttribute('aria-expanded', 'true');
		}, { signal });
		menu?.addEventListener('close', closeMenu, { signal });
		menu?.addEventListener('click', (event) => {
			if (event.target === menu) {
				const bounds = menu.getBoundingClientRect();
				if (event.clientX < bounds.left || event.clientX > bounds.right) closeMenu();
			}
			if (event.target instanceof Element && event.target.closest('a,[data-close]')) closeMenu();
		}, { signal });
		viewer?.querySelector('button')?.addEventListener('click', () => viewer.close(), { signal });
		selector?.addEventListener('change', () => {
			if (!isLanguage(selector.value)) return;
			if (path === '/404') {
				router.push(localizedPath(selector.value, '/404'));
				return;
			}
			const href = localizedPath(selector.value, path) + location.search + location.hash;
			if (path === '/') location.assign(href);
			else router.push(href);
		}, { signal });

		const main = document.querySelector('main');
		main?.addEventListener('click', (event) => {
			if (!(event.target instanceof Element)) return;
			const filter = event.target.closest<HTMLButtonElement>('[data-filter]');
			if (filter) {
				main.querySelectorAll('[data-filter]').forEach((button) => button.setAttribute('aria-pressed', String(button === filter)));
				main.querySelectorAll<HTMLElement>('[data-type]').forEach((card) => {
					card.hidden = filter.dataset.filter !== 'Tous' && filter.dataset.filter !== card.dataset.type;
				});
			}

			const photo = event.target.closest<HTMLButtonElement>('[data-view]');
			if (photo?.dataset.view && viewer) {
				const image = viewer.querySelector('img');
				const caption = viewer.querySelector('p');
				const label = translate(language, photo.dataset.caption ?? '');
				if (image && caption) {
					image.src = asset(photo.dataset.view);
					image.alt = label;
					caption.textContent = label;
					viewer.showModal();
				}
			}
		}, { signal });

		const updateHeader = () => header?.classList.toggle('scrolled', !capture && scrollY > (hero ? 180 : 78));
		updateHeader();
		addEventListener('scroll', updateHeader, { passive: true, signal });
		const cleanHero = hero ? installHero(hero, language, signal, capture) : undefined;
		const cleanDepth = capture ? undefined : installDepth(hero);
		const reveal = document.querySelectorAll('.reveal,.page-top h1,.brand-cell,.service-row,.project-caption,.showroom-copy,.folio-copy,.reviews .words');
		let observer: IntersectionObserver | undefined;
		if (!capture && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
			document.body.classList.add('js-motion');
			observer = new IntersectionObserver((entries) => {
				entries.forEach(({ target, isIntersecting }) => {
					if (isIntersecting) { target.classList.remove('pending'); observer?.unobserve(target); }
				});
			}, { threshold: 0.12 });
			reveal.forEach((node) => {
				if (node.getBoundingClientRect().top < innerHeight) return;
				node.classList.add('pending');
				observer?.observe(node);
			});
		}
		return () => {
			controller.abort();
			cleanHero?.();
			cleanDepth?.();
			observer?.disconnect();
			reveal.forEach((node) => node.classList.remove('pending'));
			document.body.classList.remove('js-motion');
			document.documentElement.classList.remove('capture-mode');
			closeMenu();
			viewer?.close();
		};
	}, [language, path, router]);

	return <>
		<dialog id="menu" aria-label={translate(language, 'Navigation principale')}>{menuContent}</dialog>
		<dialog id="media-viewer" aria-label={translate(language, 'Vue du projet')}>
			<button type="button" className="viewer-close" aria-label={translate(language, 'Fermer la vue')}>{translate(language, 'Fermer')}</button>
			{/* A viewer image is loaded only when its thumbnail opens the dialog. */}
			{/* eslint-disable-next-line @next/next/no-img-element */}
			<img alt="" /><p />
		</dialog>
	</>;
}
