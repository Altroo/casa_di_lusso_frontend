import type { CasaSiteProps } from '@/types/componentTypes';
import {
	Shell,
	Button,
	Media,
	BrandStrip,
	Qualities,
	Metrics,
	ServiceCards,
	Partners,
	Testimonials,
	ContactPanel,
} from './editorial';
import ShowroomVideo from './showroomVideo';
import styles from './editorial.module.sass';

export default function CasaSite({ content }: CasaSiteProps) {
	const { settings } = content;
	const questionEnd = settings.project_title.indexOf('?') + 1;
	return (
		<Shell settings={settings} activePath="/">
			<section id="accueil" className={styles.wrap}>
				<div className={`${styles.pageIntro} ${styles.homeIntro}`}>
					<div>
						<p className={styles.eyebrow}>Casa di Lusso · Tanger</p>
						<h1>{settings.hero_title}</h1>
					</div>
					<div>
						<p>{settings.hero_text}</p>
						<Button href="/services">Nos services</Button>
					</div>
				</div>
				<Media
					photo=""
					src="/assets/casa/hero-showroom-main.webp"
					alt="Le showroom Casa di Lusso à Tanger"
					wide
					preload
				/>
			</section>
			<BrandStrip />
			<section id="a-propos" className={`${styles.wrap} ${styles.section} ${styles.split} ${styles.homeAbout}`}>
				<Media photo="showroom-about" alt="La façade du showroom Casa di Lusso" />
				<div className={styles.copy}>
					<p className={styles.eyebrow}>Casa di Lusso</p>
					<h2>À propos</h2>
					{settings.about_text
						.split(/\n+/)
						.filter(Boolean)
						.slice(0, 1)
						.map((text) => (
							<p className={styles.muted} key={text}>
								{text}
							</p>
						))}
					<Button href="/a-propos" text>
						En savoir plus
					</Button>
				</div>
			</section>
			<Qualities values={content.values} />
			<section className={`${styles.soft} ${styles.section}`}>
				<div className={`${styles.wrap} ${styles.split}`}>
					<div className={styles.copy}>
						<h2 className={styles.projectPitch}>
							{questionEnd ? (
								<>
									<strong>{settings.project_title.slice(0, questionEnd)}</strong>
									{settings.project_title.slice(questionEnd)}
								</>
							) : (
								settings.project_title
							)}
						</h2>
						<Button>Contactez-nous</Button>
					</div>
					<Media photo="brand-wall" alt="Les marques du showroom Casa di Lusso" />
				</div>
			</section>
			<Metrics metrics={content.metrics} />
			<section id="services" className={`${styles.wrap} ${styles.section}`}>
				<div className={styles.sectionHead}>
					<div>
						<p className={styles.eyebrow}>Notre savoir-faire</p>
						<h2>Nos services</h2>
					</div>
				</div>
				<ServiceCards />
			</section>
			<Partners settings={settings} />
			<section className={`${styles.wrap} ${styles.section} ${styles.split} ${styles.homeCatalogues}`}>
				<Media photo="catalogue-cover" alt="Catalogue Casa di Lusso" />
				<div className={styles.copy}>
					<p className={styles.eyebrow}>Casa di Lusso</p>
					<h2>Nos catalogues</h2>
					<p className={styles.muted}>{settings.partners_outro}</p>
					<Button href="/catalogues">Voir les catalogues</Button>
				</div>
			</section>
			<ShowroomVideo settings={settings} />
			<Testimonials entries={content.testimonials} />
			<section id="contact" className={`${styles.wrap} ${styles.section}`}>
				<div className={styles.sectionHead}>
					<div>
						<p className={styles.eyebrow}>Contact</p>
						<h2>Contactez-nous</h2>
					</div>
				</div>
				<ContactPanel settings={settings} />
			</section>
		</Shell>
	);
}
