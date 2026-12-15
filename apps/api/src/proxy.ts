/** @format */

import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { proxy as i18nProxyHandler } from '@xernerx/lib';

// --- IN-MEMORY RATE LIMITER CACHE ---
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

// Configuration: 100 requests per 1 minute window per IP (600/min for first-party browser sessions)
const WINDOW_MS = 60 * 1000;
const MAX_REQUESTS = 100;
const SESSION_MAX_REQUESTS = 600;

const TRUSTED_SUITE_SUBDOMAINS = new Set(['www', 'api', 'cdn', 'account', 'app', 'docs', 'admin', 'info', 'store', 'portal', 'hosting', 'haste', 'blog', 'panel', 'translate']);

function isAllowedSuiteHostname(hostname: string): boolean {
	if (!hostname) return false;
	const clean = hostname.toLowerCase();
	const baseDomain = (process.env.DOMAIN || 'xernerx.com').toLowerCase();

	if (clean === baseDomain || clean === `canary.${baseDomain}` || clean === `dev.${baseDomain}`) {
		return true;
	}

	for (const suffix of [`.${baseDomain}`, `.canary.${baseDomain}`, `.dev.${baseDomain}`]) {
		if (clean.endsWith(suffix)) {
			const sub = clean.slice(0, -suffix.length);
			if (TRUSTED_SUITE_SUBDOMAINS.has(sub)) {
				return true;
			}
		}
	}

	return false;
}

// Cleanup old entries every 5 minutes to prevent memory bloat
setInterval(
	() => {
		const now = Date.now();
		for (const [ip, data] of rateLimitMap.entries()) {
			if (now > data.resetTime) {
				rateLimitMap.delete(ip);
			}
		}
	},
	5 * 60 * 1000
);

