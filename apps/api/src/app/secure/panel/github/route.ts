/** @format */

import { NextResponse } from 'next/server';
import { database } from '@xernerx/lib/server';
import { recordAuditLog, resolveCallerAuth } from '@/lib/auditAndNotify';
import { encryptPanelSecret, resolvePanelGithubToken } from '@/lib/panelCrypto';

const GITHUB_HEADERS = (token: string) => ({
	Accept: 'application/vnd.github+json',
	Authorization: `Bearer ${token}`,
	'X-GitHub-Api-Version': '2022-11-28',
	'User-Agent': 'Xernerx-Suite-Panel/1.0',
});

function mapRepoItem(r: any) {
	return {
		id: Number(r.id),
		name: String(r.name || ''),
		fullName: String(r.full_name || ''),
		owner: String(r.owner?.login || ''),
		private: Boolean(r.private),
		defaultBranch: String(r.default_branch || 'main'),
		cloneUrl: String(r.clone_url || `https://github.com/${r.full_name}.git`),
		htmlUrl: String(r.html_url || `https://github.com/${r.full_name}`),
		description: String(r.description || ''),
		language: r.language ? String(r.language) : null,
		updatedAt: r.updated_at || null,
	};
}

async function fetchGithubAccountAndRepos(token: string) {
	const [userRes, userReposRes, orgReposRes] = await Promise.all([
		fetch('https://api.github.com/user', { headers: GITHUB_HEADERS(token), signal: AbortSignal.timeout(10_000) }),
		fetch('https://api.github.com/user/repos?per_page=100&sort=updated&affiliation=owner,collaborator,organization_member', {
			headers: GITHUB_HEADERS(token),
			signal: AbortSignal.timeout(10_000),
		}),
		fetch('https://api.github.com/orgs/Xernerx/repos?per_page=100&sort=updated', {
			headers: GITHUB_HEADERS(token),
			signal: AbortSignal.timeout(10_000),
		}).catch(() => null),
	]);

	if (!userRes.ok) {
		const errBody = await userRes.json().catch(() => null);
		throw new Error(errBody?.message || `GitHub authentication failed (HTTP ${userRes.status})`);
	}

	const userJson = await userRes.json();
	const userRepos = userReposRes.ok ? await userReposRes.json().catch(() => []) : [];
	const orgRepos = orgReposRes && orgReposRes.ok ? await orgReposRes.json().catch(() => []) : [];

	const seen = new Map<string, ReturnType<typeof mapRepoItem>>();
	for (const raw of [...(Array.isArray(orgRepos) ? orgRepos : []), ...(Array.isArray(userRepos) ? userRepos : [])]) {
		if (!raw?.full_name) continue;
		const key = String(raw.full_name).toLowerCase();
		if (!seen.has(key)) {
			seen.set(key, mapRepoItem(raw));
		}
	}

	const repos = Array.from(seen.values()).sort((a, b) => {
		const ta = a.updatedAt ? new Date(a.updatedAt).getTime() : 0;
		const tb = b.updatedAt ? new Date(b.updatedAt).getTime() : 0;
		return tb - ta;
	});

	return {
		account: {
			login: String(userJson.login || ''),
			name: userJson.name ? String(userJson.name) : null,
			avatarUrl: userJson.avatar_url ? String(userJson.avatar_url) : null,
		},
		repos,
	};
}

export async function GET(req: Request) {
	try {
		const caller = await resolveCallerAuth(req, ['hosting']);
		if (!caller.authenticated) return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
		if (!caller.authorized) return NextResponse.json({ error: 'Missing hosting permission.' }, { status: 403 });

		const db = await database('xernerx');
		const { token, source } = await resolvePanelGithubToken(db.models.core);

		if (!token) {
			return NextResponse.json({ configured: false, source: null, account: null, repos: [] }, { status: 200 });
		}

		const url = new URL(req.url);
		const repoFullName = url.searchParams.get('repo')?.trim() || '';
		if (repoFullName && /^[a-zA-Z0-9_.-]+\/[a-zA-Z0-9_.-]+$/.test(repoFullName)) {
			const branchesRes = await fetch(`https://api.github.com/repos/${repoFullName}/branches?per_page=100`, {
				headers: GITHUB_HEADERS(token),
				signal: AbortSignal.timeout(8000),
			});
			const branchesJson = branchesRes.ok ? await branchesRes.json().catch(() => []) : [];
			const branches = Array.isArray(branchesJson) ? branchesJson.map((b: any) => String(b?.name || '')).filter(Boolean) : [];
			return NextResponse.json({ branches }, { status: 200 });
		}

		try {
			const { account, repos } = await fetchGithubAccountAndRepos(token);
			return NextResponse.json({ configured: true, source, account, repos }, { status: 200 });
		} catch (err: any) {
			return NextResponse.json(
				{
					configured: false,
					source,
					account: null,
					repos: [],
					tokenError: err?.message || 'Saved GitHub token is invalid or expired.',
				},
				{ status: 200 }
			);
		}
	} catch (error: any) {
		return NextResponse.json({ error: error?.message || 'Internal Server Error' }, { status: 500 });
	}
}

export async function POST(req: Request) {
	try {
		const caller = await resolveCallerAuth(req, ['hosting']);
		if (!caller.authenticated) return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
		if (!caller.authorized) return NextResponse.json({ error: 'Missing hosting permission.' }, { status: 403 });

		const body = await req.json().catch(() => ({}));
		const token = String(body?.token || '').trim();
		if (!token || token.length < 12) {
			return NextResponse.json({ error: 'A valid GitHub Personal Access Token (ghp_... or github_pat_...) is required.' }, { status: 400 });
		}

		const { account, repos } = await fetchGithubAccountAndRepos(token);

		const db = await database('xernerx');
		const coreModels = db.models.core as any;
		await coreModels.Setting.findOneAndUpdate(
			{ id: 'panel_github_token_encrypted' },
			{
				$set: {
					id: 'panel_github_token_encrypted',
					value: encryptPanelSecret(token),
					valueType: 'string',
					description: 'AES-256-GCM encrypted GitHub PAT for Xernerx Hosting Panel repository discovery and private Git deploys.',
				},
			},
			{ upsert: true, new: true }
		);

		await recordAuditLog(req, {
			action: 'panel.github.connected',
			targetType: 'panel_github',
			targetId: account.login,
			summary: `Connected GitHub token (@${account.login}) to Hosting Panel`,
			metadata: { repoCount: repos.length },
		});

		return NextResponse.json({ configured: true, source: 'panel', account, repos }, { status: 200 });
	} catch (error: any) {
		return NextResponse.json({ error: error?.message || 'Failed to verify GitHub token.' }, { status: 400 });
	}
}

export async function DELETE(req: Request) {
	try {
		const caller = await resolveCallerAuth(req, ['hosting']);
		if (!caller.authenticated) return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
		if (!caller.authorized) return NextResponse.json({ error: 'Missing hosting permission.' }, { status: 403 });

		const db = await database('xernerx');
		const coreModels = db.models.core as any;
		await coreModels.Setting.deleteOne({ id: 'panel_github_token_encrypted' });

		await recordAuditLog(req, {
			action: 'panel.github.disconnected',
			targetType: 'panel_github',
			targetId: 'panel_github_token_encrypted',
			summary: 'Removed custom GitHub token override from Hosting Panel',
		});

		return NextResponse.json({ ok: true }, { status: 200 });
	} catch (error: any) {
		return NextResponse.json({ error: error?.message || 'Internal Server Error' }, { status: 500 });
	}
}
