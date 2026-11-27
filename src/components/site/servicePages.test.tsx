import { render, screen, within } from '@testing-library/react';
import ServicePageView from './servicePages';
import { servicePages } from '@/data/services';
import { serviceSummaries } from '@/data/editorialContent';
import { fallbackContent } from '@/data/fallbackContent';

describe('updated service pages', () => {
	it.each(servicePages)('preserves the $title title, introduction, and route to contact', (service) => {
		render(<ServicePageView service={service} settings={fallbackContent.settings} />);
		const main = within(screen.getByRole('main'));
		expect(main.getByRole('heading', { level: 1 })).toHaveTextContent(service.title);
		expect(
			main.getAllByText(service.kind === 'design' ? service.description : serviceSummaries[service.kind]).length,
		).toBeGreaterThan(0);
		expect(main.getByRole('link', { name: 'Démarrer votre projet' })).toHaveAttribute('href', '/contact');
		expect(main.getByRole('navigation', { name: 'Découvrir nos autres services' }).querySelectorAll('a')).toHaveLength(
			3,
		);
		expect(main.queryByText(/à renseigner|Photographie à intégrer|Lorem ipsum/i)).not.toBeInTheDocument();
	});
	it('keeps the design approach and result without assigning fictional project data', () => {
		render(<ServicePageView service={servicePages[0]} settings={fallbackContent.settings} />);
		const main = within(screen.getByRole('main'));
		for (const title of ['Notre approche', 'Pour qui ?', 'Résultat attendu'])
			expect(main.getByRole('heading', { name: title })).toBeInTheDocument();
		expect(main.getByText('Analyse de vos besoins')).toBeInTheDocument();
		expect(
			main.getByText('Un intérieur élégant, cohérent, chaleureux et parfaitement adapté à votre quotidien.'),
		).toBeInTheDocument();
		expect(main.getByRole('article', { name: 'Réalisation 01' }).querySelector('a')).toBeNull();
	});
});
