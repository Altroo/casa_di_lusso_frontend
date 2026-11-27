import { render, screen } from '@testing-library/react';
import { fallbackContent } from '@/data/fallbackContent';
import { servicePages } from '@/data/services';
import ServicePageView from './servicePages';

it('preserves the five supplied bespoke solutions without making them fake accordions', () => {
	const { container } = render(<ServicePageView service={servicePages[2]} settings={fallbackContent.settings} />);
	for (const title of [
		'Dressings sur mesure',
		'Bibliothèques intégrées',
		'Cuisines haut de gamme',
		'Rangements élégants',
		'Aménagements pour salons, chambres et suites',
	])
		expect(screen.getByRole('heading', { name: title })).toBeInTheDocument();
	expect(container.querySelector('details, summary')).toBeNull();
	expect(screen.queryByText('High End Italian Kitchens')).not.toBeInTheDocument();
	expect(
		screen.getByRole('heading', {
			name: 'Créer un espace pratique, esthétique et parfaitement adapté à votre style de vie.',
		}),
	).toBeInTheDocument();
});
