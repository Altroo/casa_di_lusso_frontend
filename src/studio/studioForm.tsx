'use client';

import { Suspense, useEffect, useRef, useState, type FormEvent, type ReactNode, type RefObject } from 'react';
import { useSearchParams } from 'next/navigation';
import { translate, type Language } from './localization';

export type FormKind = 'contact' | 'careers' | 'sav' | 'newsletter' | 'unsubscribe';
const subjects = {
	contact: 'Projet', sav: 'Service après-vente', careers: 'Candidature',
	newsletter: 'Inscription newsletter', unsubscribe: 'Désinscription newsletter',
};

function SubjectPrefill({ form, language }: { form: RefObject<HTMLFormElement | null>; language: Language }) {
	const search = useSearchParams();
	const brand = search.get('marque');
	const requested = search.get('objet');
	useEffect(() => {
		const select = form.current?.querySelector<HTMLSelectElement>('#subject');
		if (!select) return;
		const subject = (brand ? translate(language, 'Marque') + ' · ' + brand : requested ?? '').trim().slice(0, 180);
		if (!subject) return;
		const label = subject.startsWith('Catalogue ')
			? translate(language, 'Catalogues') + ' · ' + translate(language, subject.slice(10))
			: translate(language, subject);
		const option = new Option(label, subject, true, true);
		select.options.add(option, 1);
		return () => option.remove();
	}, [brand, requested, form, language]);
	return null;
}

export function StudioForm({ kind, className, language, children }: {
	kind: FormKind;
	className?: string;
	language: Language;
	children: ReactNode;
}) {
	const ref = useRef<HTMLFormElement>(null);
	const [pending, setPending] = useState(false);
	const submitting = useRef(false);

	function updateNewsletter(form: HTMLFormElement, unsubscribe: boolean) {
		form.dataset.send = unsubscribe ? 'unsubscribe' : 'newsletter';
		const checkbox = form.querySelector<HTMLInputElement>('[name=consent]');
		const label = checkbox?.closest('label');
		const submitLabel = form.querySelector('[type=submit] span');
		const toggle = form.querySelector('.unsub');
		if (label) label.hidden = unsubscribe;
		if (checkbox) {
			checkbox.disabled = unsubscribe;
			checkbox.required = !unsubscribe;
		}
		if (submitLabel) submitLabel.textContent = translate(language, unsubscribe ? 'Se désinscrire' : 'S’inscrire');
		if (toggle) toggle.textContent = translate(language, unsubscribe ? 'S’inscrire' : 'Se désinscrire');
		form.querySelector<HTMLInputElement>('input[type=email]')?.focus();
	}

	async function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		if (submitting.current) return;
		const form = event.currentTarget;
		const response = form.querySelector('.response');
		if (!response) return;

		const mode = (form.dataset.send ?? kind) as FormKind;
		const fields = Object.fromEntries(Array.from(new FormData(form), ([key, value]) => [key, String(value).trim()]));
		if (Array.from(form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>('[required]'))
			.some((field) => !field.value.trim() || ('minLength' in field && field.value.trim().length < field.minLength))) {
			response.textContent = translate(language, 'Vérifiez les champs obligatoires.');
			return;
		}
		const newsletter = mode === 'newsletter' || mode === 'unsubscribe';
		const context = [
			'Type : ' + subjects[mode],
			fields.subject && 'Objet : ' + fields.subject,
			fields.city && 'Ville : ' + fields.city,
			fields.reference && (mode === 'careers' ? 'CV ou portfolio : ' : 'Référence de commande : ') + fields.reference,
			'Langue : ' + language,
		].filter(Boolean).join('\n');

		const endpoint = mode === 'unsubscribe' ? 'unsubscribe' : newsletter ? 'newsletter' : 'contact';
		submitting.current = true;
		setPending(true);
		response.replaceChildren();
		try {
			const result = await fetch(`/api/studio-forms/${endpoint}`, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(newsletter ? { email: fields.email } : {
					full_name: fields.name, email: fields.email, phone: fields.phone ?? '',
					message: context + '\n\n' + fields.message, website: fields.website ?? '',
				}),
				signal: AbortSignal.timeout(12000),
			});
			if (!result.ok) throw new Error('Submission failed');
			response.textContent = translate(language, mode === 'newsletter' ? 'Votre inscription est enregistrée.'
				: mode === 'unsubscribe' ? 'Votre désinscription est enregistrée.' : 'Votre demande est enregistrée. Merci.');
			form.reset();
		} catch {
			response.textContent = translate(language, 'Envoi indisponible. Vous pouvez nous écrire par e-mail.') + ' ';
			const draft = document.createElement('a');
			draft.className = 'text-link';
			draft.textContent = translate(language, 'Ouvrir le brouillon') + ' ↗';
			const body = newsletter ? fields.email : [fields.name, fields.email, fields.phone, context, fields.message].filter(Boolean).join('\n');
			draft.href = 'mailto:contact@casadilusso.ma?subject=' + encodeURIComponent('Casa Di Lusso · ' + subjects[mode]) + '&body=' + encodeURIComponent(body);
			response.append(draft);
			draft.focus();
		} finally {
			submitting.current = false;
			setPending(false);
		}
	}

	return (
		<form ref={ref} className={className} data-send={kind} aria-busy={pending}
			onInput={(event) => event.currentTarget.querySelector('.response')?.replaceChildren()}
			onClick={(event) => {
				const target = event.target;
				if (target instanceof Element && target.closest('.unsub') && !pending) {
					const form = event.currentTarget;
					updateNewsletter(form, form.dataset.send === 'newsletter');
					form.querySelector('.response')?.replaceChildren();
				}
			}}
			onSubmit={submit}>
			{children}
			{kind === 'contact' && <Suspense fallback={null}><SubjectPrefill form={ref} language={language} /></Suspense>}
			{kind !== 'newsletter' && <label hidden>Site web<input name="website" tabIndex={-1} autoComplete="off" /></label>}
		</form>
	);
}
