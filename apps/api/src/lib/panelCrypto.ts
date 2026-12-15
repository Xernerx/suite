/** @format */

import crypto from 'crypto';

function getEncryptionKey(): Buffer {
	const raw = process.env.PANEL_MASTER_KEY || process.env.NEXTAUTH_SECRET || 'xernerx-suite-dev-panel-secret';
	return crypto.createHash('sha256').update(raw).digest();
}

export function encryptPanelSecret(plainText: string): string {
	const key = getEncryptionKey();
	const iv = crypto.randomBytes(12);
	const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
	const encrypted = Buffer.concat([cipher.update(plainText, 'utf8'), cipher.final()]);
	const authTag = cipher.getAuthTag();
	return `${iv.toString('base64url')}.${authTag.toString('base64url')}.${encrypted.toString('base64url')}`;
}

export function decryptPanelSecret(payload: string): string {
	if (!payload) return '';
	const parts = payload.split('.');
	if (parts.length !== 3) return '';
	const [ivB64, tagB64, encB64] = parts;
	const key = getEncryptionKey();
	const decipher = crypto.createDecipheriv('aes-256-gcm', key, Buffer.from(ivB64, 'base64url'));
	decipher.setAuthTag(Buffer.from(tagB64, 'base64url'));
	return Buffer.concat([decipher.update(Buffer.from(encB64, 'base64url')), decipher.final()]).toString('utf8');
}

export function generatePanelId(prefix: string): string {
	return `${prefix}_${crypto.randomBytes(8).toString('hex')}`;
}

export function generateNodeSecret(): string {
	return crypto.randomBytes(32).toString('hex');
}

export function normalizeSlug(raw: string): string {
	return String(raw || '')
		.trim()
		.toLowerCase()
		.replace(/[^a-z0-9-]+/g, '-')
		.replace(/^-+|-+$/g, '')
		.slice(0, 48);
}

export function normalizeDaemonUrl(raw: string): string {
	const trimmed = String(raw || '')
		.trim()
		.replace(/\/+$/, '');
	if (!trimmed) return '';
	if (/^https?:\/\//i.test(trimmed)) return trimmed;
	if (/^wss?:\/\//i.test(trimmed)) return trimmed.replace(/^ws/i, 'http');
	return `http://${trimmed}`;
}

export function buildDaemonWsUrl(daemonUrl: string, ticket: string): string {
	const httpUrl = normalizeDaemonUrl(daemonUrl);
	const wsBase = httpUrl.replace(/^http/i, 'ws');
	return `${wsBase}/ws?ticket=${encodeURIComponent(ticket)}`;
}

export function mintNodeWsTicket(nodeId: string, userId: string, nodeSecret: string, ttlMs = 60_000): { ticket: string; expiresAt: number } {
	const expiresAt = Date.now() + ttlMs;
	const payloadB64 = Buffer.from(JSON.stringify({ nodeId, userId, exp: expiresAt }), 'utf8').toString('base64url');
	const sigB64 = crypto.createHmac('sha256', nodeSecret).update(payloadB64).digest('base64url');
	return {
		ticket: `${payloadB64}.${sigB64}`,
		expiresAt,
	};
}

export function buildDaemonInstallCommand(opts: { nodeId: string; nodeSecret: string; daemonUrl: string }): string {
	let domainArg = '';
	let portArg = '8090';
	try {
		const parsed = new URL(normalizeDaemonUrl(opts.daemonUrl));
		if (parsed.port) portArg = parsed.port;
		if (!/^(?:\d{1,3}\.){3}\d{1,3}$/.test(parsed.hostname) && parsed.hostname !== 'localhost') {
			domainArg = ` DAEMON_DOMAIN="${parsed.hostname}"`;
		}
	} catch {}
	return `curl -fsSL https://raw.githubusercontent.com/Xernerx/hosting/main/scripts/install-daemon.sh | sudo NODE_ID="${opts.nodeId}" NODE_SECRET="${opts.nodeSecret}" DAEMON_PORT="${portArg}"${domainArg} bash`;
}

export function computeSshFingerprint(publicKey: string): string {
	const parts = publicKey.trim().split(/\s+/);
	const keyBody = parts.length >= 2 ? parts[1] : parts[0] || '';
	const digest = crypto.createHash('sha256').update(Buffer.from(keyBody, 'base64')).digest('base64').replace(/=+$/, '');
	return `SHA256:${digest}`;
}

export async function callDaemonRpc<T = any>(daemonUrl: string, nodeSecret: string, method: string, params: Record<string, any> = {}, timeoutMs = 15_000): Promise<T> {
	const baseUrl = normalizeDaemonUrl(daemonUrl);
	const res = await fetch(`${baseUrl}/rpc`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
			Authorization: `Bearer ${nodeSecret}`,
		},
		body: JSON.stringify({ method, params }),
		signal: AbortSignal.timeout(timeoutMs),
	});
	const data = await res.json().catch(() => null);
	if (!res.ok || !data?.ok) {
		throw new Error(data?.error || `Daemon RPC "${method}" failed with HTTP ${res.status}`);
	}
	return data.result as T;
}

export async function probeDaemonHealth(daemonUrl: string): Promise<{ online: boolean; latencyMs: number | null; version: string | null }> {
	const baseUrl = normalizeDaemonUrl(daemonUrl);
	if (!baseUrl) return { online: false, latencyMs: null, version: null };
	const start = performance.now();
	try {
		const res = await fetch(`${baseUrl}/health`, {
			method: 'GET',
			signal: AbortSignal.timeout(1500),
		});
		if (!res.ok) return { online: false, latencyMs: null, version: null };
		const json = await res.json().catch(() => null);
		return {
			online: true,
			latencyMs: Math.max(1, Math.round(performance.now() - start)),
			version: typeof json?.version === 'string' ? json.version : null,
		};
	} catch {
		return { online: false, latencyMs: null, version: null };
	}
}

export async function resolvePanelGithubToken(coreModels: any): Promise<{ token: string; source: 'panel' | 'env' | null }> {
	try {
		const settingDoc = await coreModels?.Setting?.findOne({ id: 'panel_github_token_encrypted' }).lean();
		if (settingDoc?.value) {
			const decrypted = decryptPanelSecret(String(settingDoc.value));
			if (decrypted) return { token: decrypted, source: 'panel' };
		}
	} catch {}

	const envToken = (process.env.PANEL_GITHUB_TOKEN || process.env.GITHUB_PAT || process.env.GITHUB_TOKEN || '').trim();
	if (envToken) {
		return { token: envToken, source: 'env' };
	}
	return { token: '', source: null };
}
