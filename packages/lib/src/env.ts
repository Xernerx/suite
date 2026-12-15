/** @format */

export const ENV = {
	// Server-side only
	DOMAIN: process.env.DOMAIN || 'xernerx.com',
	ENVIRONMENT: process.env.ENVIRONMENT || 'DEVELOPMENT',
	NEXT_PUBLIC_BASE_URL: process.env.NEXT_PUBLIC_BASE_URL || 'xernerx.com',
};

export function resolveSuiteEnvironment(rawHost?: string | null): 'dev' | 'canary' | 'public' {
	const host = (rawHost || '').split(',')[0].trim().toLowerCase();
	if (host) {
		if (host.includes('.canary.')) return 'canary';
		const isIp = /^(?:[0-9]{1,3}\.){3}[0-9]{1,3}(?::\d+)?$/.test(host);
		if (host.includes('.dev.') || host.includes('localhost') || host.includes('127.0.0.1') || isIp) {
			return 'dev';
		}
		return 'public';
	}
	const fallback = process.env.ENVIRONMENT?.toLowerCase();
	if (fallback === 'development' || fallback === 'dev') return 'dev';
	if (fallback === 'canary') return 'canary';
	return 'public';
}
