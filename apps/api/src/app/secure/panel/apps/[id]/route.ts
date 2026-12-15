/** @format */

import { NextResponse } from 'next/server';
import { database } from '@xernerx/lib/server';
import { recordAuditLog, resolveCallerAuth } from '@/lib/auditAndNotify';
import { callDaemonRpc, decryptPanelSecret, encryptPanelSecret, resolvePanelGithubToken } from '@/lib/panelCrypto';

function parseEnvMap(envText: string): Record<string, string> {
	const map: Record<string, string> = {};
	for (const rawLine of String(envText || '').split(/\r?\n/)) {
		const line = rawLine.trim();
		if (!line || line.startsWith('#')) continue;
		const eqIdx = line.indexOf('=');
		if (eqIdx <= 0) continue;
		const key = line.slice(0, eqIdx).trim();
		const val = line
			.slice(eqIdx + 1)
			.trim()
			.replace(/^['"]|['"]$/g, '');
		if (key) map[key] = val;
	}
	return map;
}

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
	try {
		const caller = await resolveCallerAuth(req, ['hosting']);
		if (!caller.authenticated) return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
		if (!caller.authorized) return NextResponse.json({ error: 'Missing hosting permission.' }, { status: 403 });

		const { id } = await params;
		const db = (await database('xernerx')).models.panel as any;
		const appDoc = await db.App.findOne({ $or: [{ id }, { slug: id }] }).lean();
		if (!appDoc) return NextResponse.json({ error: 'App not found.' }, { status: 404 });

		const node = await db.Node.findOne({ id: appDoc.nodeId }).lean();
		let sourceConfig: Record<string, any> = {};
		try {
			sourceConfig = JSON.parse(decryptPanelSecret(appDoc.sourceConfigEncrypted) || '{}');
		} catch {}
		const envText = decryptPanelSecret(appDoc.envEncrypted) || '';

		return NextResponse.json(
			{
				app: {
					id: appDoc.id,
					nodeId: appDoc.nodeId,
					nodeName: node?.name || appDoc.nodeId,
					nodeSlug: node?.slug || '',
					slug: appDoc.slug,
					name: appDoc.name,
					description: appDoc.description || '',
					sourceKind: appDoc.sourceKind,
					sourceConfig,
					envText,
					ports: Array.isArray(appDoc.ports) ? appDoc.ports : [],
					mounts: Array.isArray(appDoc.mounts) ? appDoc.mounts : [],
					domains: Array.isArray(appDoc.domains) ? appDoc.domains : [],
					command: appDoc.command || '',
					restartPolicy: appDoc.restartPolicy || 'unless-stopped',
					status: appDoc.status || 'stopped',
					lastDeployedAt: appDoc.lastDeployedAt || null,
					createdAt: appDoc.createdAt,
				},
				node: node
					? {
							id: node.id,
							slug: node.slug,
							name: node.name,
							daemonUrl: node.daemonUrl,
							publicIp: node.publicIp || '',
							region: node.region || '',
							sshUser: node.sshUser || 'root',
							sshPort: node.sshPort || 22,
						}
					: null,
			},
			{ status: 200 }
		);
	} catch (error: any) {
		return NextResponse.json({ error: error?.message || 'Internal Server Error' }, { status: 500 });
	}
}

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
	try {
		const caller = await resolveCallerAuth(req, ['hosting']);
		if (!caller.authenticated) return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
		if (!caller.authorized) return NextResponse.json({ error: 'Missing hosting permission.' }, { status: 403 });

		const { id } = await params;
		const body = await req.json();
		const updates: Record<string, any> = {};

		if (typeof body?.name === 'string' && body.name.trim()) updates.name = body.name.trim();
		if (typeof body?.description === 'string') updates.description = body.description.trim();
		if (['image', 'git-railpack', 'git-dockerfile', 'compose'].includes(body?.sourceKind)) updates.sourceKind = body.sourceKind;
		if (body?.sourceConfig && typeof body.sourceConfig === 'object') {
			updates.sourceConfigEncrypted = encryptPanelSecret(JSON.stringify(body.sourceConfig));
		}
		if (typeof body?.envText === 'string') {
			updates.envEncrypted = encryptPanelSecret(body.envText);
		}
		if (Array.isArray(body?.ports)) updates.ports = body.ports;
		if (Array.isArray(body?.mounts)) updates.mounts = body.mounts;
		if (Array.isArray(body?.domains)) updates.domains = body.domains;
		if (typeof body?.command === 'string') updates.command = body.command.trim();
		if (typeof body?.restartPolicy === 'string') updates.restartPolicy = body.restartPolicy;

		const db = (await database('xernerx')).models.panel as any;
		const updated = await db.App.findOneAndUpdate({ $or: [{ id }, { slug: id }] }, { $set: updates }, { new: true }).lean();
		if (!updated) return NextResponse.json({ error: 'App not found.' }, { status: 404 });

		return NextResponse.json({ ok: true, id: updated.id }, { status: 200 });
	} catch (error: any) {
		return NextResponse.json({ error: error?.message || 'Internal Server Error' }, { status: 500 });
	}
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
	try {
		const caller = await resolveCallerAuth(req, ['hosting']);
		if (!caller.authenticated) return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
		if (!caller.authorized) return NextResponse.json({ error: 'Missing hosting permission.' }, { status: 403 });

		const { id } = await params;
		const db = (await database('xernerx')).models.panel as any;
		const appDoc = await db.App.findOne({ $or: [{ id }, { slug: id }] }).lean();
		if (!appDoc) return NextResponse.json({ error: 'App not found.' }, { status: 404 });

		const node = await db.Node.findOne({ id: appDoc.nodeId }).lean();
		if (node) {
			const nodeSecret = decryptPanelSecret(node.secretEncrypted);
			await callDaemonRpc(node.daemonUrl, nodeSecret, 'service.control', {
				projectSlug: appDoc.slug,
				serviceSlug: 'app',
				sourceKind: appDoc.sourceKind,
				action: 'destroy',
			}).catch(() => {});
		}

		await db.App.deleteOne({ id: appDoc.id });
		await recordAuditLog(req, {
			action: 'panel.app.deleted',
			targetType: 'panel_app',
			targetId: appDoc.id,
			summary: `Deleted hosted app "${appDoc.name}" (${appDoc.slug})`,
		});
		return NextResponse.json({ ok: true }, { status: 200 });
	} catch (error: any) {
		return NextResponse.json({ error: error?.message || 'Internal Server Error' }, { status: 500 });
	}
}

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
	try {
		const caller = await resolveCallerAuth(req, ['hosting']);
		if (!caller.authenticated) return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
		if (!caller.authorized) return NextResponse.json({ error: 'Missing hosting permission.' }, { status: 403 });

		const { id } = await params;
		const body = await req.json().catch(() => ({}));
		const action = String(body?.action || 'deploy');

		const fullDb = await database('xernerx');
		const db = fullDb.models.panel as any;
		const appDoc = await db.App.findOne({ $or: [{ id }, { slug: id }] }).lean();
		if (!appDoc) return NextResponse.json({ error: 'App not found.' }, { status: 404 });

		const node = await db.Node.findOne({ id: appDoc.nodeId }).lean();
		if (!node) return NextResponse.json({ error: 'Target server node missing.' }, { status: 404 });

		const nodeSecret = decryptPanelSecret(node.secretEncrypted);

		if (action === 'deploy') {
			let sourceConfig: Record<string, any> = {};
			try {
				sourceConfig = JSON.parse(decryptPanelSecret(appDoc.sourceConfigEncrypted) || '{}');
			} catch {}
			if ((appDoc.sourceKind === 'git-dockerfile' || appDoc.sourceKind === 'git-railpack') && !sourceConfig.gitToken && String(sourceConfig.repoUrl || '').includes('github.com')) {
				const gh = await resolvePanelGithubToken(fullDb.models.core);
				if (gh.token) {
					sourceConfig.gitToken = gh.token;
				}
			}
			const envMap = parseEnvMap(decryptPanelSecret(appDoc.envEncrypted));
			const deploymentId = `dep_${Date.now().toString(36)}`;

			const result = await callDaemonRpc(
				node.daemonUrl,
				nodeSecret,
				'service.deploy',
				{
					deploymentId,
					projectSlug: appDoc.slug,
					serviceSlug: 'app',
					source: { ...sourceConfig, kind: appDoc.sourceKind },
					env: envMap,
					ports: Array.isArray(appDoc.ports) ? appDoc.ports : [],
					mounts: Array.isArray(appDoc.mounts) ? appDoc.mounts : [],
					command: appDoc.command || undefined,
					restartPolicy: appDoc.restartPolicy || 'unless-stopped',
				},
				120_000
			);

			await db.App.updateOne({ id: appDoc.id }, { $set: { status: 'running', lastDeployedAt: new Date() } });
			await recordAuditLog(req, {
				action: 'panel.app.deployed',
				targetType: 'panel_app',
				targetId: appDoc.id,
				summary: `Deployed "${appDoc.name}" on ${node.name}`,
			});
			return NextResponse.json({ ok: true, status: 'running', result }, { status: 200 });
		}

		if (['start', 'stop', 'restart'].includes(action)) {
			const result = await callDaemonRpc(node.daemonUrl, nodeSecret, 'service.control', {
				projectSlug: appDoc.slug,
				serviceSlug: 'app',
				sourceKind: appDoc.sourceKind,
				action,
			});
			const nextStatus = action === 'stop' ? 'stopped' : 'running';
			await db.App.updateOne({ id: appDoc.id }, { $set: { status: nextStatus } });
			return NextResponse.json({ ok: true, status: nextStatus, result }, { status: 200 });
		}

		return NextResponse.json({ error: `Unsupported action "${action}".` }, { status: 400 });
	} catch (error: any) {
		return NextResponse.json({ error: error?.message || 'Daemon request failed' }, { status: 502 });
	}
}
