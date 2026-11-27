import Image from 'next/image';
import Link from 'next/link';
import type { SiteSettings } from '@/types/websiteTypes';
import { servicePages } from '@/data/services';
import NewsletterForm from './newsletterForm';
import styles from './editorial.module.sass';

export const navigation = [
	['/a-propos', 'À propos'],
	['/services', 'Services'],
	['/portfolio', 'Portfolio'],
	['/contact', 'Contact'],
	['/press', 'Blog & actualités'],
	['/faq', 'Questions fréquentes'],
	['/catalogues', 'Catalogues'],
];
export const legalNavigation = [
	['/mentions-legales', 'Mentions légales'],
	['/cgv', 'CGV'],
	['/confidentialite', 'Confidentialité'],
	['/cookies', 'Cookies'],
];
export function confirmedPhone(phone: string) {
	return phone.replace(/\D/g, '') === '212123456789' ? '' : phone;
}

export function SocialLinks({ settings, dark = false }: { settings: SiteSettings; dark?: boolean }) {
	const links = [
		[settings.linkedin_url, 'LinkedIn', dark ? '4376d' : '7bbb3'],
		[settings.facebook_url, 'Facebook', dark ? '8d33b' : '12066'],
		[settings.instagram_url, 'Instagram', dark ? 'bfda8' : '87ea3'],
	].filter(([url]) => /^https?:\/\//.test(url));
	return links.length ? (
		<div className={styles.socials} aria-label="Nos réseaux sociaux">
			{links.map(([url, name, asset]) => (
				<a href={url} key={name} aria-label={name}>
					<Image src={`/assets/casa/november/${asset}.svg`} alt="" width={16} height={16} />
				</a>
			))}
		</div>
	) : null;
}

export default function SiteFooter({ settings }: { settings: SiteSettings }) {
	const phone = confirmedPhone(settings.phone);
	return (
		<footer className={styles.footer}>
			<div className={styles.wrap}>
				<div className={styles.footerGrid}>
					<div className={styles.footerIdentity} data-footer-identity>
						<Link href="/" aria-label="Casa di Lusso · Accueil">
							<Image src="/assets/casa/november/df9da.svg" alt="Casa di Lusso" width={83} height={74} />
						</Link>
						<address>{settings.address}</address>
						<a href={`mailto:${settings.email}`}>{settings.email}</a>
						{phone && <a href={`tel:${phone.replace(/\s/g, '')}`}>{phone}</a>}
						<SocialLinks settings={settings} />
					</div>
					<div>
						<h3>Navigation</h3>
						<nav aria-label="Navigation en pied de page">
							{navigation.map(([href, title]) => (
								<Link href={href} key={href}>
									{title}
								</Link>
							))}
						</nav>
					</div>
					<div>
						<h3>Nos services</h3>
						<nav aria-label="Services en pied de page">
							{servicePages.map(({ slug, title }) => (
								<Link href={`/services/${slug}`} key={slug}>
									{title}
								</Link>
							))}
						</nav>
					</div>
					<div className={styles.footerNewsletter} data-footer-newsletter>
						<h2>abonnez-vous à notre newsletter</h2>
						<NewsletterForm />
						<p className={styles.footerPrivacy}>
							<Link href="/confidentialite">Consulter notre politique de confidentialité</Link>
						</p>
					</div>
				</div>
				<div className={styles.footerBottom} data-footer-bottom>
					<p>Copyright {new Date().getFullYear()} © casadilusso</p>
					<nav aria-label="Informations légales">
						{legalNavigation.map(([href, title]) => (
							<Link href={href} key={href}>
								{title}
							</Link>
						))}
					</nav>
					<a href="#main-content">Retour en haut ↑</a>
				</div>
			</div>
		</footer>
	);
}
