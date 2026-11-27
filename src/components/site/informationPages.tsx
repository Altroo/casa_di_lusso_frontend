import type { SiteContent } from '@/types/websiteTypes';
import { PDF_PATH } from '@/data/rawData';
import { faqGroups, portfolioIntro, projects, type PortfolioProject } from '@/data/editorialContent';
import copy from '@/data/figmaPageCopy.json';
import { privacySections } from '@/data/privacyContent';
import CookiePreferences from './cookiePreferences';
import { informationTitles, type InformationPage } from '@/data/editorialContent';
import { legalNavigation } from './siteFooter';
import {
	Shell,
	PageIntro,
	Media,
	Button,
	CTA,
	Qualities,
	Metrics,
	Partners,
	ServiceCards,
	ProjectCards,
	ContactPanel,
} from './editorial';
import styles from './editorial.module.sass';
import Link from 'next/link';

export default function InformationPageView({ page, content }: { page: InformationPage; content: SiteContent }) {
	const { settings } = content;
	const intro =
		page === 'a-propos' || page === 'services'
			? 'Nous concevons des espaces et des expériences uniques alliant design, élégance et excellence sur mesure.'
			: page === 'portfolio'
				? portfolioIntro
				: page === 'faq'
					? 'Retrouvez les réponses aux questions les plus fréquentes concernant nos délais, nos zones d’intervention, notre processus de commande et les garanties proposées.'
					: page === 'contact'
						? settings.project_title
						: page === 'catalogues'
							? settings.partners_outro
							: undefined;
	const legal = ['mentions-legales', 'cgv', 'confidentialite', 'cookies'].includes(page);
	return (
		<Shell settings={settings} activePath={`/${page}`}>
			<PageIntro
				title={informationTitles[page]}
				eyebrow={
					legal
						? 'Informations'
						: page === 'portfolio'
							? 'Portfolio'
							: page === 'services'
								? 'Notre savoir-faire'
								: 'Casa di Lusso'
				}
				intro={intro}
			/>
			{page === 'a-propos' && (
				<>
					<div className={styles.wrap}>
						<Media photo="showroom-wide" alt="Le showroom Casa di Lusso à Tanger" wide preload />
					</div>
					<section className={`${styles.wrap} ${styles.section} ${styles.twoColumns}`}>
						<h2>L’exception au quotidien</h2>
						<div className={styles.copy}>
							{settings.about_text
								.split(/\n+/)
								.filter(Boolean)
								.map((paragraph) => (
									<p className={styles.muted} key={paragraph}>
										{paragraph}
									</p>
								))}
						</div>
					</section>
					<Qualities values={content.values} />
					<Metrics metrics={content.metrics} />
					<Partners settings={settings} deltaLight />
				</>
			)}
			{page === 'services' && (
				<section className={`${styles.wrap} ${styles.section} ${styles.flushTop}`}>
					<ServiceCards headingLevel="h2" />
				</section>
			)}
			{page === 'portfolio' && (
				<section className={`${styles.wrap} ${styles.section} ${styles.flushTop}`}>
					<ProjectCards headingLevel="h2" />
				</section>
			)}
			{page === 'contact' && (
				<section className={`${styles.wrap} ${styles.section} ${styles.flushTop}`}>
					<ContactPanel settings={settings} />
				</section>
			)}
			{page === 'faq' && (
				<div className={`${styles.wrap} ${styles.sidebarLayout}`}>
					<aside>
						<p className={styles.eyebrow}>Les rubriques</p>
						<nav aria-label="Rubriques de la FAQ">
							{faqGroups.map(({ id, title }) => (
								<a key={id} href={`#${id}`}>
									{title}
								</a>
							))}
						</nav>
					</aside>
					<div>
						{faqGroups.map((group, groupIndex) => (
							<section id={group.id} key={group.id}>
								<h2>{group.title.toLocaleUpperCase('fr')}</h2>
								<p className={`${styles.muted} ${styles.faqIntro}`}>{group.intro}</p>
								{group.questions.map(({ question, answer }, index) => (
									<details key={question} open={groupIndex === 0 && index === 0}>
										<summary>{question}</summary>
										{answer ? <p>{answer}</p> : <div className={styles.emptyAnswer} />}
									</details>
								))}
							</section>
						))}
					</div>
				</div>
			)}
			{page === 'catalogues' && (
				<section className={`${styles.wrap} ${styles.section} ${styles.twoColumns} ${styles.flushTop}`}>
					{[
						{ title: 'Mobilier & aménagement', text: 'Une vue d’ensemble des univers du showroom.' },
						{ title: 'Matières & surfaces', text: 'La sélection de céramiques et de surfaces Casa di Lusso.' },
					].map(({ title, text }, index) => (
						<article className={styles.catalogueCard} key={title}>
							<Media photo="" />
							<div>
								<p className={styles.eyebrow}>Casa di Lusso</p>
								<h2>{title}</h2>
								<p>{text}</p>
								<Button href={index === 0 ? '/catalogue' : '/contact'} text>
									{index === 0 ? 'Consulter le catalogue' : 'Demander le catalogue'}
								</Button>
								{index === 0 && (
									<div>
										<a href={settings.catalog_url || PDF_PATH} className={styles.textLink} download>
											Télécharger le PDF
										</a>
									</div>
								)}
							</div>
						</article>
					))}
				</section>
			)}
			{legal && (
				<div className={`${styles.wrap} ${styles.sidebarLayout}`}>
					<aside>
						<p className={styles.eyebrow}>Informations</p>
						<nav aria-label="Informations légales">
							{legalNavigation.map(([href, title]) => (
								<Link href={href} key={href} aria-current={href === `/${page}` ? 'page' : undefined}>
									{title}
								</Link>
							))}
						</nav>
					</aside>
					<div>
						{page === 'confidentialite' ? (
							privacySections.map(({ title, paragraphs, items }) => (
								<section key={title}>
									<h2>{title}</h2>
									{paragraphs.map((text) => (
										<p key={text}>{text}</p>
									))}
									{items && (
										<ul>
											{items.map((text) => (
												<li key={text}>{text}</li>
											))}
										</ul>
									)}
								</section>
							))
						) : page === 'cookies' ? (
							<>
								<section>
									<h2>Comprendre les cookies</h2>
									<p>
										Ce site utilise le stockage local pour mémoriser vos préférences. Les vidéos YouTube, lorsqu’elles
										sont proposées, sont chargées uniquement lorsque vous choisissez de les lire. Aucun outil de mesure
										d’audience ni service publicitaire n’est installé sur ce site.
									</p>
								</section>
								<section>
									<h2>Vos préférences</h2>
									<p>Les préférences sont enregistrées dans ce navigateur.</p>
									<CookiePreferences />
								</section>
							</>
						) : page === 'cgv' ? (
							copy.terms.headings.map((title, index) => (
								<section key={title}>
									<h2>{title}</h2>
									<p>{copy.terms.paragraphs[index]}</p>
								</section>
							))
						) : (
							<>
								<section>
									<h2>{copy.legal.headings[0]}</h2>
									<p>{copy.legal.paragraphs[0]}</p>
									<p>{copy.legal.paragraphs[1]}</p>
								</section>
								<section>
									<h2>{copy.legal.headings[1]}</h2>
									<p>{settings.address}</p>
									<a className={styles.textLink} href={`mailto:${settings.email}`}>
										{settings.email}
									</a>
								</section>
								<section>
									<h2>{copy.legal.headings[2]}</h2>
									<p>{copy.legal.paragraphs[3]}</p>
								</section>
								<section>
									<h2>{copy.legal.headings[3]}</h2>
								</section>
								<section>
									<h2>{copy.legal.headings[4]}</h2>
									<p>{copy.legal.paragraphs[5]}</p>
									<Link href="/confidentialite" className={styles.textLink}>
										{copy.legal.paragraphs[6]}
									</Link>
								</section>
							</>
						)}
					</div>
				</div>
			)}
			{!legal && page !== 'contact' && <CTA />}
		</Shell>
	);
}

