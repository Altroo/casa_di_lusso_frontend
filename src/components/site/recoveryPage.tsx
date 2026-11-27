import Link from 'next/link';
import type { ReactNode } from 'react';
import { fallbackContent } from '@/data/fallbackContent';
import { Shell, CTA } from './editorial';
import styles from './recoveryPage.module.sass';

export default function RecoveryPage({
	code,
	title,
	children,
	action,
}: {
	code: string;
	title: string;
	children: ReactNode;
	action: ReactNode;
}) {
	return (
		<Shell settings={fallbackContent.settings}>
			<section className={styles.page}>
				<p className={styles.eyebrow}>{code}</p>
				<h1>{title}</h1>
				<div className={styles.description}>{children}</div>
				<div className={styles.actions}>
					{action}
					<Link href="/services">
						Nos services <span aria-hidden="true">↗</span>
					</Link>
				</div>
			</section>
			<CTA />
		</Shell>
	);
}
