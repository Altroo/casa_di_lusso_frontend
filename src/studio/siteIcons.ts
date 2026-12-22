import type { Metadata } from 'next';

const faviconSizes = [16, 32, 96];
const appleIconSizes = [57, 60, 72, 76, 114, 120, 144, 152, 180];
const versioned = (url: string) => `${url}?v=2`;

export const siteIcons = {
	icons: {
		icon: [
			{ url: versioned('/favicon.ico'), sizes: '16x16 32x32 48x48', type: 'image/x-icon' },
			...faviconSizes.map((size) => ({
				url: versioned(`/favicons/favicon-${size}x${size}.png`),
				sizes: `${size}x${size}`,
				type: 'image/png',
			})),
		],
		apple: appleIconSizes.map((size) => ({
			url: versioned(`/favicons/apple-icon-${size}x${size}.png`),
			sizes: `${size}x${size}`,
			type: 'image/png',
		})),
	},
	manifest: versioned('/favicons/site.webmanifest'),
	other: {
		'msapplication-config': versioned('/favicons/browserconfig.xml'),
		'msapplication-TileImage': versioned('/favicons/ms-icon-144x144.png'),
	},
} satisfies Pick<Metadata, 'icons' | 'manifest' | 'other'>;
