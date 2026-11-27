'use client';

import { useSyncExternalStore } from 'react';

export const youtubeConsentKey = 'casa-di-lusso:youtube-consent';
const consentEvent = 'casa-di-lusso:consent-change';
function readConsent() {
	try {
		return window.localStorage.getItem(youtubeConsentKey) === 'true';
	} catch {
		return false;
	}
}
function subscribe(listener: () => void) {
	window.addEventListener('storage', listener);
	window.addEventListener(consentEvent, listener);
	return () => {
		window.removeEventListener('storage', listener);
		window.removeEventListener(consentEvent, listener);
	};
}
export function useYouTubeConsent() {
	return useSyncExternalStore(subscribe, readConsent, () => false);
}
export function saveYouTubeConsent(value: boolean) {
	window.localStorage.setItem(youtubeConsentKey, String(value));
	window.dispatchEvent(new Event(consentEvent));
}
export function youtubeVideoId(url: string) {
	try {
		const parsed = new URL(url);
		if (!['https:', 'http:'].includes(parsed.protocol)) return null;
		const host = parsed.hostname.replace(/^www\./, '');
		const id =
			host === 'youtu.be'
				? parsed.pathname.slice(1)
				: ['youtube.com', 'youtube-nocookie.com'].includes(host)
					? parsed.pathname.startsWith('/embed/')
						? parsed.pathname.split('/')[2]
						: parsed.searchParams.get('v')
					: null;
		return id && /^[\w-]{11}$/.test(id) ? id : null;
	} catch {
		return null;
	}
}
