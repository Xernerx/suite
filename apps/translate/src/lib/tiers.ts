/** @format */

export type TranslateTier = 'free' | 'premium';

export interface TranslateTierLimits {
	maxCharacters: number;
	maxBatchItems: number;
	webRequestsPerMinute: number;
	apiRequestsPerMinute: number;
	allowHtmlFormat: boolean;
	maxAlternatives: number;
}

export const BOT_API_REQUESTS_PER_MINUTE = 3000;

export const TIER_LIMITS: Record<TranslateTier, TranslateTierLimits> = {
	free: {
		maxCharacters: 2500,
		maxBatchItems: 10,
		webRequestsPerMinute: 25,
		apiRequestsPerMinute: 60,
		allowHtmlFormat: false,
		maxAlternatives: 0,
	},
	premium: {
		maxCharacters: 25000,
		maxBatchItems: 100,
		webRequestsPerMinute: 120,
		apiRequestsPerMinute: 300,
		allowHtmlFormat: true,
		maxAlternatives: 3,
	},
};
