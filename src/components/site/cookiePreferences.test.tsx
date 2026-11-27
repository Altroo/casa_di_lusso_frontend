import { fireEvent, render, screen } from '@testing-library/react';
import CookiePreferences from './cookiePreferences';
import ShowroomVideo from './showroomVideo';
import { fallbackContent } from '@/data/fallbackContent';
import { youtubeConsentKey, youtubeVideoId } from '@/utils/privacyPreferences';

beforeEach(() => localStorage.clear());

it('stores the chosen preference only on save and restores it after remount', () => {
	const { unmount } = render(<CookiePreferences />);
	fireEvent.click(screen.getByRole('checkbox'));
	expect(localStorage.getItem(youtubeConsentKey)).toBeNull();
	fireEvent.click(screen.getByRole('button', { name: 'Enregistrer mes préférences' }));
	expect(localStorage.getItem(youtubeConsentKey)).toBe('true');
	expect(screen.getByRole('status')).toHaveTextContent('ont été enregistrées');
	unmount();
	render(<CookiePreferences />);
	expect(screen.getByRole('checkbox')).toBeChecked();
});
it('does not report success when the browser refuses storage', () => {
	const spy = jest.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
		throw new Error('Storage blocked');
	});
	render(<CookiePreferences />);
	fireEvent.click(screen.getByRole('button', { name: 'Enregistrer mes préférences' }));
	expect(screen.getByRole('status')).toHaveTextContent('n’a pas été mémorisé');
	spy.mockRestore();
});
it('loads a YouTube embed only after the visitor explicitly accepts playback', () => {
	const { container } = render(
		<ShowroomVideo settings={{ ...fallbackContent.settings, video_url: 'https://youtu.be/dQw4w9WgXcQ' }} />,
	);
	expect(container.querySelector('iframe')).toBeNull();
	fireEvent.click(screen.getByRole('button', { name: 'Lire la présentation de Casa di Lusso' }));
	expect(container.querySelector('iframe')).toBeNull();
	fireEvent.click(screen.getByRole('button', { name: 'Lire la vidéo YouTube' }));
	expect(container.querySelector('iframe')).toHaveAttribute(
		'src',
		'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1',
	);
	expect(localStorage.getItem(youtubeConsentKey)).toBeNull();
});
it('uses a saved choice but still waits for playback before loading YouTube', () => {
	localStorage.setItem(youtubeConsentKey, 'true');
	const { container } = render(
		<ShowroomVideo
			settings={{ ...fallbackContent.settings, video_url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' }}
		/>,
	);
	expect(container.querySelector('iframe')).toBeNull();
	fireEvent.click(screen.getByRole('button', { name: 'Lire la présentation de Casa di Lusso' }));
	expect(container.querySelector('iframe')).toBeInTheDocument();
});
it('recognizes YouTube URLs without trusting lookalike hosts or invalid identifiers', () => {
	expect(youtubeVideoId('https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ')).toBe('dQw4w9WgXcQ');
	for (const url of [
		'https://youtube.com.attacker.test/watch?v=dQw4w9WgXcQ',
		'javascript:alert(1)',
		'https://youtu.be/invalid',
		'/video.mp4',
	])
		expect(youtubeVideoId(url)).toBeNull();
});
