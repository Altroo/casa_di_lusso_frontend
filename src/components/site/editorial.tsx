import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode, CSSProperties } from 'react';
import type { SiteContent, SiteSettings } from '@/types/websiteTypes';
import { servicePages } from '@/data/services';
import {
	designAsset,
	figmaImageCrops,
	projects,
	servicePhotos,
	serviceSummaries,
	type PortfolioProject,
} from '@/data/editorialContent';
import ContactForm from './contactForm';
import SiteHeader from './siteHeader';
import SiteFooter, { confirmedPhone, SocialLinks } from './siteFooter';
import AnimatedMetricValue from './animatedMetricValue';
import styles from './editorial.module.sass';

export function Arrow({ light = false }: { light?: boolean }) {
	return <Image src={designAsset(light ? 'b976b.svg' : '37ab3.svg')} alt="" width={18} height={18} />;
}
export function Button({
	href = '/contact',
	children = 'Contactez-nous',
	text = false,
}: {
	href?: string;
	children?: ReactNode;
	text?: boolean;
}) {
	return (
		<Link href={href} className={text ? styles.textLink : styles.button}>
			{children}
			<Arrow light={!text} />
		</Link>
	);
}
export function Media({
	photo,
	src,
	alt = '',
	wide = false,
	preload = false,
	crop,
	gallery = false,
	mobilePhoto,
}: {
	photo: string;
	src?: string;
	alt?: string;
	wide?: boolean;
	preload?: boolean;
	crop?: string;
	gallery?: boolean;
	mobilePhoto?: string;
}) {
	const geometry = figmaImageCrops[crop || `${photo}${wide ? '-wide' : ''}`];
	const cropStyle = geometry
		? ({
				'--crop-width': `${(geometry[2] / geometry[0]) * 100}%`,
				'--crop-height': `${(geometry[3] / geometry[1]) * 100}%`,
				'--crop-left': `${(geometry[4] / geometry[0]) * 100}%`,
				'--crop-top': `${(geometry[5] / geometry[1]) * 100}%`,
			} as CSSProperties)
		: undefined;
	return (
		<div
			className={`${styles.media} ${wide ? styles.wideMedia : ''} ${gallery ? styles.galleryMedia : ''} ${!photo && !src ? styles.emptyMedia : ''}`}
			style={cropStyle}
			data-reveal={preload ? undefined : ''}
		>
			{photo || src ? (
				<div className={styles.imageLayer}>
					<picture>
						{mobilePhoto && <source media="(max-width: 640px)" srcSet={designAsset(`${mobilePhoto}.webp`)} />}
						<Image
							src={src || designAsset(`${photo}.webp`)}
							alt={alt}
							fill
							preload={preload && !mobilePhoto}
							loading={preload ? 'eager' : undefined}
							sizes={
								wide ? '(max-width: 1440px) 90vw, 1280px' : '(max-width: 640px) 90vw, (max-width: 1440px) 44vw, 620px'
							}
							quality={75}
						/>
					</picture>
				</div>
			) : (
				<Image src={designAsset('90aae.svg')} alt="" width={28} height={28} />
			)}
		</div>
	);
}
export function Shell({
	settings,
	activePath,
	activeSlug,
	children,
}: {
	settings: SiteSettings;
	activePath?: string;
	activeSlug?: string;
	children: ReactNode;
}) {
	return (
		<>
			<SiteHeader variant="page" activePath={activePath} activeSlug={activeSlug} />
			<main className={styles.page}>{children}</main>
			<SiteFooter settings={settings} />
		</>
	);
}
export function PageIntro({
	title,
	eyebrow = 'Casa di Lusso',
	intro,
	parent,
	project = false,
	compact = false,
	fullTitle = false,
	titleLines,
}: {
	title: string;
	eyebrow?: string;
	intro?: string;
	project?: boolean;
	compact?: boolean;
	fullTitle?: boolean;
	titleLines?: string[];
	parent?: { href: string; title: string };
}) {
	return (
		<div className={styles.wrap}>
			<nav className={styles.breadcrumbs} aria-label="Fil d’Ariane">
				<Link href="/">Accueil</Link>
				<span aria-hidden="true">/</span>
				{parent && (
					<>
						<Link href={parent.href}>{parent.title}</Link>
						<span aria-hidden="true">/</span>
					</>
				)}
				<span aria-current="page">{title}</span>
			</nav>
			<header
				className={`${styles.pageIntro} ${project ? styles.projectIntro : ''} ${compact ? styles.compactTitle : ''} ${fullTitle ? styles.fullTitle : ''}`}
			>
				<div>
					<p className={styles.eyebrow}>{eyebrow}</p>
					<h1>
						{titleLines
							? titleLines.map((line, index) => (
									<span className={styles.titleLine} key={line}>
										{index > 0 && ' '}
										{line}
									</span>
								))
							: title}
					</h1>
				</div>
				{intro && <p>{intro}</p>}
			</header>
		</div>
	);
}
export function CTA({ label = 'Contactez-nous', tone = 'soft' }: { label?: string; tone?: 'soft' | 'paper' }) {
	return (
		<section className={`${tone === 'soft' ? styles.soft : ''} ${styles.section}`}>
			<div className={`${styles.wrap} ${styles.cta}`}>
				<h2>
					Vous avez un projet?
					<br />
					Donnons vie à votre vision.
				</h2>
				<Button>{label}</Button>
			</div>
		</section>
	);
}
export function Qualities({ values }: { values: SiteContent['values'] }) {
	return (
		<div className={styles.soft}>
			<div className={`${styles.wrap} ${styles.qualities}`}>
				{values.map(({ id, title }, i) => (
					<div key={id}>
						<span>{String(i + 1).padStart(2, '0')}</span>
						<h3>{title}</h3>
					</div>
				))}
			</div>
		</div>
	);
}
export function Metrics({ metrics }: { metrics: SiteContent['metrics'] }) {
	return (
		<div className={styles.wrap}>
			<div className={styles.metrics} aria-label="Casa di Lusso en chiffres">
				{metrics.map(({ id, value, title }) => (
					<div key={id}>
						<AnimatedMetricValue value={value} />
						<span>{title}</span>
					</div>
				))}
			</div>
		</div>
	);
}
export function ServiceCards({ headingLevel = 'h3' }: { headingLevel?: 'h2' | 'h3' }) {
	const Heading = headingLevel;
	return (
		<div className={styles.cards}>
			{servicePages.map((service, i) => (
				<Link href={`/services/${service.slug}`} className={styles.card} key={service.slug}>
					<Media photo={servicePhotos[service.kind]} alt={service.title} />
					<span className={styles.number}>{String(i + 1).padStart(2, '0')}</span>
					<Heading className={styles.cardHeading}>
						{service.title}
						<Arrow />
					</Heading>
					<p>{serviceSummaries[service.kind]}</p>
				</Link>
			))}
		</div>
	);
}
export function ProjectCards({
	entries = projects,
	linked = true,
	headingLevel = 'h3',
	columns = 2,
}: {
	entries?: PortfolioProject[];
	linked?: boolean;
	headingLevel?: 'h2' | 'h3';
	columns?: 2 | 3;
}) {
	const Heading = headingLevel;
	return (
		<div className={`${styles.cards} ${columns === 3 ? styles.cardsThree : ''}`}>
			{entries.map((project) => {
				const body = (
					<>
						<Media photo={project.photo} alt={project.title} />
						<span className={styles.number}>{project.number}</span>
						{project.title && (
							<Heading className={styles.cardHeading}>
								{project.title}
								<Arrow />
							</Heading>
						)}
						<dl>
							<div>
								<dt>Lieu :</dt>
								<dd>{project.location}</dd>
							</div>
							<div>
								<dt>Style :</dt>
								<dd>{project.style}</dd>
							</div>
						</dl>
					</>
				);
				return linked ? (
					<Link
						href={`/portfolio/${project.slug}`}
						className={styles.card}
						key={project.slug}
						aria-label={project.title || `Réalisation ${project.number}`}
					>
						{body}
					</Link>
				) : (
					<article className={styles.card} key={project.slug} aria-label={`Réalisation ${project.number}`}>
						{body}
					</article>
				);
			})}
		</div>
	);
}
export function Partners({ settings, deltaLight = false }: { settings: SiteSettings; deltaLight?: boolean }) {
	return (
		<section className={`${styles.soft} ${styles.section}`}>
			<div className={styles.wrap}>
				<div className={styles.sectionHead}>
					<div>
						<p className={styles.eyebrow}>Nos partenaires</p>
						<h2>Nos partenaires</h2>
					</div>
					<p>{settings.partners_intro}</p>
				</div>
				<div className={styles.partnerGrid}>
					{['Poliform', 'Arredo3', 'Giessegi', 'BOMMA', 'Ariostea', 'Ragno / Marazzi', 'Bonaldo', 'Flaminia'].map(
						(name) => (
							<span className={styles.brandName} key={name}>
								{name}
							</span>
						),
					)}
					{deltaLight && (
						<Image
							className={styles.deltaLight}
							src={designAsset('delta-light.png')}
							alt="Delta Light"
							width={255}
							height={31}
						/>
					)}
					<span className={`${styles.brandName} ${styles.lastPartner}`}>Jacuzzi</span>
				</div>
				<p className={styles.muted}>{settings.partners_outro}</p>
			</div>
		</section>
	);
}
export function BrandStrip() {
	return (
		<div className={styles.wrap}>
			<div className={styles.brandStrip} aria-label="Nos marques">
				<span className={styles.brandName}>Poliform</span>
				<Image src={designAsset('c0d8b.svg')} alt="Arredo3" width={96} height={44} />
				<span className={styles.brandName}>Giessegi</span>
				<span className={styles.brandName}>BOMMA</span>
			</div>
		</div>
	);
}
export function Testimonials({
	entries,
	title = 'Témoignages des clients',
	compact = false,
}: {
	entries: SiteContent['testimonials'];
	title?: string;
	compact?: boolean;
}) {
	return (
		<section className={`${styles.section} ${styles.wrap}`}>
			<div className={styles.sectionHead}>
				<div>
					<p className={styles.eyebrow}>Casa di Lusso</p>
					<h2>{title}</h2>
				</div>
			</div>
			<div className={`${styles.quotes} ${compact ? styles.compactQuotes : ''}`}>
				{entries.map((entry) => (
					<blockquote key={entry.id}>
						<p>{entry.quote}</p>
						{entry.customer_name && <cite>{entry.customer_name}</cite>}
					</blockquote>
				))}
			</div>
		</section>
	);
}
export function ContactPanel({ settings }: { settings: SiteSettings }) {
	const phone = confirmedPhone(settings.phone);
	return (
		<div className={styles.contactGrid}>
			<ContactForm />
			<aside className={styles.contactAside} aria-label="Notre showroom">
				<Media photo="showroom-facade" alt="Le showroom Casa di Lusso à Tanger" />
				<h3>Casa di Lusso</h3>
				<address>{settings.address}</address>
				<a href={`mailto:${settings.email}`}>{settings.email}</a>
				{phone && <a href={`tel:${phone.replace(/\s/g, '')}`}>{phone}</a>}
				<Button href="/faq" text>
					Questions fréquentes
				</Button>
				<a className={styles.textLink} href={settings.map_link}>
					<span className={styles.mapLabel}>
						<Image src={designAsset('map-pin.png')} alt="" width={21} height={28} />
						Itinéraire vers le showroom
					</span>
					<Arrow />
				</a>
				<SocialLinks settings={settings} dark />
			</aside>
		</div>
	);
}
export function RelatedServices({ activeSlug }: { activeSlug: string }) {
	return (
		<nav className={`${styles.wrap} ${styles.related}`} aria-label="Découvrir nos autres services">
			{servicePages
				.filter(({ slug }) => slug !== activeSlug)
				.map(({ slug, title }) => (
					<Button href={`/services/${slug}`} text key={slug}>
						{title}
					</Button>
				))}
		</nav>
	);
}
export function SourceList({ items }: { items: string[] }) {
	return (
		<ul className={styles.sourceList}>
			{items.map((item) => (
				<li key={item}>
					<Image src={designAsset('92284.svg')} alt="" width={3.5} height={3.5} />
					<span>{item}</span>
				</li>
			))}
		</ul>
	);
}
