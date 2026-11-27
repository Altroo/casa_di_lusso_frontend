'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { servicePages, type ServicePage } from '@/data/services';
import styles from './editorial.module.sass';
import SiteSearch from './siteSearch';

export default function SiteHeader({
	variant,
	activeSlug,
	activePath,
}: {
	variant?: ServicePage['kind'] | 'press' | 'recovery' | 'page';
	activeSlug?: string;
	activePath?: string;
}) {
	const [menuOpen, setMenuOpen] = useState(false);
	const [servicesOpen, setServicesOpen] = useState(false);
	const menuButton = useRef<HTMLButtonElement>(null);
	const serviceButton = useRef<HTMLButtonElement>(null);
	const headerRef = useRef<HTMLElement>(null);
	const closeMenu = () => {
		setMenuOpen(false);
		setServicesOpen(false);
	};

	useEffect(() => {
		if (!menuOpen) return;
		const previous = document.body.style.overflow;
		document.body.style.overflow = 'hidden';
		const header = headerRef.current;
		const firstLink = header?.querySelector<HTMLAnchorElement>('nav a');
		firstLink?.focus();
		const keepFocus = (event: KeyboardEvent) => {
			if (event.key !== 'Tab' || !header) return;
			const items = Array.from(header.querySelectorAll<HTMLElement>('a, button')).filter(
				(item) => item.getClientRects().length > 0,
			);
			const first = items[0];
			const last = items[items.length - 1];
			if (event.shiftKey && document.activeElement === first) {
				event.preventDefault();
				last?.focus();
			} else if (!event.shiftKey && document.activeElement === last) {
				event.preventDefault();
				first?.focus();
			}
		};
		const closeOnWideScreen = () => {
			if (window.innerWidth > 900) setMenuOpen(false);
		};
		window.addEventListener('keydown', keepFocus);
		window.addEventListener('resize', closeOnWideScreen);
		return () => {
			document.body.style.overflow = previous;
			window.removeEventListener('keydown', keepFocus);
			window.removeEventListener('resize', closeOnWideScreen);
		};
	}, [menuOpen]);

	useEffect(() => {
		if (!menuOpen && !servicesOpen) return;
		const closeOnEscape = (event: KeyboardEvent) => {
			if (event.key !== 'Escape') return;
			if (servicesOpen) {
				setServicesOpen(false);
				serviceButton.current?.focus();
			} else {
				setMenuOpen(false);
				menuButton.current?.focus();
			}
		};
		window.addEventListener('keydown', closeOnEscape);
		return () => window.removeEventListener('keydown', closeOnEscape);
	}, [menuOpen, servicesOpen]);

	const current = (path: string) =>
		activePath === path || (path === '/press' && variant === 'press') ? ('page' as const) : undefined;
	return (
		<div className={styles.headerSpace}>
			<header ref={headerRef} className={styles.header} data-site-header>
				<Link href="/" className={styles.logoLink} aria-label="Casa di Lusso · Accueil">
					<Image src="/assets/casa/november/3505b.svg" alt="Casa di Lusso" width={62} height={55} preload />
				</Link>
				<nav
					id="site-navigation"
					className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`}
					aria-label="Navigation principale"
				>
					<Link href="/" className={styles.mobileOnly} onClick={closeMenu}>
						Accueil
					</Link>
					<Link href="/a-propos" aria-current={current('/a-propos')} onClick={closeMenu}>
						À propos
					</Link>
					<div
						className={styles.services}
						onPointerEnter={(event) => {
							if (event.pointerType === 'mouse' && window.matchMedia('(min-width: 901px)').matches)
								setServicesOpen(true);
						}}
						onPointerLeave={(event) => {
							if (event.pointerType === 'mouse' && window.matchMedia('(min-width: 901px)').matches)
								setServicesOpen(false);
						}}
						onBlur={(event) => {
							if (!event.currentTarget.contains(event.relatedTarget)) setServicesOpen(false);
						}}
					>
						<Link href="/services" aria-current={current('/services')} onClick={closeMenu}>
							Services
						</Link>
						<button
							ref={serviceButton}
							type="button"
							className={styles.toggle}
							aria-label="Afficher les services"
							aria-expanded={servicesOpen}
							aria-controls="service-navigation"
							onClick={(event) =>
								setServicesOpen((open) =>
									event.detail > 0 && window.matchMedia('(min-width: 901px) and (hover: hover)').matches ? true : !open,
								)
							}
						>
							<Image src="/assets/casa/november/d1761.svg" alt="" width={12} height={12} />
						</button>
						<ul id="service-navigation" className={styles.submenu} hidden={!servicesOpen}>
							{servicePages.map((service) => (
								<li key={service.slug}>
									<Link
										href={`/services/${service.slug}`}
										aria-current={activeSlug === service.slug ? 'page' : undefined}
										onClick={closeMenu}
									>
										{service.title}
									</Link>
								</li>
							))}
						</ul>
					</div>
					<Link href="/portfolio" aria-current={current('/portfolio')} onClick={closeMenu}>
						Portfolio
					</Link>
					<Link href="/contact" className={styles.desktopOnly} aria-current={current('/contact')} onClick={closeMenu}>
						Contact
					</Link>
					<Link href="/press" className={styles.mobileOnly} aria-current={current('/press')} onClick={closeMenu}>
						Blog & actualités
					</Link>
					<Link href="/faq" className={styles.mobileOnly} aria-current={current('/faq')} onClick={closeMenu}>
						Questions fréquentes
					</Link>
					<Link
						href="/catalogues"
						className={styles.mobileOnly}
						aria-current={current('/catalogues')}
						onClick={closeMenu}
					>
						Catalogues
					</Link>
					<Link href="/contact" className={styles.mobileOnly} onClick={closeMenu}>
						Démarrer votre projet
					</Link>
				</nav>
				<div className={styles.headerActions}>
					<SiteSearch onOpen={closeMenu} />
					<Link href="/contact" className={styles.button}>
						Démarrer votre projet <Image src="/assets/casa/november/b976b.svg" alt="" width={18} height={18} />
					</Link>
					<button
						ref={menuButton}
						type="button"
						className={styles.menuButton}
						onClick={() => {
							setMenuOpen((open) => !open);
							setServicesOpen(false);
						}}
						aria-expanded={menuOpen}
						aria-controls="site-navigation"
						aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
					>
						<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
							<path d={menuOpen ? 'm5 5 14 14M19 5 5 19' : 'M3 7h18M3 17h18'} />
						</svg>
					</button>
				</div>
			</header>
		</div>
	);
}
