import { fireEvent, render, screen, within } from '@testing-library/react';
import SiteHeader from './siteHeader';
import { servicePages } from '@/data/services';

describe('site navigation', () => {
	it('links to the new dedicated pages and identifies the current page', () => {
		render(<SiteHeader variant="page" activePath="/portfolio" />);
		const nav = within(screen.getByRole('navigation', { name: 'Navigation principale' }));
		for (const [name, href] of [
			['À propos', '/a-propos'],
			['Services', '/services'],
			['Portfolio', '/portfolio'],
			['Contact', '/contact'],
			['Blog & actualités', '/press'],
		]) {
			expect(nav.getByRole('link', { name })).toHaveAttribute('href', href);
		}
		expect(nav.getByRole('link', { name: 'Portfolio' })).toHaveAttribute('aria-current', 'page');
	});
	it('exposes all four service routes and supports Escape with focus restoration', () => {
		render(<SiteHeader variant="decoration" activeSlug="conseil-en-decoration" />);
		const toggle = screen.getByRole('button', { name: 'Afficher les services' });
		expect(toggle).toHaveAttribute('aria-expanded', 'false');
		fireEvent.click(toggle);
		for (const service of servicePages)
			expect(screen.getByRole('link', { name: service.title })).toHaveAttribute('href', `/services/${service.slug}`);
		expect(screen.getByRole('link', { name: 'Conseil en décoration' })).toHaveAttribute('aria-current', 'page');
		fireEvent.keyDown(window, { key: 'Escape' });
		expect(toggle).toHaveAttribute('aria-expanded', 'false');
		expect(toggle).toHaveFocus();
	});
	it('closes both mobile menu levels with Escape and restores scrolling', () => {
		render(<SiteHeader />);
		fireEvent.click(screen.getByRole('button', { name: 'Ouvrir le menu' }));
		expect(document.body.style.overflow).toBe('hidden');
		fireEvent.click(screen.getByRole('button', { name: 'Afficher les services' }));
		fireEvent.keyDown(window, { key: 'Escape' });
		expect(screen.getByRole('button', { name: 'Fermer le menu' })).toHaveAttribute('aria-expanded', 'true');
		fireEvent.keyDown(window, { key: 'Escape' });
		expect(screen.getByRole('button', { name: 'Ouvrir le menu' })).toHaveAttribute('aria-expanded', 'false');
		expect(document.body.style.overflow).toBe('');
	});
});
