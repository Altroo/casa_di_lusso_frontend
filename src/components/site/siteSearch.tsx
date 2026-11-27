'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { servicePages } from '@/data/services';
import styles from './editorial.module.sass';

const destinations = [
	{ href: '/a-propos', title: 'À propos de Casa di Lusso' },
	{ href: '/services', title: 'Nos services' },
	...servicePages.map(({ slug, title }) => ({ href: `/services/${slug}`, title })),
	{ href: '/portfolio', title: 'Portfolio · Nos projets' },
	{ href: '/press', title: 'Blog & actualités' },
	{ href: '/faq', title: 'Questions fréquentes' },
	{ href: '/catalogues', title: 'Nos catalogues' },
	{ href: '/contact', title: 'Contact · Showroom à Tanger' },
];
const normalize = (value: string) =>
	value
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.toLocaleLowerCase('fr');

export default function SiteSearch({ onOpen }: { onOpen: () => void }) {
	const dialog = useRef<HTMLDialogElement>(null);
	const [query, setQuery] = useState('');
	const results = destinations.filter(({ title }) => normalize(title).includes(normalize(query.trim())));
	return (
		<>
			<button
				type="button"
				className={styles.searchButton}
				aria-label="Rechercher dans le site"
				onClick={() => {
					onOpen();
					setQuery('');
					dialog.current?.showModal();
					dialog.current?.querySelector('input')?.focus();
				}}
			>
				<Image src="/assets/casa/november/4d22c.svg" alt="" width={20} height={20} />
			</button>
			<dialog
				ref={dialog}
				className={styles.searchDialog}
				aria-labelledby="search-title"
				onKeyDown={(event) => {
					if (event.key === 'Escape') {
						event.preventDefault();
						dialog.current?.close();
					}
				}}
				onClick={(event) => {
					if (event.target === event.currentTarget) dialog.current?.close();
				}}
			>
				<div>
					<h2 id="search-title">Explorer Casa di Lusso</h2>
					<button
						type="button"
						className={styles.searchButton}
						onClick={() => dialog.current?.close()}
						aria-label="Fermer la recherche"
					>
						×
					</button>
				</div>
				<label htmlFor="site-search">Rechercher une page ou un service</label>
				<input id="site-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
				<p role="status">
					{results.length} résultat{results.length > 1 ? 's' : ''}
				</p>
				<ul>
					{results.map(({ href, title }) => (
						<li key={href}>
							<Link href={href} onClick={() => dialog.current?.close()}>
								{title}
							</Link>
						</li>
					))}
				</ul>
			</dialog>
		</>
	);
}