export async function proxy(req: NextRequest) {
	const origin = req.headers.get('origin') || '';
	const host = req.headers.get('host') || '';

	// Safely extract hostnames
	let originHostname = '';
	if (origin) {
		try {
			originHostname = new URL(origin).hostname;
		} catch (e) {}
	}
	const hostNameOnly = host.split(':')[0];

	const isAuthorizedOrigin = isAllowedSuiteHostname(originHostname);
	const isAuthorizedHost = isAllowedSuiteHostname(hostNameOnly);

	// Explicitly identify trusted frontends (browsers send Origin)
	const isLocalDevOrigin =
		process.env.ENVIRONMENT?.toLowerCase() === 'development' && (originHostname === 'localhost' || originHostname === '127.0.0.1' || /^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/.test(originHostname));

	// Browsers don't send Origin headers on same-origin GET requests.
	// If origin is missing, but they sent Next-Auth session cookies and the host is trusted, it's a browser.
	const hasSessionCookie = req.cookies.has('next-auth.session-token') || req.cookies.has('__Secure-next-auth.session-token');
	const isSameOriginBrowser = !origin && isAuthorizedHost && hasSessionCookie;

	const isTrustedFrontend = isAuthorizedOrigin || isLocalDevOrigin || isSameOriginBrowser;
	const allowedCorsOrigin = isAuthorizedOrigin || isLocalDevOrigin ? origin : 'https://xernerx.com';

	const errorResponse = (message: string, status: number) => {
		const headers: Record<string, string> = {
			'Content-Type': 'application/json',
			'Access-Control-Allow-Origin': origin ? allowedCorsOrigin : '*',
			Vary: 'Origin',
		};
		if (isAuthorizedOrigin || isLocalDevOrigin) {
			headers['Access-Control-Allow-Credentials'] = 'true';
		}
		return new NextResponse(JSON.stringify({ error: message }), {
			status,
			headers,
		});
	};

	// --- IP RATE LIMITING CHECK (Applied to all non-loopback API traffic) ---
	const forwardedFor = req.headers.get('x-forwarded-for');
	const realIp = req.headers.get('x-real-ip');
	const ip = forwardedFor ? forwardedFor.split(',')[0].trim() : realIp || '127.0.0.1';

	const hasMobileBearer = Boolean(req.headers.get('authorization')?.startsWith('Bearer xrx_mob_'));
	const isLoopback = ip === '127.0.0.1' || ip === '::1' || ip === '::ffff:127.0.0.1' || process.env.ENVIRONMENT?.toLowerCase() === 'development' || hostNameOnly.includes('.dev.');
	const isAuthenticatedFrontendSession = isTrustedFrontend || hasMobileBearer;
	const effectiveMaxRequests = isAuthenticatedFrontendSession ? SESSION_MAX_REQUESTS : MAX_REQUESTS;
	const rateBucketKey = isAuthenticatedFrontendSession ? `sess:${ip}` : `pub:${ip}`;

	let rateLimitRemaining = effectiveMaxRequests;
	let rateLimitResetSec = Math.ceil((Date.now() + WINDOW_MS) / 1000);

	if (!isLoopback) {
		const now = Date.now();
		const clientRate = rateLimitMap.get(rateBucketKey);

		if (!clientRate || now > clientRate.resetTime) {
			const resetTime = now + WINDOW_MS;
			rateLimitMap.set(rateBucketKey, { count: 1, resetTime });
			rateLimitRemaining = effectiveMaxRequests - 1;
			rateLimitResetSec = Math.ceil(resetTime / 1000);
		} else {
			clientRate.count++;
			rateLimitRemaining = Math.max(0, effectiveMaxRequests - clientRate.count);
			rateLimitResetSec = Math.ceil(clientRate.resetTime / 1000);
			if (clientRate.count > effectiveMaxRequests) {
				const retryAfterSec = Math.max(1, Math.ceil((clientRate.resetTime - now) / 1000));
				const res429 = errorResponse(`Too Many Requests: Rate limit exceeded (${effectiveMaxRequests} requests per minute)`, 429);
				res429.headers.set('X-RateLimit-Limit', String(effectiveMaxRequests));
				res429.headers.set('X-RateLimit-Remaining', '0');
				res429.headers.set('X-RateLimit-Reset', String(rateLimitResetSec));
				res429.headers.set('Retry-After', String(retryAfterSec));
				return res429;
			}
		}
	}

	// 1. MUST HANDLE CORS PREFLIGHT FIRST
	if (req.method === 'OPTIONS') {
		const preflightHeaders = new Headers();
		preflightHeaders.set('Access-Control-Allow-Origin', origin ? allowedCorsOrigin : '*');
		if (isAuthorizedOrigin || isLocalDevOrigin) {
			preflightHeaders.set('Access-Control-Allow-Credentials', 'true');
		}
		preflightHeaders.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH, OPTIONS');
		const requestedHeaders = req.headers.get('access-control-request-headers');
		preflightHeaders.set('Access-Control-Allow-Headers', requestedHeaders || 'Content-Type, Authorization, Cookie');
		preflightHeaders.set('Vary', 'Origin');
		return new NextResponse(null, { headers: preflightHeaders, status: 200 });
	}

	const isSecureRoute = req.nextUrl.pathname.startsWith('/secure');
	const isStripeWebhook = req.nextUrl.pathname.startsWith('/secure/webhooks/stripe');
	const isValidationRoute = req.nextUrl.pathname === '/secure/validate/token' || req.nextUrl.pathname === '/secure/auth/mobile/validate';
	const isPublicMobileAuthRoute =
		req.nextUrl.pathname === '/secure/auth/mobile/oauth/start' ||
		req.nextUrl.pathname === '/secure/auth/mobile/oauth/callback' ||
		req.nextUrl.pathname === '/secure/auth/mobile/handoff' ||
		req.nextUrl.pathname === '/secure/auth/mobile/exchange' ||
		req.nextUrl.pathname === '/secure/auth/approval' ||
		req.nextUrl.pathname === '/secure/auth/qr';

	// 2. Intercept and secure the /secure/ routes
	if (isSecureRoute && !isStripeWebhook && !isValidationRoute) {
		const authHeader = req.headers.get('authorization');
		const token = authHeader?.startsWith('Bearer ') ? authHeader.split(' ')[1] : null;

		if (token && token.startsWith('xrx_mob_')) {
			// PATH A1: First-party Xernerx Mobile Device Session Bearer Token -> Validate against MobileSession
			try {
				let validationUrl = `${req.nextUrl.origin}/secure/auth/mobile/validate`;
				if (process.env.ENVIRONMENT?.toLowerCase() === 'development') {
					const port = req.nextUrl.port || process.env.PORT || '3000';
					validationUrl = `http://127.0.0.1:${port}/secure/auth/mobile/validate`;
				}

				const mobileRes = await fetch(validationUrl, {
					method: 'POST',
					headers: { 'Content-Type': 'application/json' },
					body: JSON.stringify({ token }),
				});

				if (!mobileRes.ok) {
					const errPayload = await mobileRes.json().catch(() => ({}));
					return errorResponse(errPayload?.error || 'Unauthorized: Mobile session expired or revoked', 401);
				}

				const mobileData = await mobileRes.json();
				if (!mobileData?.valid || !mobileData?.userId) {
					return errorResponse('Unauthorized: Invalid mobile session', 401);
				}
			} catch (error) {
				console.error('Mobile session validation error:', error);
				return errorResponse('Internal Server Error', 500);
			}
		} else if (token) {
			// PATH A2: System/API Token provided (API Clients, cURL, Postman) -> Validate it
			try {
				let validationUrl = `${req.nextUrl.origin}/secure/validate/token`;

				// Case-insensitive check for development to fix local SSL loopback issues
				if (process.env.ENVIRONMENT?.toLowerCase() === 'development') {
					const port = req.nextUrl.port || process.env.PORT || '3000';
					validationUrl = `http://127.0.0.1:${port}/secure/validate/token`;
				}

				const tokenRes = await fetch(validationUrl, {
					method: 'POST',
					headers: { 'Content-Type': 'application/json' },
					body: JSON.stringify({ token, clientIp: ip }),
				});

				if (!tokenRes.ok) {
					const errPayload = await tokenRes.json().catch(() => ({}));
					if (errPayload?.expired) {
						return errorResponse('Unauthorized: Token has expired', 401);
					}
					return errorResponse('Unauthorized: Invalid Token', 401);
				}

				const tokenData = await tokenRes.json();

				if (tokenData.ipBlocked) {
					return errorResponse('Forbidden: Client IP is not in this token allowlist', 403);
				}

				// Only refuse hard flags (inactive and suspended).
				// 'pending' and 'active' are allowed through to the backend API.
				if (tokenData.status === 'inactive' || tokenData.status === 'suspended') {
					return errorResponse(`Forbidden: Token is ${tokenData.status}`, 403);
				}

				if (!tokenData.permissions?.secure) {
					return errorResponse('Forbidden: this path is reserved', 403);
				}

				// Pass the validated ID to the backend
				req.headers.set('x-token-id', tokenData.id);
			} catch (error) {
				console.error('Token validation error:', error);
				return errorResponse('Internal Server Error', 500);
			}
		} else if (!isPublicMobileAuthRoute) {
			// PATH B: No Token -> Is this your frontend relying on session cookies?
			if (!isTrustedFrontend) {
				return errorResponse('Unauthorized: Missing Bearer Token', 401);
			}
			const isPublicSecurePost = req.nextUrl.pathname === '/secure/applications/submit';
			if (req.method !== 'GET' && req.method !== 'HEAD' && !isPublicSecurePost && !hasSessionCookie && !isLocalDevOrigin) {
				return errorResponse('Unauthorized: Session or Bearer Token required', 401);
			}
		}
	}

	// 3. Pass all actual requests to your existing proxy
	const response = await i18nProxyHandler(req as never);

	// 4. Attach the required CORS and rate-limit headers to the final success response
	if (response && response.headers) {
		response.headers.set('Access-Control-Allow-Origin', origin ? allowedCorsOrigin : '*');
		response.headers.set('Vary', 'Origin');
		if (isAuthorizedOrigin || isLocalDevOrigin) {
			response.headers.set('Access-Control-Allow-Credentials', 'true');
		}
		if (!isLoopback) {
			response.headers.set('X-RateLimit-Limit', String(effectiveMaxRequests));
			response.headers.set('X-RateLimit-Remaining', String(rateLimitRemaining));
			response.headers.set('X-RateLimit-Reset', String(rateLimitResetSec));
		}
	}

	return response;
}

export const config = {
	matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
