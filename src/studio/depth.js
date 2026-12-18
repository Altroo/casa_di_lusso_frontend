export function installDepth(root) {
	// Native scrolling drives each crop. The eased offset settles after a wheel or touch gesture.
	const preference = matchMedia('(prefers-reduced-motion: reduce)');
	const panels = [
		...document.querySelectorAll(
			'.project-scene,.showroom>figure,.portrait>figure,.portfolio-card figure,.project-gallery button,.split-image figure,.page-cover,.brand-wall',
		),
	];
	const views = panels.map((node, index) => ({ node, index, position: null }));
	let frame = 0,
		last = 0,
		resizeWatch;
	const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n));
	const draw = (now) => {
		frame = 0;
		const ease = 1 - Math.exp(-clamp(now - last, 10, 60) / 86);
		last = now;
		const vh = innerHeight,
			small = innerWidth <= 800;
		const bounds = views.map((v) => v.node.getBoundingClientRect());
		const heroBox = root?.getBoundingClientRect();
		let settling = false;
		if (root && heroBox?.bottom > 0) {
			const target = clamp(-heroBox.top / heroBox.height);
			const z = root.fraction == null ? target : root.fraction + (target - root.fraction) * ease;
			root.fraction = z;
			if (Math.abs(target - z) > 0.0005) settling = true;
			root.style.setProperty('--zoom', (1 + (small ? 0.09 : 0.14) * z * (2 - z)).toFixed(5));
			root.style.setProperty('--rise', (z * heroBox.height * 0.22).toFixed(2) + 'px');
			root.style.setProperty('--copy-y', (-z * 45).toFixed(2) + 'px');
			root.style.setProperty('--copy-a', clamp(1 - z * 1.7).toFixed(4));
		}
		views.forEach((view, i) => {
			const { node } = view,
				b = bounds[i];
			if (b.bottom < -80 || b.top > vh + 80 || !b.height) {
				view.position = null;
				return;
			}
			const t = clamp((vh - b.top) / (vh + b.height));
			const progress = view.position === null ? t : view.position + (t - view.position) * ease;
			view.position = progress;
			if (Math.abs(progress - t) > 0.0005) settling = true;
			const panorama = node.matches('.project-scene,.page-cover');
			const wall = node.matches('.brand-wall');
			const depth = (wall ? 0.022 : panorama ? 0.105 : i % 2 ? 0.078 : 0.055) * (small ? 0.74 : 1);
			const offset = depth * (progress * 2 - 1);
			const extra = (wall ? 0.004 : panorama ? 0.055 : 0.028) * (1 - progress);
			node.style.setProperty('--shift', (offset * b.height).toFixed(2) + 'px');
			node.style.setProperty('--crop', (1 + depth * 2 + 0.003 + extra).toFixed(5));
			const reveal = clamp((vh - b.top) / Math.min(vh * 0.55, b.height * 0.82));
			node.style.setProperty('--edge', ((1 - reveal) ** 2 * (panorama ? 4 : 2.4)).toFixed(3) + '%');
		});
		if (settling) sync();
	};
	function sync() {
		if (!frame) frame = requestAnimationFrame(draw);
	}
	function detach() {
		removeEventListener('scroll', sync);
		removeEventListener('resize', sync);
		resizeWatch?.disconnect();
		cancelAnimationFrame(frame);
		frame = 0;
	}
	function setup() {
		detach();
		if (preference.matches) {
			for (const { node } of views) node.classList.remove('depth');
			if (root) root.classList.remove('depth-hero');
			document.querySelectorAll('.pending').forEach((n) => n.classList.remove('pending'));
			return;
		}
		if (root) root.classList.add('depth-hero');
		for (const { node } of views) node.classList.add('depth');
		if (views.length || root) {
			addEventListener('scroll', sync, { passive: true });
			addEventListener('resize', sync);
			resizeWatch = new ResizeObserver(sync);
			resizeWatch.observe(document.querySelector('main'));
			for (const { node } of views) resizeWatch.observe(node);
			sync();
		}
	}
	preference.addEventListener('change', setup);
	const stopScroll = () => {
		detach();
		preference.removeEventListener('change', setup);
	};
	setup();
	return stopScroll;
}