export function ProjectPage({ project, content }: { project: PortfolioProject; content: SiteContent }) {
	const nextProject = projects[Number(project.number)];
	return (
		<Shell settings={content.settings} activePath="/portfolio">
			<PageIntro
				project
				title={project.title || 'Portfolio'}
				titleLines={project.title ? ['Luxury kitchen', `3D Render ${project.number}`] : undefined}
				eyebrow={`Portfolio · ${project.number}`}
				parent={{ href: '/portfolio', title: 'Portfolio' }}
			/>
			<div className={styles.wrap}>
				<Media
					photo={project.heroPhoto}
					mobilePhoto={project.number === '02' ? 'project-02-hero-mobile' : undefined}
					alt={project.title}
					wide
					preload
				/>
				<dl className={styles.metadata}>
					{[
						['Projet', project.title],
						['Lieu', project.location],
						['Style', project.style],
					].map(([label, value]) => (
						<div key={label}>
							<dt>{label}</dt>
							<dd>{value}</dd>
						</div>
					))}
				</dl>
				<div className={styles.twoColumns}>
					{(project.gallery.length ? project.gallery : ['', '']).map((photo, index) => (
						<Media
							gallery
							crop={photo === 'project-02' ? 'project-02-gallery' : undefined}
							photo={photo}
							alt={photo ? `${project.title} · Détail ${index + 1}` : ''}
							key={index}
						/>
					))}
				</div>
				<nav className={styles.projectNav} aria-label="Navigation des projets">
					<Button
						href={Number(project.number) > 1 ? `/portfolio/${projects[Number(project.number) - 2].slug}` : '/portfolio'}
						text
					>
						{Number(project.number) > 1 ? 'Projet précédent' : 'Tous les projets'}
					</Button>
					<Button href={nextProject ? `/portfolio/${nextProject.slug}` : '/portfolio'} text>
						{nextProject ? 'Projet suivant' : 'Tous les projets'}
					</Button>
				</nav>
			</div>
			<CTA />
		</Shell>
	);
}
