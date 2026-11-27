'use client';

import Link from 'next/link';
import { useState } from 'react';
import type { ComponentProps } from 'react';
import { fieldDefinitions, initialValues } from '@/data/rawData';
import type { ContactField, ContactValues } from '@/types/componentTypes';
import { publicWebsiteApi } from '@/utils/websiteApi';
import styles from './editorial.module.sass';

export default function ContactForm() {
	const [values, setValues] = useState<ContactValues>(initialValues);
	const [errors, setErrors] = useState<Partial<Record<ContactField, string>>>({});
	const [touched, setTouched] = useState<Partial<Record<ContactField, boolean>>>({});
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [notice, setNotice] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

	const validate = (nextValues: ContactValues) => {
		const nextErrors: Partial<Record<ContactField, string>> = {};
		if (nextValues.full_name.trim().length < 2) nextErrors.full_name = 'Saisissez votre nom complet.';
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(nextValues.email.trim()))
			nextErrors.email = 'Saisissez une adresse e-mail valide.';
		if (nextValues.phone.trim().length < 8) nextErrors.phone = 'Saisissez un numéro de téléphone valide.';
		if (nextValues.message.trim().length < 5) nextErrors.message = 'Décrivez brièvement votre demande.';
		setErrors(nextErrors);
		return Object.keys(nextErrors).length === 0;
	};

	const submit: NonNullable<ComponentProps<'form'>['onSubmit']> = (event) => {
		event.preventDefault();
		setTouched({ full_name: true, email: true, phone: true, message: true });
		if (!validate(values)) {
			requestAnimationFrame(() => document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
			return;
		}
		setNotice(null);
		setIsSubmitting(true);
		void fetch(`${publicWebsiteApi}/contact/`, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
			body: JSON.stringify(values),
		})
			.then((response) => {
				if (!response.ok) throw new Error('Contact request failed');
				setNotice({ type: 'success', text: 'Votre demande a bien été envoyée.' });
				setValues(initialValues);
				setTouched({});
			})
			.catch(() => setNotice({ type: 'error', text: "L'envoi a échoué. Réessayez dans quelques instants." }))
			.finally(() => setIsSubmitting(false));
	};

	return (
		<form aria-busy={isSubmitting} className={styles.contactForm} onSubmit={submit} noValidate>
			{fieldDefinitions.map((field) => {
				const errorId = `${field.name}-error`;
				const showError = Boolean(touched[field.name] && errors[field.name]);
				const Field = field.name === 'message' ? 'textarea' : 'input';
				return (
					<div className={styles.contactField} key={field.name}>
						<label htmlFor={field.name}>
							{field.label}
							<span aria-hidden="true">*</span>
						</label>
						<Field
							id={field.name}
							name={field.name}
							type={field.type}
							autoComplete={field.autoComplete}
							placeholder={field.label}
							value={values[field.name]}
							onChange={(event) => {
								const nextValues = { ...values, [field.name]: event.target.value };
								setValues(nextValues);
								if (touched[field.name]) validate(nextValues);
							}}
							onBlur={() => {
								setTouched((current) => ({ ...current, [field.name]: true }));
								validate(values);
							}}
							aria-invalid={showError}
							aria-describedby={showError ? errorId : undefined}
							required
						/>
						{showError && (
							<span id={errorId} className={styles.fieldError}>
								{errors[field.name]}
							</span>
						)}
					</div>
				);
			})}
			<input
				className={styles.honeypot}
				name="website"
				value={values.website}
				onChange={(event) => setValues((current) => ({ ...current, website: event.target.value }))}
				tabIndex={-1}
				autoComplete="off"
				aria-hidden="true"
			/>
			<p className={styles.formCaption}>
				* Champs obligatoires. <Link href="/confidentialite">Consulter notre politique de confidentialité.</Link>
			</p>
			<button type="submit" disabled={isSubmitting} className={styles.submitButton}>
				{isSubmitting ? 'Envoi en cours…' : 'ENVOYER LA DEMANDE'}
				{isSubmitting && <span className={styles.loadingSpinner} aria-hidden="true" />}
			</button>
			{notice && (
				<p
					className={`${styles.formNotice} ${notice.type === 'success' ? styles.formSuccess : styles.formError}`}
					role="status"
				>
					{notice.text}
				</p>
			)}
		</form>
	);
}
