import Image from 'next/image';
import Link from 'next/link';
import type { PressArticle, PressArticleDetail, PressCategory } from '@/utils/pressApi';
import type { SiteSettings } from '@/types/websiteTypes';
import styles from './pressPages.module.sass';
import { Shell, PageIntro, Media, CTA, Arrow } from './editorial';
import editorialStyles from './editorial.module.sass';

const introduction =
	'À travers notre blog, Casa Di Lusso partage ses conseils, inspirations et actualités autour du design intérieur, de l’architecture et de l’aménagement haut de gamme. Découvrez les tendances déco, les nouveautés de nos marques partenaires et nos recommandations pour créer des espaces élégants, fonctionnels et personnalisés.';

function Excerpt({ text }: { text: string }) {
	const separator = text.indexOf(':');
	// Emphasize an editorial label when supplied; never add copy to a post.
	return separator > 0 && separator < 60 ? (
		<>
			<strong>{text.slice(0, separator + 1)}</strong>
			{text.slice(separator + 1)}
		</>
	) : (
		<>{text}</>
	);
}

function Cover({ article, sizes = '(max-width: 700px) 100vw, 34vw' }: { article: PressArticle; sizes?: string }) {
	return (
		<div className={styles.cover} data-reveal>
			{article.image_url ? (
				<Image
					src={article.image_url}
					alt={article.image_alt || article.title}
					fill
					unoptimized={process.env.NODE_ENV === 'development'}
					sizes={sizes}
				/>
			) : (
				<span className={styles.noImage}>Casa di Lusso</span>
			)}
		</div>
	);
}

export function ArticleCards({ articles, columns = 3 }: { articles: PressArticle[]; columns?: 2 | 3 }) {
	return (
		<div className={columns === 2 ? editorialStyles.twoColumns : editorialStyles.threeColumns}>
			{articles.map((article) => (
				<article key={article.id}>
					<Link href={`/press/${article.slug}`} className={`${editorialStyles.card} ${styles.cardLink}`}>
						<Cover article={article} />
						<h3>
							{article.title}
							<Arrow />
						</h3>
						<p>
							<Excerpt text={article.excerpt} />
						</p>
					</Link>
				</article>
			))}
		</div>
	);
}

export function PressList({
	articles,
	categories,
	settings,
}: {
	articles: PressArticle[];
	categories: PressCategory[];
	settings: SiteSettings;
}) {
	const populated = categories
		.map((category) => ({
			...category,
			entries: articles.filter((article) => article.categories.some((entry) => entry.id === category.id)),
		}))
		.filter(({ entries }) => entries.length);
	const uncategorized = articles.filter(
		(article) => !article.categories.some((entry) => populated.some((category) => category.id === entry.id)),
	);
	return (
		<Shell settings={settings} activePath="/press">
			<PageIntro title="Blog & actualités" intro={introduction} />
			<div className={editorialStyles.wrap}>
				<Media photo="catalogue-cover" alt="Catalogue Casa di Lusso ouvert" wide preload />
				<nav className={styles.categoryLinks} aria-label="Rubriques du blog">
					{populated.map(({ slug, title }) => (
						<a href={`#category-${slug}`} key={slug}>
							{title}
						</a>
					))}
				</nav>
			</div>
			{articles.length === 0 && (
				<section className={`${editorialStyles.wrap} ${editorialStyles.section}`}>
					<h2>Nos prochaines actualités</h2>
					<p>Retrouvez bientôt nos inspirations, conseils et nouveautés.</p>
				</section>
			)}
			{populated.map((category, index) => (
				<section
					key={category.id}
					className={`${editorialStyles.section} ${index % 2 ? editorialStyles.soft : ''}`}
					aria-labelledby={`category-${category.slug}`}
				>
					<div className={editorialStyles.wrap}>
						<div className={editorialStyles.sectionHead}>
							<div>
								<p className={editorialStyles.eyebrow}>Blog & actualités</p>
								<h2 id={`category-${category.slug}`}>{category.title}</h2>
							</div>
						</div>
						<ArticleCards articles={category.entries} />
					</div>
				</section>
			))}
			{uncategorized.length > 0 && (
				<section className={`${editorialStyles.wrap} ${editorialStyles.section}`}>
					<div className={editorialStyles.sectionHead}>
						<h2>Actualités</h2>
					</div>
					<ArticleCards articles={uncategorized} />
				</section>
			)}
			<CTA />
		</Shell>
	);
}

export function PressDetail({
	article,
	settings,
	articles = [],
}: {
	article: PressArticleDetail;
	settings: SiteSettings;
	articles?: PressArticle[];
}) {
	const related = articles.filter(({ slug }) => slug !== article.slug);
	const intro = article.introduction || article.excerpt;
	const introLabel = 'Chez Casa di Lusso';
	const publishedAt = new Date(article.published_at);
	const publishedLabel = Number.isNaN(publishedAt.getTime())
		? ''
		: new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
				publishedAt,
			);
	return (
		<Shell settings={settings} activePath="/press">
			<article className={styles.detailPage}>
				<PageIntro
					title={article.title}
					fullTitle
					eyebrow="Blog & actualités"
					parent={{ href: '/press', title: 'Blog & actualités' }}
				/>
				<div className={editorialStyles.wrap}>
					<Media
						photo=""
						src={article.hero_image_url || article.image_url || undefined}
						alt={article.image_alt || article.title}
						wide
						preload
					/>
				</div>
				<div className={`${editorialStyles.wrap} ${styles.articlePanel}`}>
					<aside className={styles.articleSidebar}>
						<p className={editorialStyles.eyebrow}>Blog & actualités</p>
						<nav aria-label="Articles du blog">
							<Link href="/press">Tous les articles</Link>
							{related.map((entry) => (
								<Link key={entry.id} href={`/press/${entry.slug}`}>
									{entry.title}
								</Link>
							))}
						</nav>
						{publishedLabel && <time dateTime={article.published_at}>{publishedLabel}</time>}
					</aside>
					<div className={styles.articleContent}>
						<div className={styles.articleIntro}>
							<h2>{article.content_title || article.title}</h2>
							<p>
								{intro.startsWith(introLabel) ? (
									<>
										<strong>{introLabel}</strong>
										{intro.slice(introLabel.length)}
									</>
								) : (
									intro
								)}
							</p>
						</div>
						<div className={styles.articleBody} dangerouslySetInnerHTML={{ __html: article.body_html }} />
						<Link href="/press" className={styles.back}>
							← Tous les articles
						</Link>
					</div>
				</div>
			</article>
			<CTA />
			{related.length > 0 && (
				<section className={`${editorialStyles.wrap} ${editorialStyles.section}`}>
					<div className={editorialStyles.sectionHead}>
						<div>
							<p className={editorialStyles.eyebrow}>À découvrir</p>
							<h2>Blog & actualités</h2>
						</div>
					</div>
					<ArticleCards articles={related} columns={2} />
				</section>
			)}
		</Shell>
	);
}
