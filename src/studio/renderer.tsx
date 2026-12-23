import { Fragment as ReactFragment, createElement, type CSSProperties, type ReactNode } from 'react';
import Link from 'next/link';
import { parseFragment, type DefaultTreeAdapterMap } from 'parse5';
import { StudioForm, type FormKind } from './studioForm';
import { localizedPath, translate, type Language } from './localization';

type Node = DefaultTreeAdapterMap['childNode'];
type RenderOptions = { leadImage?: boolean; panels?: Record<string, ReactNode> };

const reactAttributes: Record<string, string> = {
	autocomplete: 'autoComplete',
	class: 'className',
	fetchpriority: 'fetchPriority',
	for: 'htmlFor',
	maxlength: 'maxLength',
	minlength: 'minLength',
	strokeLinecap: 'strokeLinecap',
	'stroke-linecap': 'strokeLinecap',
	'stroke-linejoin': 'strokeLinejoin',
	'stroke-width': 'strokeWidth',
	tabindex: 'tabIndex',
};

const localizedAttributes = new Set(['aria-label', 'alt', 'placeholder', 'title', 'aria-roledescription']);
const booleanAttributes = new Set(['disabled', 'hidden', 'multiple', 'required']);

function inlineStyle(value: string) {
	return Object.fromEntries(value.split(';').filter(Boolean).map((declaration) => {
		const colon = declaration.indexOf(':');
		const name = declaration.slice(0, colon).trim();
		const property = name.startsWith('--') ? name : name.replace(/-([a-z])/g, (_, letter: string) => letter.toUpperCase());
		return [property, declaration.slice(colon + 1).trim()];
	})) as CSSProperties;
}

// The page templates and dictionaries ship with the app. Parse them on the
// server so React owns the resulting elements and emits ordinary page links.
export function renderStudio(markup: string, language: Language, options: RenderOptions = {}) {
	let leadImage = options.leadImage ?? false;

	function render(node: Node, key: number, raw = false): ReactNode {
		if ('value' in node) {
			if (raw) return node.value;
			const phrase = node.value.trim();
			return phrase ? node.value.replace(phrase, () => translate(language, phrase)) : node.value;
		}
		if (!('tagName' in node)) return null;

		const props: Record<string, unknown> = { key };
		const tag = node.tagName;
		let keepText = raw;

		for (const { name, value } of node.attrs) {
			if (name === 'data-export') continue;
			if (name === 'translate' && value === 'no') keepText = true;
			if (name === 'style') {
				props.style = inlineStyle(value);
				continue;
			}
			if (name === 'selected') continue;
			props[reactAttributes[name] ?? name] = booleanAttributes.has(name) ? true
				: localizedAttributes.has(name) ? translate(language, value) : value;
		}

		if (typeof props.className === 'string' && options.panels?.[props.className]) {
			return createElement(ReactFragment, { key }, options.panels[props.className]);
		}
		if (tag === 'img' && leadImage) {
			leadImage = false;
			props.loading = 'eager';
			props.fetchPriority = 'high';
		}
		if (tag === 'select') {
			props.defaultValue = props.id === 'language' ? language : '';
			if (props.id === 'subject') props.suppressHydrationWarning = true;
		}
		if (tag === 'option' && props.value === undefined) {
			const text = node.childNodes.find((child) => 'value' in child);
			if (text && 'value' in text) props.value = text.value;
		}
		if (tag === 'a' && typeof props.href === 'string' && props.href.startsWith('/')) {
			const href = localizedPath(language, props.href);
			const children = node.childNodes.map((child, i) => render(child, i, keepText));
			// Load the home document so the intro runs before the page can paint.
			if (props.href === '/') return createElement('a', { ...props, href }, children);
			return createElement(Link, { ...props, href, prefetch: false }, children);
		}

		const children = node.childNodes.length ? node.childNodes.map((child, i) => render(child, i, keepText)) : undefined;
		if (tag === 'form' && props['data-send']) {
			return <StudioForm key={key} kind={props['data-send'] as FormKind} className={props.className as string | undefined}
				language={language}>{children}</StudioForm>;
		}
		return createElement(tag, props, children);
	}

	return parseFragment(markup).childNodes.map((node, key) => render(node, key));
}

export function studioText(markup: string, language: Language) {
	const parts: string[] = [];
	function visit(node: Node, raw = false) {
		if ('value' in node && node.value.trim()) {
			const phrase = node.value.trim();
			parts.push(raw ? phrase : translate(language, phrase));
		}
		if (!('tagName' in node)) return;
		for (const attr of node.attrs) {
			if (attr.name === 'alt' && attr.value) parts.push(translate(language, attr.value));
		}
		const untranslated = raw || node.attrs.some(({ name, value }) => name === 'translate' && value === 'no');
		node.childNodes.forEach((child) => visit(child, untranslated));
	}
	parseFragment(markup).childNodes.forEach((node) => visit(node));
	return parts.join(' ').replace(/\s+/g, ' ').trim();
}
