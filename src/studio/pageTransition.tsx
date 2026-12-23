function installPageTransition() {
	if (new URLSearchParams(location.search).has('capture')) {
		const skipTransition = ({ viewTransition }: PageSwapEvent | PageRevealEvent) => {
			if (!viewTransition) return;
			// Cancelling a pending transition rejects its ready promise.
			void viewTransition.ready.catch(() => {});
			viewTransition.skipTransition();
		};
		addEventListener('pageswap', skipTransition);
		addEventListener('pagereveal', skipTransition);
		return;
	}

	// The reference uses a shorter entrance when viewport snapshots are unavailable.
	if ('CSSViewTransitionRule' in window || matchMedia('(prefers-reduced-motion: reduce)').matches || !document.referrer) return;

	const previous = new URL(document.referrer);
	const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
	if (previous.origin !== location.origin || previous.pathname === location.pathname || navigation?.type !== 'navigate') return;

	document.documentElement.animate([
		{ clipPath: 'inset(' + (scrollY + innerHeight * 0.98) + 'px 0 0)', transform: 'translateY(4vh)' },
		{ clipPath: 'inset(0)', transform: 'none' },
	], { duration: 650, easing: 'cubic-bezier(.72,0,.19,1)' });
}

export function PageTransition() {
	return <>
		<style>{'@media (prefers-reduced-motion: no-preference) { @view-transition { navigation: auto; } }'}</style>
		<script dangerouslySetInnerHTML={{ __html: `(${installPageTransition.toString()})();` }} />
	</>;
}
