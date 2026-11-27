'use client';

import { useState } from 'react';
import { saveYouTubeConsent, useYouTubeConsent } from '@/utils/privacyPreferences';
import styles from './editorial.module.sass';

export default function CookiePreferences() {
	const saved = useYouTubeConsent();
	const [draft, setDraft] = useState<boolean | null>(null);
	const [notice, setNotice] = useState('');
	return (
		<form
			className={styles.cookiePreferences}
			onSubmit={(event) => {
				event.preventDefault();
				try {
					saveYouTubeConsent(draft ?? saved);
					setDraft(null);
					setNotice('Vos préférences ont été enregistrées.');
				} catch {
					setNotice('Votre navigateur ne permet pas d’enregistrer ces préférences. Votre choix n’a pas été mémorisé.');
				}
			}}
		>
			<label>
				<input
					type="checkbox"
					checked={draft ?? saved}
					onChange={(event) => {
						setDraft(event.target.checked);
						setNotice('');
					}}
				/>
				Mémoriser mon accord pour les vidéos YouTube
			</label>
			<button type="submit" className={styles.button}>
				Enregistrer mes préférences
			</button>
			<p role="status">{notice}</p>
		</form>
	);
}
