import { fireEvent, render, screen, within } from '@testing-library/react';
import SiteSearch from './siteSearch';

beforeEach(() => {
	HTMLDialogElement.prototype.showModal = function () {
		this.setAttribute('open', '');
	};
	HTMLDialogElement.prototype.close = function () {
		this.removeAttribute('open');
	};
});
it('finds services without accents and closes with Escape after text entry', () => {
	const onOpen = jest.fn();
	render(<SiteSearch onOpen={onOpen} />);
	fireEvent.click(screen.getByRole('button', { name: 'Rechercher dans le site' }));
	expect(onOpen).toHaveBeenCalledTimes(1);
	const search = screen.getByRole('searchbox');
	expect(search).toHaveFocus();
	fireEvent.change(search, { target: { value: 'decoration' } });
	const dialog = screen.getByRole('dialog');
	expect(within(dialog).getAllByRole('link')).toHaveLength(1);
	expect(within(dialog).getByRole('link', { name: 'Conseil en décoration' })).toHaveAttribute(
		'href',
		'/services/conseil-en-decoration',
	);
	fireEvent.keyDown(search, { key: 'Escape' });
	expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
});
it('reports no results instead of offering a dead destination', () => {
	render(<SiteSearch onOpen={() => {}} />);
	fireEvent.click(screen.getByRole('button', { name: 'Rechercher dans le site' }));
	fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'xyznonexistent' } });
	expect(within(screen.getByRole('dialog')).queryByRole('link')).not.toBeInTheDocument();
	expect(screen.getByRole('status')).toHaveTextContent('0 résultat');
});
