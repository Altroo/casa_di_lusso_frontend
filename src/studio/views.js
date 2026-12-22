import legalContent from './legal.json';
import {
	brandPath,
	finishes,
	houses,
	languages,
	legalNames,
	nav,
	partners,
	posts,
	projects,
	services,
	slides,
	testimonials,
	universes,
} from './content';
import { asset } from './localization';

/** @param {string} current @param {keyof typeof languages} lang */
export function studioViews(current, lang) {
	const e = (s) =>
		String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
	const link = (path, label, cls = 'link') =>
		`<a class="${cls}" href="${path}">${e(label)}${cls === 'link' ? ' <i>↗</i>' : ''}</a>`;
	const img = (file, alt, cls = '') =>
		`<img class="${cls}" data-asset="${file}" src="${asset(file)}" alt="${e(alt)}" loading="lazy" decoding="async">`;
	const brand = (white = false) =>
		`<a class="brand" href="/" aria-label="Casa Di Lusso, accueil"><img data-asset="logo_${white ? 'white' : 'charcoal'}.svg" src="${asset(white ? 'logo_white.svg' : 'logo_charcoal.svg')}" alt="" width="55" height="52"><span>CASA DI LUSSO</span></a>`;
	const wordmark = () =>
		`<a class="wordmark" href="/" aria-label="Casa Di Lusso, accueil"><img data-asset="wordmark.webp" src="${asset('wordmark.webp')}" alt="Casa Di Lusso" width="977" height="92"></a>`;
	const header = (over = false) =>
		`${ribbon()}<header class="site-header ${over ? 'over-hero' : ''}" data-export="Header">${wordmark()}<nav class="main-nav" aria-label="Navigation principale">${nav.map(([p, l]) => `<a href="${p}" ${p === current ? 'aria-current="page"' : ''}>${l}</a>`).join('')}</nav>${toolsBar()}</header>`;
	const footer = () =>
		`${newsletter()}<footer class="site-footer" data-export="Footer"><div class="footer-main"><div>${brand(true)}<p>Vente et distribution dans tout le Maroc.<br>Bureau de design intérieur.</p></div><nav class="footer-links" aria-label="Explorer">${nav.map(([p, l]) => link(p, l, 'text-link')).join('')}</nav><div class="footer-links"><a class="text-link" href="mailto:contact@casadilusso.ma">contact@casadilusso.ma</a><p>Route N1, Rond-point Al Moustakbal<br>90000 Tanger, Maroc</p>${link('/catalogues', 'Catalogues', 'text-link')}${link('/faq', 'Questions fréquentes', 'text-link')}${aux()}${social()}</div></div><div class="footer-bottom"><p>© Casa Di Lusso ${new Date().getFullYear()}</p><nav class="footer-legal" aria-label="Informations légales">${Object.entries(
			legalNames,
		)
			.map(([p, l]) => link(p, l, 'text-link'))
			.join('')}</nav></div></footer>`;
	const callout = () =>
		`<section class="contact-callout" data-export="Contact CTA"><div class="topline"><h2 class="reveal">Parlons de votre projet</h2><p>Une sélection de produits, un intérieur à imaginer ou une visite au showroom.</p></div>${link('/contact', 'Nous contacter')}</section>`;
	const pageTop = (tag, title, sub = '') =>
		`<section class="page-top" data-export="Page introduction"><p class="caps">${tag}</p><h1>${title}</h1>${sub ? `<div class="sub"><p>${sub}</p></div>` : ''}</section>`;
	const cover = (file, alt) => `<figure class="page-cover" data-export="Page image">${img(file, alt)}</figure>`;

	const official = (m, short = false) =>
		`<a href="${m.site}" target="_blank" rel="noopener noreferrer" class="link official" aria-label="Site officiel de ${m.name}, nouvel onglet">${short ? 'Site' : 'Site officiel'} <i aria-hidden="true">↗</i></a>`;
	const mark = (m) => img(m.logo, m.name, 'house-logo mark-' + m.key);
	const brandGrid = () =>
		`<div class="brands-grid">${houses.map((m, i) => `<div class="brand-cell" data-house="${m.key}"><a class="house-main" href="${brandPath(m.name)}" aria-label="Découvrir ${m.name}"><span class="mark-space">${mark(m)}</span><p>${partners[i][1]}</p></a>${official(m, true)}</div>`).join('')}<div class="brand-cell last"><p>Une sélection de 13 marques partenaires.<br>Une distribution à l’échelle nationale.</p></div></div>`;

	const notes = (i) => {
		const f = finishes[i];
		return `<div class="folio-top"><span>Le bureau de design</span><span>0${i + 1} / 04</span></div>
 <div class="folio-copy"><h3>${f.title}</h3><p>${f.text}</p><div class="short-rule"></div><h3>${f.detail}</h3><p>${f.note}</p></div>
 <div class="folio-foot">${link('/services/' + services[i].slug, 'Découvrir le service')}</div>`;
	};
	const expertise = (index = 0) => `<section class="materials" data-export="Matières et savoir-faire" aria-label="Nos services">
 <div class="samples">
  ${img(finishes[index].image, 'Gros plan sur la surface ' + finishes[index].credit, 'sample-image')}
  <div class="tint"></div>
  <h2 class="folio-top">Nos services</h2>
  <div class="collection" role="group" aria-label="Choisir un service">
  ${finishes.map((f, i) => `<button type="button" data-sample="${i}" aria-pressed="${i === index}" aria-controls="finish-note"><span class="index">0${i + 1}.</span><span>${f.tab[0]} <em class="accent">${f.tab[1]}</em></span></button>`).join('')}
  </div>
  <div class="folio-foot finish-credit">${finishes[index].credit}</div>
 </div>
 <div class="finish-note" id="finish-note" aria-live="polite" style="background:${finishes[index].tone}">${notes(index)}</div></section>`;

	const quote = (i) => {
		const [who, first, end] = testimonials[i];
		return `<p class="byline">${who}</p><blockquote>« ${first} <em class="accent">${end} »</em></blockquote>`;
	};
	const reviews =
		(index = 0) => `<section class="reviews" data-export="Paroles de clients" aria-label="Avis clients" aria-roledescription="carrousel">
 <div class="folio-top"><h2>Paroles de clients</h2><span class="review-index">0${index + 1} / 04</span></div>
 <div class="words" aria-live="polite" aria-atomic="true">${quote(index)}</div>
 <div class="opinion-controls" dir="ltr"><button type="button" data-move="-1" aria-label="Avis précédent"></button><button type="button" data-move="1" aria-label="Avis suivant"></button></div>
 </section>`;

	const journal = () =>
		`<div class="journal-grid">${posts.map((p) => `<article class="journal-card"><a href="/blog/${p.slug}">${img(p.image, p.title)}<p class="caps">${p.category} · Journal</p><h3>${p.title}</h3></a>${link('/blog/' + p.slug, 'Lire l’article')}</article>`).join('')}</div>`;

	function signature(i) {
		const m = houses[i],
			[name, cat] = partners[i],
			[products, body] = universes[i],
			next = partners[(i + 1) % 13];
		return `<section class="house-top" data-export="Marque partenaire · ${name}">
 <div class="house-info"><div class="house-line"><a href="/marques">Les 13 marques</a><span>${String(i + 1).padStart(2, '0')} / 13</span></div>
 <h1 aria-label="${name}">${mark(m)}</h1><div class="house-line"><p>${cat}</p>${official(m)}</div></div>
 <figure class="${m.key === 'albed' ? 'duo' : ''}">${img(m.art, m.alt + ' · ' + name)}${m.key === 'albed' ? img('collection-albed-detail.jpg', m.alt) : ''}</figure></section>
 <section class="section compact profile" data-export="Sélection de produits"><div class="intro-grid"><h2>${products}</h2><div class="intro-copy"><p class="lead">${body}</p><p>Casa Di Lusso commercialise et distribue les produits ${name} dans tout le Maroc. Notre équipe vous renseigne sur les références, les prix et les délais selon votre ville.</p>${link('/contact?marque=' + encodeURIComponent(name), 'Demander une sélection ' + name)}</div></div></section><section class="section dark" data-export="Marque suivante"><div class="brand-intro"><h2>${next[0]}</h2>${link(brandPath(next[0]), 'Marque suivante')}</div></section>`;
	}
	const feature = (p) =>
		`<a class="project-scene" data-export="Étude / ${p.title}" href="/portfolio/${p.id}">${img(p.image, p.title + ' · rendu 3D')}<div class="project-caption"><div><h2>${p.title}</h2><p class="caps">${p.type} &nbsp; / &nbsp; Rendu 3D</p></div><span class="link">Voir le projet <i>↗</i></span></div></a>`;

	function hero() {
		const [file, caption, focus] = slides[0];
		return `<section class="hero" data-export="Accueil / Séquence d’ouverture" aria-label="Intérieurs Casa Di Lusso">
 <img class="front" data-asset="${file}" src="${asset(file)}" alt="${caption}" style="object-position:${focus} center" fetchpriority="high">
 <div class="hero-copy"><h1>Mobilier et design intérieur.<br><em class="accent">Partout au Maroc.</em></h1>
 ${`<div class="hero-controls" dir="ltr">
 <button class="step previous" type="button" aria-label="Vue précédente"><span></span></button><span class="counter" aria-live="off">01 / 04</span><button class="step next" type="button" aria-label="Vue suivante"><span></span></button><button class="play" type="button">Pause</button></div>`}
 </div></section>`;
	}
	function home() {
		return `${hero()}
<section class="portrait" data-export="La maison / Deux métiers"><div class="portrait-copy"><h2 class="reveal">Casa Di Lusso</h2>
<div class="pair reveal"><p>Distribution</p><div><p>Nous commercialisons et distribuons les produits de nos 13 marques partenaires dans tout le Maroc. De la cuisine à l’éclairage, notre équipe vous guide dans le choix des références et des finitions.</p>${link('/marques', 'Marques et produits')}</div></div>
<div class="pair reveal"><p>Bureau de design</p><div><p>Nous concevons et aménageons vos intérieurs. Notre équipe vous accompagne du premier plan au choix du mobilier et des matières.</p>${link('/services', 'Nos services')}</div></div></div><figure>${img('drive1.jpg', 'Étude de chambre, luminaires et coin lecture · rendu 3D')}</figure></section>
<section class="statement" data-export="Transition / Les études"><h2 class="reveal">The exceptional <br><em class="accent">everyday</em></h2></section>
${[projects[0], projects[2], { ...projects[1], image: 'cuisine-00.webp' }].map(feature).join('')}
<section class="project-summary" data-export="Index des études"><p>Études d’aménagement et vues du showroom</p>${link('/portfolio', 'Tous les projets')}</section>
<section class="section" data-export="Distribution / 13 partenaires"><div class="brand-intro"><div><p class="caps eyebrow">Distribution nationale</p><h2 class="reveal">Nos 13 marques</h2></div><p>Choisissez une marque pour explorer ses produits ou demander une sélection à notre équipe.</p></div>${brandGrid()}</section>
${expertise()}
<section class="showroom sand" data-export="Showroom / Tanger"><figure>${img('show-88.jpg', 'Vue de la table du showroom à Tanger')}</figure><div class="showroom-copy"><h2>Le showroom<br><em class="accent">de Tanger</em></h2><p>Observez comment la lumière transforme un tissu, comparez les finitions et composez votre sélection avec notre équipe.</p>${link('/showroom', 'Découvrir le showroom')}</div></section>
<section class="section" data-export="Journal"><h2 class="reveal">Le journal</h2>${journal()}</section>${reviews()}${callout()}`;
	}

	function about() {
		return (
			pageTop(
				'La maison',
				'La maison Casa Di Lusso',
				'Casa Di Lusso distribue les produits de 13 marques dans tout le Maroc et accompagne vos projets grâce à son bureau de design intérieur.',
			) +
			cover('showroom-wide.jpg', 'Vue intérieure du showroom Casa Di Lusso') +
			`<section class="section"><div class="intro-grid"><h2>Une sélection.<br><em class="accent">Une vision d’ensemble.</em></h2><div class="intro-copy"><p class="lead">Casa Di Lusso relie les produits, les matières et les espaces.</p><p class="muted">Nous commercialisons et distribuons les produits de nos 13 marques partenaires à l’échelle nationale. En parallèle, notre bureau de design intérieur conçoit, aménage et accompagne les clients dans leurs projets.</p><p class="muted">Le showroom de Tanger ouvrira prochainement. Inscrivez-vous à la newsletter pour suivre nos actualités.</p></div></div></section><section class="section dark"><div class="intro-grid"><div><p class="caps eyebrow">Distribution nationale</p><h2>Les marques.<br><em class="accent">Partout au Maroc.</em></h2></div><div class="intro-copy"><p class="lead">Mobilier, cuisines, éclairage, bains, bien-être et surfaces.</p><p>Notre sélection réunit 13 marques partenaires. Nous précisons avec vous les références, les configurations et les modalités de commande adaptées à votre projet.</p>${link('/marques', 'Explorer les marques')}</div></div></section>${expertise()}<section class="section"><div class="split-image"><figure>${img('showroom-detail.jpg', 'Détail de la composition du showroom')}</figure><div><p class="caps eyebrow">Le sens de l’accompagnement</p><h2>Chaque choix<br>a sa place.</h2><p class="muted">De la première intention aux choix de produits, nous vous aidons à construire une lecture cohérente de votre intérieur.</p>${link('/contact', 'Rencontrons-nous')}</div></div></section>${callout()}`
		);
	}
	function servicesPage() {
		return (
			pageTop(
				'Nos expertises',
				'De l’intention<br><em class="accent">à l’espace.</em>',
				'Notre bureau de design intérieur conçoit et aménage. Notre activité de distribution vous ouvre les univers de nos marques partenaires.',
			) +
			cover('living.jpg', 'Rendu 3D : composition d’un espace de vie') +
			expertise() +
			`<section class="section dark"><div class="intro-grid"><div><p class="caps eyebrow">Distribution nationale</p><h2>Les produits.<br>La sélection juste.</h2></div><div class="intro-copy"><p class="lead">La commercialisation et la distribution des produits de nos marques partenaires, à l’échelle nationale.</p><p>Une sélection de 13 marques couvre les univers du mobilier, des cuisines, de la lumière, des bains, du bien-être et des surfaces.</p>${link('/marques', 'Découvrir les marques')}</div></div></section>${callout()}`
		);
	}
	function servicePage(s) {
		return (
			pageTop('Bureau de design intérieur', s.name, s.short) +
			cover(s.image, s.name + ' · visuel Casa Di Lusso') +
			`<section class="section"><div class="intro-grid"><h2>${s.title}</h2><div class="intro-copy"><p class="lead">${s.body}</p>${link('/contact?objet=' + encodeURIComponent(s.name), 'Échanger sur votre projet')}</div></div><div class="process-list">${s.items.map(([h, p]) => `<div class="process-item"><h3>${h}</h3><p class="muted">${p}</p></div>`).join('')}</div></section><section class="section dark"><div class="intro-grid"><h2>Les matières.<br>Les bonnes connexions.</h2><div class="intro-copy"><p class="lead">Les choix de produits prolongent la conception.</p><p>Notre activité de distribution et notre bureau de design intérieur dialoguent pour relier votre projet aux univers de nos marques partenaires.</p>${link('/marques', 'Explorer la sélection')}</div></div></section>${callout()}`
		);
	}
	function portfolio() {
		return (
			pageTop(
				'Projets & showroom',
				'Études et showroom',
				'Une sélection de rendus 3D et de vues du showroom Casa Di Lusso. Un regard sur les volumes, les usages et les matières.',
			) +
			`<section class="section compact"><div class="filter-bar" role="group" aria-label="Filtrer les projets">${['Tous', 'Chambres', 'Cuisines', 'Espaces de vie', 'Showroom'].map((f, i) => `<button data-filter="${f}" aria-pressed="${!i}">${f}</button>`).join('')}</div><div class="portfolio-grid">${projects.map((p) => `<a class="portfolio-card" data-type="${p.type}" href="/portfolio/${p.id}"><figure>${img(p.image, p.title + ' · ' + (p.type === 'Showroom' ? 'Vue du showroom' : 'Rendu 3D'))}</figure><h2>${p.title}</h2><p class="caps">${p.type} · ${p.type === 'Showroom' ? 'Vue du showroom' : 'Étude & rendu 3D'}</p></a>`).join('')}</div></section>${callout()}`
		);
	}
	function projectPage(p) {
		return (
			pageTop(p.type + ' · ' + (p.type === 'Showroom' ? 'Vue du showroom' : 'Étude & rendu 3D'), p.title) +
			cover(p.image, p.title) +
			`<section class="section"><div class="project-info"><dl class="meta"><div><dt>Univers</dt><dd>${p.type}</dd></div><div><dt>Nature du visuel</dt><dd>${p.type === 'Showroom' ? 'Vue du showroom Casa Di Lusso' : 'Étude · rendu 3D'}</dd></div></dl><div><h2>Une intention, dans l’espace.</h2><p class="lead">${p.description}</p><p class="muted" style="margin-top:25px">${p.type === 'Showroom' ? 'Découvrez ces univers avec notre équipe au showroom.' : 'Étude du bureau de design intérieur Casa Di Lusso. Les images sont des rendus 3D.'}</p></div></div></section><section class="project-gallery" data-export="Galerie de projet">${[...new Set([p.image, p.second, ...(p.extras || [])])].map((im, i) => `<div><button data-view="${im}" data-caption="${e(p.title)}" aria-label="Agrandir la vue ${i + 1}">${img(im, p.title + ' · vue ' + (i + 1))}</button><p>${p.type === 'Showroom' ? 'Showroom de Tanger' : 'Rendu 3D'} · ${p.title} / 0${i + 1}</p></div>`).join('')}</section><section class="section compact"><div class="brand-intro"><h2>Continuer la découverte.</h2>${link('/portfolio/' + projects[(projects.indexOf(p) + 1) % projects.length].id, projects[(projects.indexOf(p) + 1) % projects.length].title)}</div></section>${callout()}`
		);
	}
	function brands() {
		return (
			pageTop(
				'13 marques partenaires',
				'Marques et produits',
				'Nous commercialisons et distribuons les produits de nos marques partenaires partout au Maroc.',
			) +
			`<figure class="brand-wall" data-export="Mur des 13 marques">${img('all-brands-cdl.webp', 'Le mur des treize marques partenaires au showroom Casa Di Lusso')}</figure>` +
			`<section class="section"><div class="brand-intro"><h2>La richesse<br><em class="accent">des savoir-faire.</em></h2><p class="muted">Notre équipe vous accompagne dans le choix des références et des configurations. Les disponibilités et les conditions de commande sont confirmées selon votre sélection.</p></div>${brandGrid()}</section>${callout()}`
		);
	}
	function showroom() {
		return (
			pageTop(
				'Le showroom · Tanger',
				'Voir. Toucher.<br><em class="accent">Imaginer.</em>',
				'Le showroom de Tanger ouvrira prochainement. Inscrivez-vous à la newsletter pour suivre nos actualités.',
			) +
			cover('show-67.jpg', 'Console et suspensions du showroom Casa Di Lusso') +
			`<section class="section"><div class="split-image"><figure>${img('show-92.jpg', 'Vue en plongée sur le salon du showroom')}</figure><div><p class="caps eyebrow">Une expérience de la matière</p><h2>Les idées deviennent<br>plus concrètes.</h2><p class="muted">Prenez le temps de découvrir les matières, les finitions, le mobilier et la lumière dans leur relation à l’espace. Notre équipe vous présente les univers de nos marques partenaires et échange avec vous sur votre projet.</p>${link('/contact?objet=Ouverture%20du%20showroom', 'Contacter l’équipe')}</div></div></section>` +
			`<section class="project-gallery" data-export="Détails du showroom">${[
				['show-31.jpg', 'Verre et pierre'],
				['show-32.jpg', 'Textures du salon'],
				['show-89.jpg', 'Le salon en double hauteur'],
				['show-88.jpg', 'La salle à manger'],
			]
				.map(
					([f, c]) =>
						`<div><button data-view="${f}" data-caption="${c}" aria-label="Agrandir · ${c}">${img(f, c)}</button><p>Showroom de Tanger · ${c}</p></div>`,
				)
				.join('')}</section>` +
			cover('showroom-exterior.jpg', 'Vue extérieure du showroom Casa Di Lusso à Tanger') +
			`<section class="section"><div class="intro-grid"><div><p class="caps eyebrow">Nous retrouver</p><h2>Casa Di Lusso.<br>Tanger.</h2></div><div class="intro-copy"><p class="lead">Route N1, Rond-point Al Moustakbal<br>90000 Tanger, Maroc</p><p class="muted">Avant votre visite, contactez notre équipe pour confirmer la date d’ouverture.</p><a class="link" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=35.7330278%2C-5.8706667&travelmode=driving">Préparer mon itinéraire</a></div></div></section>${callout()}`
		);
	}
	function blog() {
		return (
			pageTop(
				'Le journal',
				'L’œil sur les matières.<br><em class="accent">L’esprit dans l’espace.</em>',
				'Lumière, cuisines, surfaces : quelques regards pour nourrir vos choix.',
			) + `<section class="section compact">${journal()}</section>${callout()}`
		);
	}
	function article(p) {
		return (
			pageTop(p.category + ' · Le journal', p.title) +
			cover(p.image, p.title) +
			`<article class="section"><div class="article-body"><h2>Un regard Casa Di Lusso.</h2>${p.body.map((t) => `<p>${t}</p>`).join('')}<p class="muted" style="font-size:13px;margin-top:40px">${p.note}</p><div class="journal-ref">${link(brandPath(houses[p.brandIndex].name), 'Découvrir ' + houses[p.brandIndex].name)} ${official(houses[p.brandIndex])}</div>${link('/contact?objet=' + encodeURIComponent(p.category), 'Échanger avec notre équipe')}</div></article><section class="section compact"><h2>À lire aussi.</h2>${journal()}</section>`
		);
	}
	function faq() {
		return (
			pageTop(
				'À votre écoute',
				'Vos questions.<br>Des réponses claires.',
				'Notre équipe vous accompagne dans la découverte de nos services, de nos marques et de notre showroom.',
			) +
			`<section class="section compact"><div class="faq-list">${legalContent.FAQ.flatMap((g) => g.questions)
				.map((q) => `<details><summary>${q.question}</summary><p>${q.answer}</p></details>`)
				.join('')}</div></section>${callout()}`
		);
	}
	function catalogues() {
		return (
			pageTop(
				'Les collections',
				'Prendre le temps<br>de choisir.',
				'Découvrez les univers de nos marques avec notre équipe. Les catalogues et les documentations sont transmis selon votre sélection.',
			) +
			cover('cuisine-10.webp', 'Rendu 3D Casa Di Lusso : univers cuisine') +
			`<section class="section">${[
				[
					'Mobilier & aménagement',
					'Poliform, Bonaldo, Giessegi et Albed. Mobilier, rangements et compositions pour vos espaces.',
				],
				['Cuisines', 'Arredo3. Des configurations, des matières et des finitions à découvrir.'],
				['Éclairage', 'Bomma et Delta Light. Lumière décorative et éclairage architectural.'],
				['Bains & bien-être', 'Effe, Jacuzzi, Flaminia et Steinberg. Des univers pour le confort et le bien-être.'],
				['Surfaces', 'Ragno et Iris Ceramica Group. Textures et finitions pour vos projets.'],
			]
				.map(
					([h, p]) =>
						`<div class="catalogue-row"><h2>${h}</h2><p>${p}</p>${link('/contact?objet=' + encodeURIComponent('Catalogue ' + h), 'Demander les catalogues')}</div>`,
				)
				.join('')}</section>${callout()}`
		);
	}
	function contact() {
		return (
			pageTop(
				'Contact',
				'Commençons<br><em class="accent">par un échange.</em>',
				'Un produit, une ambiance, un espace à imaginer. Parlez-nous de votre projet.',
			) +
			`<section class="section compact"><div class="contact-layout"><div><h2>Votre projet<br>prend forme ici.</h2><a class="email" href="mailto:contact@casadilusso.ma">contact@casadilusso.ma</a><address>Route N1, Rond-point Al Moustakbal<br>90000 Tanger, Maroc</address><div class="directions">${ext(maps, 'Préparer mon itinéraire <i>↗</i>', 'link')}${social()}</div>${link('/showroom', 'Découvrir le showroom')}${img('showroom-exterior.jpg', 'Extérieur du showroom Casa Di Lusso', 'contact-photo')}</div><form class="contact-form" data-send="contact"><div class="field"><label for="name">Votre nom *</label><input id="name" name="name" maxlength="180" autocomplete="name" required></div><div class="field"><label for="email">Adresse e-mail *</label><input id="email" name="email" type="email" maxlength="254" autocomplete="email" required></div><div class="field"><label for="phone">Téléphone</label><input id="phone" name="phone" type="tel" maxlength="40" autocomplete="tel"></div><div class="field"><label for="city">Ville du projet</label><input id="city" name="city" maxlength="180" autocomplete="address-level2"></div><div class="field full"><label for="subject">Votre demande *</label><select id="subject" name="subject" required><option value="">Choisir un sujet</option><option>Parler de mon projet</option><option>Distribution de produits</option><option>Design intérieur</option><option>Ouverture du showroom</option><option>Autre demande</option></select></div><div class="field full"><label for="message">Quelques mots sur votre projet *</label><textarea id="message" name="message" required minlength="10" maxlength="3000"></textarea></div>${consent()}<div class="form-actions"><button class="button" type="submit">Envoyer ma demande</button></div>${response()}</form></div></section>`
		);
	}
	function legal(path) {
		let blocks =
			path === '/mentions-legales'
				? legalContent.LEGAL_BLOCKS
				: path === '/cgv'
					? legalContent.TERMS_BLOCKS
					: path === '/confidentialite'
						? legalContent.PRIVACY_BLOCKS
						: [
								[
									'Une navigation sans cookies de suivi',
									'<p>Ce site ne dépose aucun cookie publicitaire. La langue choisie est conservée pour la durée de votre session dans cet onglet.</p>',
								],
								[
									'Liens vers des services externes',
									'<p>Les liens vers les réseaux sociaux, Google Maps et votre messagerie ne sont ouverts qu’à votre demande. Les services externes appliquent leur propre politique de confidentialité.</p>',
								],
							];
		return (
			pageTop('Informations', legalNames[path]) +
			`<section class="section compact"><div class="legal-layout"><nav class="legal-toc" aria-label="Sommaire">${blocks.map(([h], i) => `<a href="#legal-${i}">${h}</a>`).join('')}</nav><div>${blocks.map(([h, b], i) => `<section class="legal-block" id="legal-${i}"><h2>${h}</h2>${b}</section>`).join('')}</div></div></section>`
		);
	}
	function notFound() {
		return `<section class="notfound"><p class="caps">Page introuvable</p><h1>Revenir à l’essentiel.</h1>${link('/', 'Retour à l’accueil', 'button')}</section>`;
	}
	function content() {
		if (current === '/sav' || current === '/carrieres') return requestPage(current === '/carrieres');
		if (current === '/politique') return policy();
		const ix = partners.findIndex(([n]) => brandPath(n) === current);
		if (ix !== -1) return signature(ix);
		if (current === '/') return home();
		if (current === '/a-propos') return about();
		if (current === '/services') return servicesPage();
		const s = services.find((s) => current === '/services/' + s.slug);
		if (s) return servicePage(s);
		if (current === '/portfolio') return portfolio();
		const p = projects.find((p) => current === '/portfolio/' + p.id);
		if (p) return projectPage(p);
		if (current === '/marques') return brands();
		if (current === '/showroom') return showroom();
		if (current === '/blog') return blog();
		const b = posts.find((p) => current === '/blog/' + p.slug);
		if (b) return article(b);
		if (current === '/faq') return faq();
		if (current === '/catalogues') return catalogues();
		if (current === '/contact') return contact();
		if (legalNames[current]) return legal(current);
		return notFound();
	}

	const ext = (href, l, c = 'text-link') =>
		`<a class="${c}" href="${e(href)}" rel="noopener noreferrer" target="_blank">${l}</a>`;
	const maps = 'https://www.google.com/maps/dir/?api=1&destination=35.7330278%2C-5.8706667&travelmode=driving';
	const social = () =>
		`<div class="social" dir="ltr" translate="no">${ext('https://www.instagram.com/casadilusso.ma?utm_source=ig_web_button_share_sheet&fqnt=ZDNlZDc0MzIxNw==', 'Instagram')}${ext('https://www.linkedin.com/company/casadilusso/posts/?viewAsMember=true', 'LinkedIn')}${ext('https://www.tiktok.com/@casadilusso.ma?lang=fr', 'TikTok')}</div>`;
	const icons = {
		search: '<circle cx="10" cy="10" r="7.5"/><path d="M15.4 15.4L22 22"/>',
		chat: '<path d="M21 11c0 5-4 9-9 9-1.5 0-3-.3-4.4-1L2 21l1.8-5.6A9 9 0 1 1 21 11Z"/><path d="M7.5 10h9m-9 4h5"/>',
		close: '<path d="M4 4l16 16M4 20L20 4"/>',
		send: '<path d="M2 12h20m-8-8 8 8-8 8"/>',
	};
	const icon = (k) =>
		`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round">${icons[k]}</svg>`;
	const toolsBar =
		() => `<div class="tools"><button id="find" aria-label="Rechercher" aria-haspopup="dialog">${icon('search')}</button>
<label class="language"><span aria-hidden="true" translate="no">${lang.toUpperCase()} ﹀</span><select id="language" aria-label="Langue" translate="no">${Object.entries(
			languages,
		)
			.map(([l, n]) => `<option value="${l}" lang="${l}" ${l === lang ? 'selected' : ''}>${n}</option>`)
			.join('')}</select></label>
<button class="menu-trigger" aria-controls="menu" aria-expanded="false">Menu</button></div>`;
	const ribbon = () =>
		`<a class="ribbon" href="/showroom" aria-label="SHOWROOM COMING SOON" lang="en" dir="ltr" translate="no"><span aria-hidden="true">${'<b>SHOWROOM COMING SOON</b>'.repeat(24)}</span></a>`;
	const aux = () =>
		link('/sav', 'Service après-vente', 'text-link') + link('/politique', 'Politique de l’entreprise', 'text-link');
	const consent = (news = false) =>
		`<label class="check"><input name="consent" type="checkbox" required><span>${news ? 'Je souhaite recevoir les actualités, nouveautés et offres de Casa Di Lusso.' : 'J’accepte que mes informations soient utilisées pour répondre à ma demande.'} <a href="/confidentialite" class="text-link">Confidentialité</a></span></label>`;
	const response = () => `<div class="response" role="status"></div>`;
	const newsletter =
		() => `<section id="newsletter" class="letter" data-export="Newsletter"><div><p class="caps">Newsletter</p><h2>Les nouvelles de <em class="accent" translate="no">Casa Di Lusso</em></h2></div>
<form data-send="newsletter"><div class="subscribe"><input type="email" maxlength="254" name="email" dir="auto" required placeholder="Votre adresse e-mail" aria-label="Votre adresse e-mail" autocomplete="email"><button type="submit"><span>S’inscrire</span> ${icon('send')}</button></div>${consent(true)}
<button type="button" class="unsub text-link">Se désinscrire</button>${response()}</form></section>`;
	const field = (name, label, opt = '', limit = 220) =>
		`<div class="field"><label for="${name}">${label}</label><input id="${name}" name="${name}" maxlength="${limit}" dir="auto" ${opt}></div>`;
	function requestPage(job) {
		const title = job ? 'Carrières' : 'Service après-vente';
		return (
			pageTop(
				title,
				job ? 'Rejoindre <em class="accent">Casa Di Lusso</em>' : 'Service <em class="accent">après-vente</em>',
				job
					? 'Vous aimez le design, la vente ou la relation client ? Présentez-nous votre parcours et le métier qui vous intéresse.'
					: 'Une question sur un produit acheté chez nous ? Décrivez le problème et indiquez la référence de votre commande si vous la connaissez.',
			) +
			`<section class="section compact"><div class="contact-layout"><div><h2>${job ? 'Candidature spontanée' : 'Votre demande'}</h2><p>${job ? 'Vous pouvez ajouter un lien vers votre CV ou votre portfolio.' : 'Gardez votre justificatif d’achat et des photos du produit à portée de main pour la suite de nos échanges.'}</p><a class="email" href="mailto:contact@casadilusso.ma" dir="ltr">contact@casadilusso.ma</a>
 ${img(job ? 'drive1.jpg' : 'cuisine-10.webp', title, 'contact-photo')}</div>
 <form class="contact-form" data-send="${job ? 'careers' : 'sav'}">${field('name', 'Votre nom *', 'required autocomplete="name"', 180)}${field('email', 'Adresse e-mail *', 'type="email" required autocomplete="email"')}
 ${field('subject', job ? 'Métier souhaité *' : 'Marque et produit *', 'required')}${field('reference', job ? 'CV ou portfolio (lien)' : 'Référence de commande', job ? 'type="url" placeholder="https://"' : '')}
 <div class="field full"><label for="message">${job ? 'Votre parcours *' : 'Description du problème *'}</label><textarea dir="auto" id="message" name="message" minlength="10" maxlength="3000" required></textarea></div>
 ${consent()}<div class="form-actions"><button class="button" type="submit">${job ? 'Envoyer ma candidature' : 'Envoyer ma demande'}</button></div>${response()}</form></div></section>`
		);
	}
	function policy() {
		const sections = [
			[
				'Vente et distribution',
				'Casa Di Lusso commercialise les collections de ses treize marques partenaires partout au Maroc. Nous vous aidons à comparer les matériaux, les dimensions et les finitions avant de choisir.',
				'/marques',
				'Marques et produits',
			],
			[
				'Design intérieur',
				'Chaque étude part de vos usages, de vos contraintes et de votre budget. Nous définissons avec vous les espaces à aménager et les étapes de notre accompagnement.',
				'/services',
				'Nos services',
			],
			[
				'Devis et commandes',
				'Nous précisons les références, les prix, les délais et les modalités de livraison dans votre devis ou votre bon de commande. Une demande en ligne ne vaut pas commande.',
				'/cgv',
				'Conditions générales de vente',
			],
			[
				'Suivi des produits',
				'Pour demander de l’aide après un achat, indiquez la marque et le problème rencontré. Notre équipe examine les solutions possibles selon le produit et les conditions de garantie.',
				'/sav',
				'Service après-vente',
			],
			[
				'Respect de vos données',
				'Nous utilisons vos coordonnées pour traiter votre demande. L’inscription à la newsletter est facultative. Vous pouvez vous désinscrire en bas de page ou nous écrire pour toute question sur vos données.',
				'/confidentialite',
				'Confidentialité',
			],
		];
		return (
			pageTop(
				'La maison',
				'Politique de l’entreprise',
				'Nos engagements, de la sélection des pièces au suivi de votre commande.',
			) +
			`<section class="section compact policy">${sections.map(([h, p, u, l], i) => `<article><span>0${1 + i}</span><h2>${h}</h2><div><p>${p}</p>${link(u, l)}</div></article>`).join('')}</section>` +
			callout()
		);
	}
	const menu = () =>
		`<div class="menu-head">${wordmark()}<button type="button" data-close>Fermer</button></div><nav class="menu-links" aria-label="Toutes les pages">${[['/', 'Accueil'], ...nav].map(([p, l]) => link(p, l, '')).join('')}</nav><div class="menu-foot">${aux()}${link('/blog', 'Journal', 'text-link')}${link('/catalogues', 'Catalogues', 'text-link')}${link('/faq', 'Questions fréquentes', 'text-link')}<p>Design intérieur & distribution de marques au Maroc.</p></div>`;
	return { header, footer, content, menu, expertise, reviews, notes, quote };
}
