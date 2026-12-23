import { asset, translate, type Language } from './localization';

// This runs as the HTML is parsed, before the rest of the site can paint.
function startOpening() {
	if (new URLSearchParams(location.search).has('capture')) return;

	const dialog = document.querySelector<HTMLDialogElement>('#opening');
	const motion = dialog?.querySelector<HTMLImageElement>('.opening-motion');
	const source = motion?.dataset.src;
	if (!dialog || !motion || !source || typeof dialog.showModal !== 'function') return;

	dialog.showModal();

	const root = document.documentElement;
	const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
	const listeners = new AbortController();
	let finishTimer: number | undefined;
	let dismissed = false;
	let animationUrl: string | undefined;

	const close = () => {
		dialog.close();
		if (animationUrl) URL.revokeObjectURL(animationUrl);
	};

	const dismiss = () => {
		if (dismissed) return;
		dismissed = true;
		window.clearTimeout(safetyTimer);
		window.clearTimeout(finishTimer);
		listeners.abort();
		root.classList.remove('opening');
		if (reduced) {
			close();
			return;
		}
		dialog.classList.add('leaving');
		window.setTimeout(close, 700);
	};

	root.classList.add('opening');
	const { signal } = listeners;
	dialog.querySelector('button')?.addEventListener('click', dismiss, { signal });
	dialog.addEventListener('cancel', (event) => {
		event.preventDefault();
		dismiss();
	}, { signal });
	const safetyTimer = window.setTimeout(dismiss, reduced ? 350 : 8000);
	if (reduced) return;

	const play = async () => {
		try {
			const response = await fetch(source, { signal });
			if (!response.ok) throw new Error('Could not load the intro animation');
			const image = await response.blob();
			if (dismissed) return;
			// A fresh image URL restarts WebKit's animation while the bytes stay cacheable.
			animationUrl = URL.createObjectURL(image);
			motion.src = animationUrl;
			await motion.decode();
			if (dismissed) return;
			dialog.classList.add('playing');
			finishTimer = window.setTimeout(dismiss, 4625);
		} catch {
			if (dismissed) return;
			finishTimer = window.setTimeout(dismiss, 850);
		}
	};
	void play();
}

export function Opening({ language }: { language: Language }) {
	return <>
		<dialog id="opening" aria-label="Casa Di Lusso" suppressHydrationWarning>
			<div className="signature">
				{/* eslint-disable-next-line @next/next/no-img-element */}
				<img className="opening-still" src={asset('opening.png')} alt="" loading="lazy" decoding="async" />
				{/* eslint-disable-next-line @next/next/no-img-element */}
				<img className="opening-motion" data-src={asset('opening-motion.webp')} alt="" suppressHydrationWarning />
			</div>
			<button id="enter-site" type="button">{translate(language, 'Passer')}</button>
		</dialog>
		<script dangerouslySetInnerHTML={{ __html: `(${startOpening.toString()})();` }} />
	</>;
}
