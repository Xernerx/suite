/** @format */

import type { Metadata } from 'next';

export const metadata: Metadata = {
	title: 'Translate API & Neural Localization Reference',
	description: 'Developer documentation for the Xernerx Translate API, 200+ language neural translation, batch string arrays, beam-search alternatives, and token authentication.',
	alternates: { canonical: '/translate' },
	openGraph: {
		title: 'Xernerx Docs | Translate API & Neural Localization Reference',
		description: 'Developer documentation for the Xernerx Translate API, 200+ language neural translation, batch string arrays, beam-search alternatives, and token authentication.',
		url: 'https://docs.xernerx.com/translate',
		siteName: 'Xernerx Docs',
		images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Xernerx Docs — Translate API' }],
		type: 'website',
	},
	twitter: {
		card: 'summary_large_image',
		title: 'Xernerx Docs | Translate API & Neural Localization Reference',
		description: 'Developer documentation for the Xernerx Studios Translate API, 200+ language neural translation, and token quotas.',
		images: ['/opengraph-image'],
	},
};

export default function TranslateDocsLayout({ children }: { children: React.ReactNode }) {
	return children;
}
