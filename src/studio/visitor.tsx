'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState, type FormEvent, type MouseEvent } from 'react';
import { brandPath, houses, universes } from './content';
import { localizedPath, translate, type Language } from './localization';
import legal from './legal.json';
import { findPages, normalizeSearch, type SearchEntry } from './search';

const maps = 'https://www.google.com/maps/dir/?api=1&destination=35.7330278%2C-5.8706667&travelmode=driving';
const faq = legal.FAQ.flatMap((group) => group.questions);
const suggestions = [
	['/marques', 'Marques et produits'], ['/showroom', 'Showroom'], ['/sav', 'Service après-vente'],
	['/carrieres', 'Carrières'], ['/contact', 'Contact'],
];
const topics = [
	['Showroom', 'Le showroom de Tanger ouvrira prochainement. Inscrivez-vous à la newsletter pour suivre nos actualités.', '/showroom', /showroom|ouvert|horaire|visite|open|hours|visit|apert|orari|abre|horario|offnung|geoffnet|besuch|المعرض|افتتاح|اوقات|مفتوح/],
	['Préparer mon itinéraire', 'Route N1, Rond-point Al Moustakbal, 90000 Tanger, Maroc', maps, /carte|adresse|localis|itineraire|maps?|address|where|direcci|indirizzo|ubicaci|standort|عنوان|مكان|موقع|اين/],
	['Service après-vente', 'Indiquez la marque, le produit et le problème rencontré dans la rubrique SAV. Gardez votre justificatif d’achat.', '/sav', /\bsav\b|apres.vente|defect|panne|garant|broken|after.sale|warrant|kundendienst|kaputt|assistenza|postventa|ضمان|عطل|تلف|البيع/],
	['Carrières', 'Envoyez une candidature spontanée avec un lien vers votre CV ou votre portfolio.', '/carrieres', /carri|job|emplo|stage|recrut|bewerb|arbeit|karriere|trabaj|lavor|career|\bcv\b|وظيف|توظيف|عمل|تدريب/],
	['Marques et produits', 'Nous distribuons les collections de nos 13 marques partenaires dans tout le Maroc.', '/marques', /marqu|brand|marken|marchi|marca|produ[itc]|علام|مارك|منتج/],
	['Nos services', 'Notre bureau de design vous accompagne du premier plan au choix du mobilier, des matières et des luminaires.', '/services', /design|service|amenag|decor|einricht|projet|proyect|progett|projekt|project|تصميم|خدمات|مشروع/],
	['Contact', 'Pour connaître le prix, le délai ou les conditions de livraison, précisez le produit et votre ville à notre équipe.', '/contact', /prix|tarif|cout|devis|budget|livr|delai|price|cost|delivery|quote|preis|liefer|angebot|prezzo|preventivo|consegna|precio|envio|presupuesto|سعر|ثمن|تكلفة|توصيل|تسليم/],
	['Nous contacter', 'Écrivez-nous à contact@casadilusso.ma ou utilisez le formulaire de contact.', '/contact', /contact|telephone|mail|phone|kontakt|contatt|telefono|هاتف|تواصل|اتصال/],
	['Catalogues', 'Découvrez les univers de nos marques avec notre équipe. Les catalogues et les documentations sont transmis selon votre sélection.', '/catalogues', /catalo|katalog|كتالوج/],
	['Politique de l’entreprise', 'Nos engagements, de la sélection des pièces au suivi de votre commande.', '/politique', /politique|polic[yia]|politica|richtlinien|سياسة/],
	['Questions fréquentes', faq[2].answer, '/faq', /commande|ord(er|ine)|bestell|pedido|طلبية/],
	['Contact', faq.at(-1)!.answer, '/contact', /rendez|appointment|termin|appuntamento|cita|موعد/],
] as const;
const topicOrder = [1, 2, 3, 6, 8, 9, 11, 0, 7, 10, 4, 5] as const;
const greeting = 'Bonjour, comment puis-je vous aider ?';

