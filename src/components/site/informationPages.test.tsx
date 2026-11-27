import { fireEvent, render, screen, within } from '@testing-library/react';
import InformationPageView, { ProjectPage } from './informationPages';
import { fallbackContent } from '@/data/fallbackContent';
import { projects } from '@/data/editorialContent';

it('keeps the supplied FAQ answer and leaves unprovided answers empty', () => {
	const { container } = render(<InformationPageView page="faq" content={fallbackContent} />);
	const details = container.querySelectorAll('details');
	expect(details).toHaveLength(6);
	expect(details[0].open).toBe(true);
	expect(details[0].querySelector('p')).toHaveTextContent('Ils varient selon les produits');
	for (const entry of Array.from(details).slice(1)) expect(entry.querySelector('p')).toBeNull();
	fireEvent.click(screen.getByText('Quelles zones desservez-vous ?'));
	expect(screen.queryByText(/À renseigner|Réponse à venir/i)).not.toBeInTheDocument();
});
it('retains empty portfolio fields without assigning a photo or invented project title', () => {
	const { container } = render(<ProjectPage project={projects[2]} content={fallbackContent} />);
	const main = screen.getByRole('main');
	expect(within(main).getByRole('heading', { level: 1 })).toHaveTextContent('Portfolio');
	for (const item of container.querySelectorAll('dd')) expect(item).toBeEmptyDOMElement();
	expect(within(main).queryByRole('img')).not.toBeInTheDocument();
	expect(within(main).getByRole('link', { name: 'Projet suivant' })).toHaveAttribute(
		'href',
		'/portfolio/realisation-04',
	);
});
it('provides the existing interactive catalogue and PDF without inventing a second download', () => {
	render(<InformationPageView page="catalogues" content={fallbackContent} />);
	expect(screen.getByRole('link', { name: 'Consulter le catalogue' })).toHaveAttribute('href', '/catalogue');
	expect(screen.getByRole('link', { name: 'Télécharger le PDF' })).toHaveAttribute(
		'href',
		'/assets/casa/catalogue/catalogue-casa-di-lusso.pdf',
	);
	expect(screen.getByRole('link', { name: 'Demander le catalogue' })).toHaveAttribute('href', '/contact');
});
it('does not publish the provisional phone number or empty social destinations', () => {
	const { container } = render(<InformationPageView page="contact" content={fallbackContent} />);
	expect(screen.queryByText('+212 123456789')).not.toBeInTheDocument();
	expect(container.querySelector('a[href="tel:+212123456789"], a[href="#"]')).toBeNull();
});

it('returns to all projects at the end instead of looping back to the first project', () => {
	render(<ProjectPage project={projects[5]} content={fallbackContent} />);
	expect(screen.getByRole('link', { name: 'Tous les projets' })).toHaveAttribute('href', '/portfolio');
	expect(screen.getByRole('link', { name: 'Projet précédent' })).toHaveAttribute('href', '/portfolio/realisation-05');
});
