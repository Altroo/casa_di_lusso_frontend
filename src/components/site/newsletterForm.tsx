'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { ComponentProps } from 'react';
import { publicWebsiteApi } from '@/utils/websiteApi';
import styles from './editorial.module.sass';

export default function NewsletterForm() {
	const [email, setEmail] = useState('');
	const [state, setState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

	const submit: NonNullable<ComponentProps<'form'>['onSubmit']> = (event) => {
		event.preventDefault();
		setState('loading');
		void fetch(`${publicWebsiteApi}/newsletter/`, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
			body: JSON.stringify({ email }),
		})
			.then((response) => {
				if (!response.ok) throw new Error('Newsletter request failed');
				setEmail('');
				setState('success');
			})
			.catch(() => setState('error'));
	};

	return (
		<form className={styles.newsletterForm} onSubmit={submit}>
			<div>
				<label htmlFor="newsletter-email">Votre Email</label>
				<input
					id="newsletter-email"
					type="email"
					placeholder=" "
					value={email}
					onChange={(event) => setEmail(event.target.value)}
					required
					aria-describedby="newsletter-status"
				/>
				<button type="submit" aria-label="S'abonner" disabled={state === 'loading'}>
					<span className={styles.sendIcon} aria-hidden="true">
						<Image src="/assets/casa/november/dc296.svg" alt="" width={20} height={20} />
					</span>
				</button>
			</div>
			<span id="newsletter-status" aria-live="polite">
				{state === 'success' && 'Inscription confirmée.'}
				{state === 'error' && 'Impossible de vous inscrire pour le moment.'}
			</span>
		</form>
	);
}
