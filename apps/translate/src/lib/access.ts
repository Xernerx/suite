/** @format */

import type { NextRequest } from 'next/server';
import { database } from '@xernerx/lib/server';
import { BOT_API_REQUESTS_PER_MINUTE, TIER_LIMITS, type TranslateTier, type TranslateTierLimits } from './tiers';

export { BOT_API_REQUESTS_PER_MINUTE, TIER_LIMITS, type TranslateTier, type TranslateTierLimits };

export interface RateLimitDecision {
	allowed: boolean;
	limit: number;
	remaining: number;
	resetEpochSeconds: number;
	retryAfterSeconds: number;
}

const WINDOW_MS = 60 * 1000;
const rateBuckets = new Map<string, { count: number; resetAt: number }>();
let lastPruneAt = Date.now();

export function checkTranslateRateLimit(bucketKey: string, limitPerMinute: number): RateLimitDecision {
	const now = Date.now();
	if (now - lastPruneAt > 5 * WINDOW_MS) {
		lastPruneAt = now;
		for (const [k, entry] of rateBuckets.entries()) {
			if (now >= entry.resetAt) {
				rateBuckets.delete(k);
			}
		}
	}

	const existing = rateBuckets.get(bucketKey);
	if (!existing || now >= existing.resetAt) {
		const resetAt = now + WINDOW_MS;
		rateBuckets.set(bucketKey, { count: 1, resetAt });
		return {
			allowed: true,
			limit: limitPerMinute,
			remaining: Math.max(0, limitPerMinute - 1),
			resetEpochSeconds: Math.ceil(resetAt / 1000),
			retryAfterSeconds: 0,
		};
	}

	existing.count += 1;
	const allowed = existing.count <= limitPerMinute;
	const remaining = Math.max(0, limitPerMinute - existing.count);
	const retryAfterSeconds = allowed ? 0 : Math.max(1, Math.ceil((existing.resetAt - now) / 1000));

	return {
		allowed,
		limit: limitPerMinute,
		remaining,
		resetEpochSeconds: Math.ceil(existing.resetAt / 1000),
		retryAfterSeconds,
	};
}

export function extractClientIp(headersList: Headers): string {
	const cfConnecting = headersList.get('cf-connecting-ip');
	if (cfConnecting && cfConnecting.trim()) return cfConnecting.trim();
	const forwardedFor = headersList.get('x-forwarded-for');
	if (forwardedFor && forwardedFor.trim()) return forwardedFor.split(',')[0].trim();
	const realIp = headersList.get('x-real-ip');
	if (realIp && realIp.trim()) return realIp.trim();
	return '127.0.0.1';
}

function isIpAllowed(clientIp: string | undefined | null, allowedIps: unknown): boolean {
	if (!Array.isArray(allowedIps) || allowedIps.length === 0) return true;
	const cleanList = allowedIps.map((ip) => String(ip || '').trim()).filter(Boolean);
	if (cleanList.length === 0) return true;
	if (!clientIp) return true;
	const normalizedClient = String(clientIp)
		.trim()
		.replace(/^::ffff:/i, '');
	if (process.env.ENVIRONMENT?.toLowerCase() === 'development' && (normalizedClient === '127.0.0.1' || normalizedClient === '::1')) {
		return true;
	}
	return cleanList.some((allowed) => {
		const normAllowed = allowed.replace(/^::ffff:/i, '');
		if (normAllowed === normalizedClient || normAllowed === '*') return true;
		if (normAllowed.endsWith('.*')) {
			const prefix = normAllowed.slice(0, -1);
			return normalizedClient.startsWith(prefix);
		}
		return false;
	});
}

export async function resolveUsersPremiumStatus(userIds: string[]): Promise<{ isPremium: boolean; activePlan: string | null }> {
	const cleanIds = Array.from(new Set((userIds || []).map((id) => String(id || '').trim()).filter(Boolean)));
	if (cleanIds.length === 0) {
		return { isPremium: false, activePlan: null };
	}

	const db = await database('xernerx');
	const UserModel = (db.models.users as any)?.User;
	const SubscriptionModel = (db.models.users as any)?.Subscription;

	const userDocs = UserModel
		? await UserModel.find({ id: { $in: cleanIds } })
				.select('id blacklisted services staffSubscription')
				.lean()
				.catch(() => [])
		: [];

	const blockedSet = new Set<string>();
	for (const u of userDocs || []) {
		if (u?.blacklisted || u?.services === false) {
			blockedSet.add(String(u.id));
			continue;
		}
		if (u?.staffSubscription) {
			return { isPremium: true, activePlan: 'staff' };
		}
	}

	const eligibleIds = cleanIds.filter((id) => !blockedSet.has(id));
	if (eligibleIds.length === 0 || !SubscriptionModel) {
		return { isPremium: false, activePlan: null };
	}

	const nowMs = Date.now();
	const subs = await SubscriptionModel.find({ ownerId: { $in: eligibleIds } })
		.lean()
		.catch(() => []);

	for (const sub of subs || []) {
		if (!sub) continue;
		if (sub.stripeSubscriptionId === 'staff_infinite_sub') {
			return { isPremium: true, activePlan: String(sub.priceId || 'ultra') };
		}
		const status = String(sub.status || '').toLowerCase();
		const endMs = sub.currentPeriodEnd ? new Date(sub.currentPeriodEnd).getTime() : 0;
		if ((status === 'active' || status === 'trialing') && !Number.isNaN(endMs) && endMs > nowMs) {
			return { isPremium: true, activePlan: String(sub.priceId || 'premium') };
		}
	}

	return { isPremium: false, activePlan: null };
}

