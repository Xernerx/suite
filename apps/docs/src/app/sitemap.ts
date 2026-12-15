/** @format */

import { MetadataRoute } from 'next';

export const revalidate = 3600;

const PUBLISHED_PACKAGES = ['xernerx', '@xernerx/framework', '@xernerx/commands', '@xernerx/hooks', '@xernerx/stats', '@xernerx/websocket', '@xernerx/terminal', '@xernerx/extension-builder'];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	const baseUrl = 'https://docs.xernerx.com';
	const now = new Date();

	return [
		{ url: baseUrl, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
		{ url: `${baseUrl}/packages`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
		...PUBLISHED_PACKAGES.map((pkg) => ({
			url: `${baseUrl}/packages/${pkg}`,
			lastModified: now,
			changeFrequency: 'weekly' as const,
			priority: 0.85,
		})),
		{ url: `${baseUrl}/api`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
		{ url: `${baseUrl}/api/v1`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
		{ url: `${baseUrl}/websocket`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
		{ url: `${baseUrl}/translate`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
		{ url: `${baseUrl}/cdn`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
	];
}
