'use client';

import { useEffect, useRef, useState } from 'react';
import { asset, translate, type Language } from './localization';

export function Opening({ language }: { language: Language }) {
	const [open, setOpen] = useState(false);
	const [still, setStill] = useState(false);
	const video = useRef<HTMLVideoElement>(null);
	const dialog = useRef<HTMLDialogElement>(null);
	const enter = useRef(() => {});

	useEffect(() => {
		if (new URLSearchParams(location.search).has('capture')) return;
		try {
			if (sessionStorage.getItem('cdl.studio-opening') === 'seen') return;
			sessionStorage.setItem('cdl.studio-opening', 'seen');
		} catch {}
		const frame = requestAnimationFrame(() => setOpen(true));
		return () => cancelAnimationFrame(frame);
	}, []);

	useEffect(() => {
		if (!open || !dialog.current || !video.current) return;
		const element = dialog.current;
		const player = video.current;
		const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
		const controller = new AbortController();
		let fallback: ReturnType<typeof setTimeout>;
		let finish: ReturnType<typeof setTimeout>;
		let ended = false;
		const complete = () => {
			if (ended) return;
			ended = true;
			player.pause();
			document.documentElement.classList.remove('opening');
			element.classList.add('leaving');
			finish = setTimeout(() => setOpen(false), reduced ? 0 : 700);
		};
		enter.current = complete;
		const showStill = () => {
			if (ended) return;
			player.pause();
			setStill(true);
			clearTimeout(fallback);
			fallback = setTimeout(complete, reduced ? 350 : 850);
		};
		document.documentElement.classList.add('opening');
		element.showModal();
		player.addEventListener('loadedmetadata', () => {
			player.parentElement?.classList.toggle('fallback', player.videoWidth === player.videoHeight);
		}, { signal: controller.signal });
		player.addEventListener('ended', complete, { once: true, signal: controller.signal });
		player.addEventListener('error', showStill, { once: true, signal: controller.signal });
		const limit = setTimeout(complete, reduced ? 1250 : 8000);
		if (reduced) showStill();
		else player.play().catch(showStill);
		return () => {
			ended = true;
			clearTimeout(limit);
			clearTimeout(fallback);
			clearTimeout(finish);
			controller.abort();
			player.pause();
			element.close();
			document.documentElement.classList.remove('opening');
		};
	}, [open]);

	if (!open) return null;
	return <dialog ref={dialog} id="opening" aria-label="Casa Di Lusso"
		onCancel={(event) => { event.preventDefault(); enter.current(); }}>
		<div className="signature">
			<video ref={video} muted playsInline preload="none" disablePictureInPicture hidden={still} aria-label="Casa Di Lusso">
				<source src={asset('opening.mp4')} type="video/mp4" />
				<source src={asset('opening.webm')} type="video/webm" />
			</video>
			{/* eslint-disable-next-line @next/next/no-img-element */}
			<img src={asset('opening.png')} alt="Casa Di Lusso" hidden={!still} />
		</div>
		<button id="enter-site" type="button" onClick={() => enter.current()}>{translate(language, 'Passer')}</button>
	</dialog>;
}