export type TokenAuthResult =
	| {
			ok: true;
			tokenId: string;
			tokenName: string;
			botId: string | null;
			owners: string[];
			tier: TranslateTier;
			activePlan: string | null;
			apiRequestsPerMinute: number;
	  }
	| {
			ok: false;
			status: number;
			code: string;
			error: string;
	  };

export async function authenticateTranslateToken(req: NextRequest): Promise<TokenAuthResult> {
	const authHeader = req.headers.get('authorization') || '';
	const apiKeyHeader = req.headers.get('x-api-key') || '';
	const rawToken = authHeader.toLowerCase().startsWith('bearer ') ? authHeader.slice(7).trim() : apiKeyHeader.trim();

	if (!rawToken) {
		return {
			ok: false,
			status: 401,
			code: 'TOKEN_REQUIRED',
			error: 'Unauthorized: Bearer API token required. Pass Authorization: Bearer <token> using a token with Translate API permission enabled.',
		};
	}

	const db = await database('xernerx');
	const TokenModel = (db.models.users as any)?.Token;
	if (!TokenModel) {
		return { ok: false, status: 500, code: 'DB_UNAVAILABLE', error: 'Token storage unavailable' };
	}

	const tokenDoc = await TokenModel.findOneAndUpdate({ id: rawToken }, { $inc: { requestCount: 1 }, $set: { lastUsedAt: new Date() } }, { returnDocument: 'after' }).lean();

	if (!tokenDoc) {
		return { ok: false, status: 401, code: 'INVALID_TOKEN', error: 'Unauthorized: Invalid API token' };
	}

	if (tokenDoc.expiresAt) {
		const expMs = new Date(tokenDoc.expiresAt).getTime();
		if (!Number.isNaN(expMs) && expMs <= Date.now()) {
			return { ok: false, status: 401, code: 'TOKEN_EXPIRED', error: 'Unauthorized: API token has expired' };
		}
	}

	const clientIp = extractClientIp(req.headers);
	if (!isIpAllowed(clientIp, tokenDoc.allowedIps)) {
		return { ok: false, status: 403, code: 'IP_NOT_ALLOWED', error: 'Forbidden: Client IP is not in this token allowlist' };
	}

	if (tokenDoc.status === 'inactive' || tokenDoc.status === 'suspended') {
		return { ok: false, status: 403, code: 'TOKEN_DISABLED', error: `Forbidden: API token is ${tokenDoc.status}` };
	}

	const owners: string[] = Array.isArray(tokenDoc.owners) ? tokenDoc.owners.map(String).filter(Boolean) : [];
	if (owners.length > 0 && (db.models.users as any)?.User) {
		const blacklistedOwner = await (db.models.users as any).User.findOne({ id: { $in: owners }, blacklisted: true })
			.select('id')
			.lean()
			.catch(() => null);
		if (blacklistedOwner) {
			return { ok: false, status: 403, code: 'OWNER_SUSPENDED', error: 'Forbidden: Token owner account is suspended' };
		}
	}

	if (!tokenDoc.permissions?.translate) {
		return {
			ok: false,
			status: 403,
			code: 'TRANSLATE_PERMISSION_REQUIRED',
			error: 'Forbidden: This API token does not have Translate API access (translate: true). This permission can only be granted in the Xernerx Admin Panel.',
		};
	}

	const { isPremium, activePlan } = await resolveUsersPremiumStatus(owners);
	const tier: TranslateTier = isPremium ? 'premium' : 'free';
	const isBotOrElevated = Boolean(tokenDoc.botId || tokenDoc.permissions?.secure);
	const apiRequestsPerMinute = isBotOrElevated ? Math.max(TIER_LIMITS[tier].apiRequestsPerMinute, BOT_API_REQUESTS_PER_MINUTE) : TIER_LIMITS[tier].apiRequestsPerMinute;

	return {
		ok: true,
		tokenId: String(tokenDoc.id),
		tokenName: String(tokenDoc.name || ''),
		botId: tokenDoc.botId ? String(tokenDoc.botId) : null,
		owners,
		tier,
		activePlan,
		apiRequestsPerMinute,
	};
}
