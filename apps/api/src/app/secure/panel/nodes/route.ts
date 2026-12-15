/** @format */

import { NextResponse } from 'next/server';
import { database } from '@xernerx/lib/server';
import { recordAuditLog, resolveCallerAuth } from '@/lib/auditAndNotify';
import { buildDaemonInstallCommand, encryptPanelSecret, generateNodeSecret, generatePanelId, normalizeDaemonUrl, normalizeSlug, probeDaemonHealth } from '@/lib/panelCrypto';

export async function GET(req: Request) {
	try {
		const caller = await resolveCallerAuth(req, ['hosting']);
		if (!caller.authenticated) return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
		if (!caller.authorized) return NextResponse.json({ error: 'Missing hosting permission.' }, { status: 403 });

		const db = (await database('xernerx')).models.panel as any;
		const [nodeDocs, appCounts] = await Promise.all([db.Node.find({}).sort({ createdAt: 1 }).lean(), db.App.aggregate([{ $group: { _id: '$nodeId', count: { $sum: 1 } } }])]);

		const countMap = new Map<string, number>();
		for (const row of appCounts || []) {
			if (row?._id) countMap.set(String(row._id), Number(row.count || 0));
		}

		const enriched = await Promise.all(
			(nodeDocs || []).map(async (n: any) => {
				const probe = await probeDaemonHealth(n.daemonUrl);
				return {
					id: n.id,
					slug: n.slug,
					name: n.name,
					daemonUrl: n.daemonUrl,
					publicIp: n.publicIp || '',
					region: n.region || '',
					sshUser: n.sshUser || 'root',
					sshPort: n.sshPort || 22,
					online: probe.online,
					latencyMs: probe.latencyMs,
					version: probe.version,
					appCount: countMap.get(n.id) || 0,
					lastCapabilities: n.lastCapabilities || null,
					lastSeenAt: probe.online ? new Date().toISOString() : n.lastSeenAt || null,
					createdAt: n.createdAt,
				};
			})
		);

		return NextResponse.json(enriched, { status: 200 });
	} catch (error: any) {
		console.error('Failed to fetch panel nodes:', error);
		return NextResponse.json({ error: error?.message || 'Internal Server Error' }, { status: 500 });
	}
}

export async function POST(req: Request) {
	try {
		const caller = await resolveCallerAuth(req, ['hosting']);
		if (!caller.authenticated) return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
		if (!caller.authorized) return NextResponse.json({ error: 'Missing hosting permission.' }, { status: 403 });

		const body = await req.json();
		const name = String(body?.name || '').trim();
		const slug = normalizeSlug(body?.slug || name);
		const daemonUrl = normalizeDaemonUrl(body?.daemonUrl || '');
		const publicIp = String(body?.publicIp || '').trim();
		const region = String(body?.region || '').trim();
		const sshUser = String(body?.sshUser || 'root').trim() || 'root';
		const sshPort = Math.min(65535, Math.max(1, Number(body?.sshPort || 22)));

		if (!name || !slug || !daemonUrl) {
			return NextResponse.json({ error: 'Name, slug, and daemonUrl are required.' }, { status: 400 });
		}

		const db = (await database('xernerx')).models.panel as any;
		const existing = await db.Node.findOne({ slug }).lean();
		if (existing) {
			return NextResponse.json({ error: `A server node with slug "${slug}" already exists.` }, { status: 409 });
		}

		const id = generatePanelId('nod');
		const nodeSecret = generateNodeSecret();
		const created = await db.Node.create({
			id,
			slug,
			name,
			daemonUrl,
			publicIp,
			region,
			sshUser,
			sshPort,
			secretEncrypted: encryptPanelSecret(nodeSecret),
		});

		await recordAuditLog(req, {
			action: 'panel.node.created',
			targetType: 'panel_node',
			targetId: id,
			summary: `Registered hosting node "${name}" (${slug})`,
			metadata: { slug, daemonUrl, publicIp, region },
		});

		return NextResponse.json(
			{
				node: {
					id: created.id,
					slug: created.slug,
					name: created.name,
					daemonUrl: created.daemonUrl,
					publicIp: created.publicIp,
					region: created.region,
					sshUser: created.sshUser,
					sshPort: created.sshPort,
					online: false,
					latencyMs: null,
					version: null,
					appCount: 0,
				},
				nodeSecret,
				installCommand: buildDaemonInstallCommand({ nodeId: id, nodeSecret, daemonUrl }),
			},
			{ status: 201 }
		);
	} catch (error: any) {
		console.error('Failed to create panel node:', error);
		return NextResponse.json({ error: error?.message || 'Internal Server Error' }, { status: 500 });
	}
}
