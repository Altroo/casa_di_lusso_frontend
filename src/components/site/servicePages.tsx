import type { SiteContent, SiteSettings } from '@/types/websiteTypes';
import type { ServicePage } from '@/data/services';
import type { PressArticle } from '@/utils/pressApi';
import { fallbackContent } from '@/data/fallbackContent';
import copy from '@/data/figmaPageCopy.json';
import { servicePhotos, serviceSummaries, projects, portfolioIntro } from '@/data/editorialContent';
import {
	Shell,
	PageIntro,
	Media,
	SourceList,
	CTA,
	RelatedServices,
	Button,
	ProjectCards,
	Qualities,
	Testimonials,
} from './editorial';
import { ArticleCards } from './pressPages';
import styles from './editorial.module.sass';

function Projects({
	title,
	intro,
	photos,
	columns = 2,
	soft = false,
}: {
	title: string;
	intro?: string;
	photos: string[];
	columns?: 2 | 3;
	soft?: boolean;
}) {
	const entries = photos.map((photo, index) => ({ ...projects[index], title: '', location: '', style: '', photo }));
	return (
		<section className={`${soft ? styles.soft : ''} ${styles.section}`}>
			<div className={styles.wrap}>
				<div className={styles.sectionHead}>
					<div>
						<p className={styles.eyebrow}>Portfolio</p>
						<h2>{title}</h2>
					</div>
					{intro && <p>{intro}</p>}
					<Button href="/portfolio" text>
						Voir plus
					</Button>
				</div>
				<ProjectCards entries={entries} linked={false} columns={columns} />
			</div>
		</section>
	);
}

