/** @format */

import { NextResponse } from 'next/server';
import { database } from '@xernerx/lib/server';
import { recordAuditLog, resolveCallerAuth } from '@/lib/auditAndNotify';
import { buildDaemonInstallCommand, buildDaemonWsUrl, callDaemonRpc, decryptPanelSecret, encryptPanelSecret, generateNodeSecret, mintNodeWsTicket, normalizeDaemonUrl } from '@/lib/panelCrypto';

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
	try {
		const caller = await resolveCallerAuth(req, ['hosting']);
		if (!caller.authenticated) return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
		if (!caller.authorized) return NextResponse.json({ error: 'Missing hosting permission.' }, { status: 403 });

		const { id } = await params;
		const body = await req.json();
		const updates: Record<string, any> = {};

		if (typeof body?.name === 'string' && body.name.trim()) updates.name = body.name.trim();
		if (typeof body?.daemonUrl === 'string' && body.daemonUrl.trim()) updates.daemonUrl = normalizeDaemonUrl(body.daemonUrl);
		if (typeof body?.publicIp === 'string') updates.publicIp = body.publicIp.trim();
		if (typeof body?.region === 'string') updates.region = body.region.trim();
		if (typeof body?.sshUser === 'string' && body.sshUser.trim()) updates.sshUser = body.sshUser.trim();
		if (body?.sshPort !== undefined) updates.sshPort = Math.min(65535, Math.max(1, Number(body.sshPort || 22)));

		const db = (await database('xernerx')).models.panel as any;
		const updated = await db.Node.findOneAndUpdate({ id }, { $set: updates }, { new: true }).lean();
		if (!updated) return NextResponse.json({ error: 'Node not found.' }, { status: 404 });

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
		const node = await db.Node.findOne({ id }).lean();
		if (!node) return NextResponse.json({ error: 'Node not found.' }, { status: 404 });

		await Promise.all([db.App.deleteMany({ nodeId: id }), db.Node.deleteOne({ id })]);

		await recordAuditLog(req, {
			action: 'panel.node.deleted',
			targetType: 'panel_node',
			targetId: id,
			summary: `Removed hosting node "${node.name}" (${node.slug})`,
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
		const action = String(body?.action || 'ticket');

		const db = (await database('xernerx')).models.panel as any;
		const node = await db.Node.findOne({ id }).lean();
		if (!node) return NextResponse.json({ error: 'Node not found.' }, { status: 404 });

		if (action === 'ticket') {
			const nodeSecret = decryptPanelSecret(node.secretEncrypted);
			if (!nodeSecret) return NextResponse.json({ error: 'Node secret could not be decrypted.' }, { status: 500 });
			const { ticket, expiresAt } = mintNodeWsTicket(node.id, caller.userId || 'staff', nodeSecret, 60_000);
			return NextResponse.json(
				{
					nodeId: node.id,
					wsUrl: buildDaemonWsUrl(node.daemonUrl, ticket),
					ticket,
					expiresAt,
				},
				{ status: 200 }
			);
		}

		if (action === 'rotate-secret') {
			const nextSecret = generateNodeSecret();
			await db.Node.updateOne({ id }, { $set: { secretEncrypted: encryptPanelSecret(nextSecret) } });
			await recordAuditLog(req, {
				action: 'panel.node.secret_rotated',
				targetType: 'panel_node',
				targetId: id,
				summary: `Rotated daemon secret for "${node.name}"`,
			});
			return NextResponse.json(
				{
					nodeId: id,
					nodeSecret: nextSecret,
					installCommand: buildDaemonInstallCommand({ nodeId: id, nodeSecret: nextSecret, daemonUrl: node.daemonUrl }),
				},
				{ status: 200 }
			);
		}

		if (action === 'sync-proxy') {
			const nodeSecret = decryptPanelSecret(node.secretEncrypted);
			const apps = await db.App.find({ nodeId: id }).lean();
			const routes: any[] = [];
			for (const appDoc of apps || []) {
				for (const dom of Array.isArray(appDoc.domains) ? appDoc.domains : []) {
					if (!dom?.hostname) continue;
					routes.push({
						id: dom.id || `${appDoc.id}_${dom.hostname}`,
						hostname: dom.hostname,
						upstreamHost: `xernerx_${appDoc.slug}_app`,
						upstreamPort: Number(dom.targetPort || 80),
						pathPrefix: dom.pathPrefix || '/',
						tlsMode: dom.tlsMode || 'http01',
					});
				}
			}
			const result = await callDaemonRpc(node.daemonUrl, nodeSecret, 'proxy.sync', { routes });
			return NextResponse.json({ ok: true, result }, { status: 200 });
		}

		return NextResponse.json({ error: `Unknown node action "${action}".` }, { status: 400 });
	} catch (error: any) {
		return NextResponse.json({ error: error?.message || 'Internal Server Error' }, { status: 500 });
	}
}
