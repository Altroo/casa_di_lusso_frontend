import { asset, translate, type Language } from './localization';

// This runs as the HTML is parsed, before the rest of the site can paint.
function startOpening() {
	if (new URLSearchParams(location.search).has('capture')) return;

	const dialog = document.querySelector<HTMLDialogElement>('#opening');
	const player = dialog?.querySelector('video');
	if (!dialog || !player || typeof dialog.showModal !== 'function') return;

	const storageKey = 'cdl.studio-opening';
	try {
		const [navigation] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
		if (navigation?.type === 'reload') localStorage.removeItem(storageKey);
		if (localStorage.getItem(storageKey) === 'seen') return;
		dialog.showModal();
		localStorage.setItem(storageKey, 'seen');
	} catch {
		if (dialog.open) dialog.close();
		return;
	}

	const root = document.documentElement;
	const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
	const listeners = new AbortController();
	let timer: number;
	let dismissed = false;
	let still = reduced;

	const dismiss = () => {
		if (dismissed) return;
		dismissed = true;
		window.clearTimeout(timer);
		listeners.abort();
		player.pause();
		root.classList.remove('opening');
		if (reduced) {
			dialog.close();
			return;
		}
		dialog.classList.add('leaving');
		window.setTimeout(() => dialog.close(), 700);
	};

	const showStill = () => {
		if (dismissed || still) return;
		still = true;
		player.pause();
		dialog.classList.remove('playing');
		window.clearTimeout(timer);
		timer = window.setTimeout(dismiss, 850);
	};

	root.classList.add('opening');
	const { signal } = listeners;
	dialog.querySelector('button')?.addEventListener('click', dismiss, { signal });
	dialog.addEventListener('cancel', (event) => {
		event.preventDefault();
		dismiss();
	}, { signal });
	timer = window.setTimeout(dismiss, reduced ? 350 : 8000);
	if (reduced) return;

	player.addEventListener('loadedmetadata', () => {
		dialog.classList.toggle('square-video', player.videoWidth === player.videoHeight);
	}, { signal });
	player.addEventListener('playing', () => {
		if (!still) dialog.classList.add('playing');
	}, { once: true, signal });
	player.addEventListener('ended', dismiss, { once: true, signal });
	player.addEventListener('error', showStill, { once: true, signal });
	player.querySelector('source:last-of-type')?.addEventListener('error', showStill, { once: true, signal });
	player.muted = true;
	player.play().catch(showStill);
}

export function Opening({ language }: { language: Language }) {
	return <>
		<dialog id="opening" aria-label="Casa Di Lusso" suppressHydrationWarning>
			<div className="signature">
				<video muted playsInline preload="none" disablePictureInPicture aria-hidden="true">
					<source src={asset('opening.mp4')} type="video/mp4" />
					<source src={asset('opening.webm')} type="video/webm" />
				</video>
				{/* eslint-disable-next-line @next/next/no-img-element */}
				<img src={asset('opening.png')} alt="" loading="lazy" decoding="async" />
			</div>
			<button id="enter-site" type="button">{translate(language, 'Passer')}</button>
		</dialog>
		<script dangerouslySetInnerHTML={{ __html: `(${startOpening.toString()})();` }} />
	</>;
}