export default function ServicePageView({
	service,
	settings,
	content = fallbackContent,
	articles = [],
}: {
	service: ServicePage;
	settings: SiteSettings;
	content?: SiteContent;
	articles?: PressArticle[];
}) {
	return (
		<Shell settings={settings} activePath="/services" activeSlug={service.slug}>
			<PageIntro
				title={service.title}
				compact={service.kind === 'decoration'}
				eyebrow="Nos services"
				intro={service.kind === 'design' ? service.description : serviceSummaries[service.kind]}
				parent={{ href: '/services', title: 'Nos services' }}
			/>
			<div className={styles.wrap}>
				<Media
					photo={service.kind === 'decoration' ? 'decoration-consultation' : servicePhotos[service.kind]}
					alt={service.title}
					wide
					preload
				/>
			</div>
			{service.kind === 'design' && (
				<>
					<section className={`${styles.wrap} ${styles.section} ${styles.twoColumns}`}>
						<div className={styles.copy}>
							<h2>Nous savons très bien ce qu’il faut faire</h2>
							<p className={styles.muted}>{copy.design.paragraphs[0]}</p>
						</div>
						<div className={styles.copy}>
							<h2>Tout étape par étape</h2>
							<p className={styles.muted}>{copy.design.paragraphs[1]}</p>
						</div>
					</section>
					<section className={`${styles.soft} ${styles.section}`}>
						<div className={styles.wrap}>
							<div className={styles.twoColumns}>
								<div>
									<h3>Notre approche</h3>
									<SourceList items={copy.design.lists[0]} />
								</div>
								<div>
									<h3>Pour qui ?</h3>
									<SourceList items={copy.design.lists[1]} />
								</div>
							</div>
							<div className={styles.result}>
								<h3>Résultat attendu</h3>
								<p>{copy.design.paragraphs[2]}</p>
							</div>
						</div>
					</section>
					<Projects title="Nos projets" intro={portfolioIntro} photos={['design-project-01', 'design-project-02']} />
				</>
			)}
			{service.kind === 'architecture' && (
				<>
					<section className={`${styles.wrap} ${styles.section}`}>
						<p style={{ maxWidth: '90ch' }} className={styles.muted}>
							{copy.architecture.paragraphs[0]}
						</p>
					</section>
					<section className={`${styles.soft} ${styles.section}`}>
						<div className={styles.wrap}>
							<p className={styles.eyebrow}>Architecture & conception</p>
							<h2>Ce que nous proposons</h2>
							<div className={`${styles.twoColumns} ${styles.result}`}>
								<div>
									<h3>Notre approche</h3>
									<SourceList items={copy.architecture.lists[0]} />
								</div>
								<div>
									<h3>Idéal pour</h3>
									<SourceList items={copy.architecture.lists[1]} />
								</div>
							</div>
							<div className={styles.result}>
								<h3>Notre vision</h3>
								<p>{copy.architecture.paragraphs[1]}</p>
							</div>
						</div>
					</section>
					<Projects
						title="Projets en cours"
						intro={copy.architecture.paragraphs[2]}
						photos={['', '', '']}
						columns={3}
					/>
				</>
			)}
			{service.kind === 'bespoke' && (
				<>
					<section className={`${styles.wrap} ${styles.section}`}>
						<p className={styles.eyebrow}>Nos solutions</p>
						<h2>Types d’aménagements</h2>
						<div className={styles.solutions}>
							{copy.bespoke.headings.slice(1, 6).map((title, i) => (
								<div key={title}>
									<h3>
										<span className={styles.stepNumber} aria-hidden="true">
											{String(i + 1).padStart(2, '0')}
										</span>
										{title}
									</h3>
									<p>{copy.bespoke.paragraphs[i]}</p>
								</div>
							))}
						</div>
					</section>
					<section className={`${styles.soft} ${styles.section}`}>
						<div className={`${styles.wrap} ${styles.split}`}>
							<Media photo="bespoke-interior" alt="Aménagement intérieur sur mesure" />
							<div className={styles.copy}>
								<h2>{copy.bespoke.headings[6]}</h2>
								<p className={styles.muted}>{copy.bespoke.paragraphs[5]}</p>
								<Button href="/contact" text>
									Contactez-nous
								</Button>
							</div>
						</div>
					</section>
					<section className={`${styles.wrap} ${styles.section}`}>
						<div className={styles.sectionHead}>
							<div>
								<p className={styles.eyebrow}>Notre approche</p>
								<h2>{copy.bespoke.headings[7]}</h2>
							</div>
						</div>
						<div className={`${styles.threeColumns} ${styles.steps}`}>
							{copy.bespoke.headings.slice(8, 11).map((title, i) => (
								<div key={title}>
									<h3>
										<span className={styles.stepNumber} aria-hidden="true">
											{String(i + 1).padStart(2, '0')}
										</span>
										{title}
									</h3>
									<p className={styles.muted}>{copy.bespoke.paragraphs[i + 6]}</p>
								</div>
							))}
						</div>
					</section>
					<Testimonials entries={content.testimonials} title="Ce que nos clients disent de nous" compact />
					<Projects soft title="Des espaces inspirants, des vies inspirantes" photos={['project-01', '', '', '']} />
					{articles.length > 0 && (
						<section className={`${styles.wrap} ${styles.section}`}>
							<div className={styles.sectionHead}>
								<div>
									<p className={styles.eyebrow}>Blog</p>
									<h2>Transformer les espaces avec élégance</h2>
								</div>
								<Button href="/press" text>
									Voir plus
								</Button>
							</div>
							<ArticleCards articles={articles} />
						</section>
					)}
				</>
			)}
			{service.kind === 'decoration' && (
				<>
					<section className={`${styles.wrap} ${styles.section} ${styles.split}`}>
						<div className={styles.copy}>
							<h2>{serviceSummaries.decoration}</h2>
							<Button>Contactez-nous</Button>
						</div>
						<Media
							photo="decoration-materials"
							crop="decoration-materials-split"
							alt="Sélection de matières et de couleurs pour votre intérieur"
						/>
					</section>
					<Qualities values={content.values} />
				</>
			)}
			<CTA label="Démarrer votre projet" tone="paper" />
			<RelatedServices activeSlug={service.slug} />
		</Shell>
	);
}
