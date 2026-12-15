/** @format */

import { type NextRequest, NextResponse } from 'next/server';
import { authenticateTranslateToken, checkTranslateRateLimit, TIER_LIMITS, type RateLimitDecision, type TranslateTier } from '@/lib/access';
import { executeLibreTranslate, fetchEngineLanguages, TranslateEngineError } from '@/lib/engine';

export const dynamic = 'force-dynamic';

function buildApiHeaders(origin: string | null, tier?: TranslateTier, rate?: RateLimitDecision): Record<string, string> {
	const headers: Record<string, string> = {
		'Access-Control-Allow-Origin': origin || '*',
		'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
		'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-API-Key',
		Vary: 'Origin',
	};
	if (tier) {
		headers['X-Translate-Tier'] = tier;
	}
	if (rate) {
		headers['X-RateLimit-Limit'] = String(rate.limit);
		headers['X-RateLimit-Remaining'] = String(rate.remaining);
		headers['X-RateLimit-Reset'] = String(rate.resetEpochSeconds);
		if (!rate.allowed && rate.retryAfterSeconds > 0) {
			headers['Retry-After'] = String(rate.retryAfterSeconds);
		}
	}
	return headers;
}

export async function OPTIONS(req: NextRequest) {
	return new NextResponse(null, {
		status: 204,
		headers: buildApiHeaders(req.headers.get('origin')),
	});
}

export async function GET(req: NextRequest) {
	const origin = req.headers.get('origin');
	try {
		const authResult = await authenticateTranslateToken(req);
		if (!authResult.ok) {
			return NextResponse.json({ error: authResult.error, code: authResult.code }, { status: authResult.status, headers: buildApiHeaders(origin) });
		}

		const limits = {
			...TIER_LIMITS[authResult.tier],
			apiRequestsPerMinute: authResult.apiRequestsPerMinute,
		};
		const rate = checkTranslateRateLimit(`api-token:${authResult.tokenId}`, limits.apiRequestsPerMinute);
		if (!rate.allowed) {
			return NextResponse.json(
				{
					error: `Too Many Requests: ${authResult.tier} tier API limit exceeded (${limits.apiRequestsPerMinute} requests/minute).`,
					code: 'RATE_LIMIT_EXCEEDED',
					retryAfterSeconds: rate.retryAfterSeconds,
				},
				{ status: 429, headers: buildApiHeaders(origin, authResult.tier, rate) }
			);
		}

		const { languages, engineReady, warmingUp, nllbReady } = await fetchEngineLanguages();

		return NextResponse.json(
			{
				status: 'ok',
				tier: authResult.tier,
				activePlan: authResult.activePlan,
				limits,
				engineReady,
				nllbReady,
				warmingUp,
				languages,
			},
			{ status: 200, headers: buildApiHeaders(origin, authResult.tier, rate) }
		);
	} catch (error) {
		console.error('GET /api Translate Error:', error);
		return NextResponse.json({ error: 'Internal Server Error', code: 'INTERNAL_ERROR' }, { status: 500, headers: buildApiHeaders(origin) });
	}
}

export async function POST(req: NextRequest) {
	const origin = req.headers.get('origin');
	try {
		const authResult = await authenticateTranslateToken(req);
		if (!authResult.ok) {
			return NextResponse.json({ error: authResult.error, code: authResult.code }, { status: authResult.status, headers: buildApiHeaders(origin) });
		}

		const effectiveRpm = authResult.apiRequestsPerMinute;
		const rate = checkTranslateRateLimit(`api-token:${authResult.tokenId}`, effectiveRpm);
		if (!rate.allowed) {
			return NextResponse.json(
				{
					error: `Too Many Requests: ${authResult.tier} tier API limit exceeded (${effectiveRpm} requests/minute).`,
					code: 'RATE_LIMIT_EXCEEDED',
					retryAfterSeconds: rate.retryAfterSeconds,
				},
				{ status: 429, headers: buildApiHeaders(origin, authResult.tier, rate) }
			);
		}

		const body = await req.json().catch(() => null);
		if (!body || typeof body !== 'object') {
			return NextResponse.json({ error: 'Invalid JSON request body.', code: 'INVALID_JSON' }, { status: 400, headers: buildApiHeaders(origin, authResult.tier, rate) });
		}

		const rawText = body.text !== undefined ? body.text : body.q;
		const rawTarget = body.target !== undefined ? body.target : body.to;
		const rawSource = body.source !== undefined ? body.source : body.from;
		const rawFormat = body.format === 'html' ? 'html' : 'text';
		const rawAlternatives = body.alternatives !== undefined ? Number(body.alternatives) : authResult.tier === 'premium' ? 3 : 0;

		if (!rawTarget || typeof rawTarget !== 'string') {
			return NextResponse.json(
				{ error: 'Field "target" (or "to") is required (e.g. "nl", "es", "en").', code: 'MISSING_TARGET' },
				{ status: 400, headers: buildApiHeaders(origin, authResult.tier, rate) }
			);
		}

		const result = await executeLibreTranslate({
			text: rawText,
			source: typeof rawSource === 'string' ? rawSource : 'auto',
			target: rawTarget,
			format: rawFormat,
			alternatives: rawAlternatives,
			tier: authResult.tier,
		});

		return NextResponse.json(result, {
			status: 200,
			headers: buildApiHeaders(origin, authResult.tier, rate),
		});
	} catch (error) {
		if (error instanceof TranslateEngineError) {
			return NextResponse.json({ error: error.message, code: error.code }, { status: error.status, headers: buildApiHeaders(origin) });
		}
		console.error('POST /api Translate Error:', error);
		return NextResponse.json({ error: 'Internal Server Error', code: 'INTERNAL_ERROR' }, { status: 500, headers: buildApiHeaders(origin) });
	}
}
