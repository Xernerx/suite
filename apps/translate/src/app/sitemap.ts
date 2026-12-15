/** @format */

import { MetadataRoute } from 'next';

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	const baseUrl = 'https://translate.xernerx.com';
	const now = new Date();

	return [{ url: baseUrl, lastModified: now, changeFrequency: 'daily', priority: 1.0 }];
}