function Icon({ kind }: { kind: 'chat' | 'close' | 'send' | 'search' }) {
	return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor"
		strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round">
		{kind === 'chat' && <><path d="M21 11c0 5-4 9-9 9-1.5 0-3-.3-4.4-1L2 21l1.8-5.6A9 9 0 1 1 21 11Z" /><path d="M7.5 10h9m-9 4h5" /></>}
		{kind === 'close' && <path d="M4 4l16 16M4 20L20 4" />}
		{kind === 'send' && <path d="M2 12h20m-8-8 8 8-8 8" />}
		{kind === 'search' && <><circle cx="10" cy="10" r="7.5" /><path d="M15.4 15.4L22 22" /></>}
	</svg>;
}

type Message = { text: string; user?: boolean; href?: string; label?: string };

export function VisitorTools({ language }: { language: Language }) {
	const search = useRef<HTMLDialogElement>(null);
	const chat = useRef<HTMLDialogElement>(null);
	const log = useRef<HTMLDivElement>(null);
	const question = useRef<HTMLInputElement>(null);
	const searchRequest = useRef<Promise<SearchEntry[]> | null>(null);
	const [entries, setEntries] = useState<SearchEntry[]>([]);
	const [query, setQuery] = useState('');
	const [searching, setSearching] = useState(false);
	const [messages, setMessages] = useState<Message[]>([]);
	const matches = useMemo(() => findPages(entries, query), [entries, query]);
	const t = (text: string) => translate(language, text);

	function loadSearch() {
		searchRequest.current ??= fetch('/api/studio-search/' + language)
			.then((res) => { if (!res.ok) throw new Error(); return res.json() as Promise<SearchEntry[]>; })
			.catch(() => { searchRequest.current = null; return []; });
		return searchRequest.current;
	}

	useEffect(() => {
		const button = document.getElementById('find');
		const open = () => {
			search.current?.showModal();
			setSearching(true);
			loadSearch().then((index) => { setEntries(index); setSearching(false); });
		};
		button?.addEventListener('click', open);
		return () => button?.removeEventListener('click', open);
		// The page keys this component by path and language.
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [language]);

	useEffect(() => {
		if (log.current) log.current.scrollTop = log.current.scrollHeight;
	}, [messages]);

	async function answer(input: string, choice?: number) {
		const value = normalizeSearch(input);
		const topic = choice === undefined ? topicOrder.map((index) => topics[index]).find((item) => item[3].test(value)) : topics[choice];
		const brand = houses.find((house) => (' ' + value.replace(/[?!،.,؟]/g, ' ') + ' ').includes(' ' + normalizeSearch(house.name) + ' ')
			|| (house.key === 'iris' && value.includes('iris')));
		const request: Message = { text: input, user: true };
		setMessages((previous) => [...previous, request]);
		if (question.current) { question.current.value = ''; question.current.focus(); }
		let reply: Message;

		if (/newsletter|abonn|inscri|subscribe|boletin|iscriv|اشتراك|نشرة/.test(value)) {
			reply = { text: t('Les nouvelles de') + ' Casa Di Lusso · ' + t('Je souhaite recevoir les actualités, nouveautés et offres de Casa Di Lusso.'), href: '#newsletter', label: t('Newsletter') };
		} else if (choice === undefined && brand && (!topic || topic === topics[4])) {
			reply = { text: brand.name + ' · ' + t(universes[houses.indexOf(brand)][1]), href: brandPath(brand.name), label: t('Découvrir ' + brand.name) };
		} else if (topic) {
			reply = { text: t(topic[1]), href: topic[2], label: t(topic[0]) };
		} else if (/^(bonjour|bonsoir|salut|hi|hello|hola|ciao|hallo|مرحبا|سلام)\b/.test(value)) {
			reply = { text: t(greeting) };
		} else {
			const [result] = findPages(await loadSearch(), input);
			reply = result ? { text: result.summary, href: result.path, label: result.title }
				: { text: t('Je n’ai pas trouvé de réponse précise. Notre équipe peut vous renseigner.'), href: '/contact', label: t('Contact') };
		}
		setMessages((previous) => {
			const position = previous.indexOf(request);
			return [...previous.slice(0, position + 1), reply, ...previous.slice(position + 1)];
		});
	}

	function backdrop(event: MouseEvent<HTMLDialogElement>) {
		if (event.target !== event.currentTarget) return;
		const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect();
		if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) event.currentTarget.close();
	}

	function ask(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const value = question.current?.value.trim();
		if (value) void answer(value);
	}

	return <>
		<button id="chat" type="button" aria-haspopup="dialog" aria-label={t('Assistant Casa Di Lusso')} title={t('Assistant Casa Di Lusso')}
			onClick={() => { chat.current?.showModal(); question.current?.focus(); }}><Icon kind="chat" /></button>
		<dialog ref={search} className="visitor find-panel" aria-label={t('Rechercher')} onClick={backdrop}>
			<div className="dialog-head"><h2>{t('Rechercher')}</h2><button type="button" aria-label={t('Fermer')} onClick={() => search.current?.close()}><Icon kind="close" /></button></div>
			<label className="query"><Icon kind="search" /><input type="search" autoFocus maxLength={120} dir="auto" value={query}
				aria-label={t('Rechercher')} placeholder={t('Rechercher sur le site')} onChange={(event) => setQuery(event.target.value)}
				onKeyDown={(event) => {
					if (event.key === 'Enter') search.current?.querySelector<HTMLAnchorElement>('.matches a')?.click();
				}} /></label>
			<div className="matches" aria-live="polite">
				{query.trim() ? searching ? <p>{t('Recherche en cours…')}</p> : matches.length ? matches.slice(0, 20).map(({ path, title, summary }) => (
					<Link key={path} href={localizedPath(language, path) + '?recherche=' + encodeURIComponent(query.trim())} onClick={() => search.current?.close()}><span>{title} ↗</span><small>{summary}</small></Link>
				)) : <p>{t('Aucun résultat. Essayez un autre mot.')}</p>
				: suggestions.map(([path, title]) => <Link key={path} href={localizedPath(language, path)} onClick={() => search.current?.close()}><span>{t(title)} ↗</span></Link>)}
			</div>
		</dialog>
		<dialog ref={chat} className="visitor chat-panel" aria-label={t('Assistant Casa Di Lusso')} onClick={backdrop}>
			<div className="dialog-head"><h2>{t('Assistant Casa Di Lusso')}</h2><button type="button" aria-label={t('Fermer')} onClick={() => chat.current?.close()}><Icon kind="close" /></button></div>
			<div ref={log} className="messages" role="log" aria-live="polite">
				<p>{t(greeting)}</p>
				<div className="quick">{[0, 1, 4, 2, 3].map((index) => <button key={index} type="button" onClick={() => void answer(t(topics[index][0]), index)}>{t(topics[index][0])}</button>)}</div>
				{messages.map(({ text, user, href, label }, i) => <p key={i} className={user ? 'user' : undefined} dir="auto">
					{text}
					{href && <><br />{href.startsWith('/') || href.startsWith('#') ?
						<Link onClick={() => chat.current?.close()} className="text-link" href={href.startsWith('/') ? localizedPath(language, href) : href}>{label} ↗</Link>
						: <a className="text-link" href={href} target="_blank" rel="noopener noreferrer">{label} ↗</a>}</>}
				</p>)}
			</div>
			<form className="ask" onSubmit={ask}>
				<input ref={question} required dir="auto" maxLength={350} aria-label={t('Votre question')} placeholder={t('Votre question')} />
				<button type="submit" aria-label={t('Envoyer')}><Icon kind="send" /></button>
			</form>
		</dialog>
	</>;
}
