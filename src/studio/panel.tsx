'use client';

import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react';

export function StudioPanel({ panels, mode }: { panels: ReactNode[]; mode: 'sample' | 'review' }) {
	const [index, setIndex] = useState(0);
	const touch = useRef<{ x: number; y: number }>(null);
	const move = (delta: number) => setIndex((current) => (current + delta + panels.length) % panels.length);

	function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
		const target = event.target;
		if (!(target instanceof HTMLElement)) return;
		const forward = ['ArrowRight', 'ArrowDown'].includes(event.key);
		const backward = ['ArrowLeft', 'ArrowUp'].includes(event.key);
		if (!forward && !backward) return;
		if (mode === 'review' && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
			event.preventDefault();
			move(forward ? 1 : -1);
		}
		const button = target.closest<HTMLButtonElement>('[data-sample]');
		if (mode === 'sample' && button) {
			event.preventDefault();
			const next = (Number(button.dataset.sample) + (forward ? 1 : -1) + panels.length) % panels.length;
			event.currentTarget.querySelector<HTMLButtonElement>(`[data-sample="${next}"]`)?.focus({ preventScroll: true });
			setIndex(next);
		}
	}

	return <div className="panel-shell" onKeyDown={onKeyDown}
		onClick={(event) => {
			if (!(event.target instanceof Element)) return;
			const button = event.target.closest<HTMLButtonElement>('button[data-sample],button[data-move]');
			if (button?.dataset.sample !== undefined) setIndex(Number(button.dataset.sample));
			if (button?.dataset.move !== undefined) move(Number(button.dataset.move));
		}}
		onTouchStart={(event) => {
			if (mode === 'review') touch.current = { x: event.touches[0].clientX, y: event.touches[0].clientY };
		}}
		onTouchEnd={(event) => {
			if (!touch.current) return;
			const dx = event.changedTouches[0].clientX - touch.current.x;
			const dy = event.changedTouches[0].clientY - touch.current.y;
			if (Math.abs(dx) > 58 && Math.abs(dx) > 1.6 * Math.abs(dy)) move(dx < 0 ? 1 : -1);
			touch.current = null;
		}}>{panels[index]}</div>;
}
