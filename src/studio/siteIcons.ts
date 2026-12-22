import type { Metadata } from 'next';

const faviconSizes = [16, 32, 96];
const appleIconSizes = [57, 60, 72, 76, 114, 120, 144, 152, 180];

export const siteIcons = {
	icons: {
		icon: [
			{ url: '/favicon.ico', sizes: '16x16 32x32 48x48', type: 'image/x-icon' },
			...faviconSizes.map((size) => ({
				url: `/favicons/favicon-${size}x${size}.png`,
				sizes: `${size}x${size}`,
				type: 'image/png',
			})),
		],
		apple: appleIconSizes.map((size) => ({
			url: `/favicons/apple-icon-${size}x${size}.png`,
			sizes: `${size}x${size}`,
			type: 'image/png',
		})),
	},
	manifest: '/favicons/site.webmanifest',
	other: {
		'msapplication-config': '/favicons/browserconfig.xml',
		'msapplication-TileImage': '/favicons/ms-icon-144x144.png',
	},
} satisfies Pick<Metadata, 'icons' | 'manifest' | 'other'>;
