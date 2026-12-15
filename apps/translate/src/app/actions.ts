/** @format */
'use server';

import { headers } from 'next/headers';
import { getServerSession } from 'next-auth';
import { auth } from '@xernerx/lib';
import { checkTranslateRateLimit, extractClientIp, resolveUsersPremiumStatus, TIER_LIMITS, type TranslateTier, type TranslateTierLimits } from '@/lib/access';
import { executeLibreTranslate, fetchEngineLanguages, TranslateEngineError, type TranslateExecutionResult } from '@/lib/engine';
import type { TranslateLanguage } from '@/lib/languages';

export interface WebTranslateContext {
	authenticated: boolean;
	tier: TranslateTier;
	activePlan: string | null;
	limits: TranslateTierLimits;
	languages: TranslateLanguage[];
	engineReady: boolean;
	warmingUp: boolean;
}

export async function getWebTranslateContextAction(): Promise<WebTranslateContext> {
	const session = await getServerSession(auth);
	const userId = (session?.user as { id?: string } | undefined)?.id || '';

	const [premiumStatus, engineCatalog] = await Promise.all([userId ? resolveUsersPremiumStatus([userId]) : Promise.resolve({ isPremium: false, activePlan: null }), fetchEngineLanguages()]);

	const tier: TranslateTier = premiumStatus.isPremium ? 'premium' : 'free';

	return {
		authenticated: Boolean(userId),
		tier,
		activePlan: premiumStatus.activePlan,
		limits: TIER_LIMITS[tier],
		languages: engineCatalog.languages,
		engineReady: engineCatalog.engineReady,
		warmingUp: engineCatalog.warmingUp,
	};
}

export type WebTranslateResponse =
	| {
			ok: true;
			result: TranslateExecutionResult;
	  }
	| {
			ok: false;
			code: string;
			error: string;
	  };

export async function translateWebTextAction(payload: { text: string; source?: string; target: string; format?: 'text' | 'html'; includeAlternatives?: boolean }): Promise<WebTranslateResponse> {
	try {
		const [session, headersList] = await Promise.all([getServerSession(auth), headers()]);
		const userId = (session?.user as { id?: string } | undefined)?.id || '';
		const clientIp = extractClientIp(headersList);

		const { isPremium } = userId ? await resolveUsersPremiumStatus([userId]) : { isPremium: false };
		const tier: TranslateTier = isPremium ? 'premium' : 'free';
		const limits = TIER_LIMITS[tier];

		const rateKey = userId ? `web-user:${userId}` : `web-ip:${clientIp}`;
		const rate = checkTranslateRateLimit(rateKey, limits.webRequestsPerMinute);
		if (!rate.allowed) {
			return {
				ok: false,
				code: 'RATE_LIMIT_EXCEEDED',
				error: `Rate limit reached (${limits.webRequestsPerMinute} requests/min on ${tier} tier). Try again in ${rate.retryAfterSeconds}s.`,
			};
		}

		const result = await executeLibreTranslate({
			text: String(payload.text ?? ''),
			source: payload.source || 'auto',
			target: payload.target,
			format: payload.format === 'html' ? 'html' : 'text',
			alternatives: tier === 'premium' && payload.includeAlternatives !== false ? 3 : 0,
			tier,
		});

		return { ok: true, result };
	} catch (error) {
		if (error instanceof TranslateEngineError) {
			return {
				ok: false,
				code: error.code,
				error: error.message,
			};
		}
		console.error('translateWebTextAction Error:', error);
		return {
			ok: false,
			code: 'INTERNAL_ERROR',
			error: 'Translation request failed unexpectedly.',
		};
	}
}
