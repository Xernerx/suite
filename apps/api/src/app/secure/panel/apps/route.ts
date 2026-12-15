/** @format */

import { NextResponse } from 'next/server';
import { database } from '@xernerx/lib/server';
import { recordAuditLog, resolveCallerAuth } from '@/lib/auditAndNotify';
import { decryptPanelSecret, encryptPanelSecret, generatePanelId, normalizeSlug } from '@/lib/panelCrypto';

export async function GET(req: Request) {
	try {
		const caller = await resolveCallerAuth(req, ['hosting']);
		if (!caller.authenticated) return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
		if (!caller.authorized) return NextResponse.json({ error: 'Missing hosting permission.' }, { status: 403 });

		const url = new URL(req.url);
		const nodeId = url.searchParams.get('nodeId')?.trim() || '';

		const db = (await database('xernerx')).models.panel as any;
		const filter = nodeId ? { nodeId } : {};
		const [appDocs, nodeDocs] = await Promise.all([db.App.find(filter).sort({ createdAt: -1 }).lean(), db.Node.find({}).lean()]);

		const nodeMap = new Map<string, any>((nodeDocs || []).map((n: any) => [String(n.id), n]));

		const enriched = (appDocs || []).map((a: any) => {
			const node = nodeMap.get(String(a.nodeId));
			let sourceConfig: Record<string, any> = {};
			try {
				sourceConfig = JSON.parse(decryptPanelSecret(a.sourceConfigEncrypted) || '{}');
			} catch {}
			return {
				id: a.id,
				nodeId: a.nodeId,
				nodeName: node?.name || a.nodeId,
				nodeSlug: node?.slug || '',
				slug: a.slug,
				name: a.name,
				description: a.description || '',
				sourceKind: a.sourceKind,
				sourceConfig: { ...sourceConfig, gitToken: undefined },
				ports: Array.isArray(a.ports) ? a.ports : [],
				domains: Array.isArray(a.domains) ? a.domains : [],
				command: a.command || '',
				restartPolicy: a.restartPolicy || 'unless-stopped',
				status: a.status || 'stopped',
				lastDeployedAt: a.lastDeployedAt || null,
				createdAt: a.createdAt,
				updatedAt: a.updatedAt,
			};
		});

		return NextResponse.json(enriched, { status: 200 });
	} catch (error: any) {
		return NextResponse.json({ error: error?.message || 'Internal Server Error' }, { status: 500 });
	}
}

export async function POST(req: Request) {
	try {
		const caller = await resolveCallerAuth(req, ['hosting']);
		if (!caller.authenticated) return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
		if (!caller.authorized) return NextResponse.json({ error: 'Missing hosting permission.' }, { status: 403 });

		const body = await req.json();
		const nodeId = String(body?.nodeId || '').trim();
		const name = String(body?.name || '').trim();
		const slug = normalizeSlug(body?.slug || name);
		const description = String(body?.description || '').trim();
		const sourceKind = ['image', 'git-railpack', 'git-dockerfile', 'compose'].includes(body?.sourceKind) ? body.sourceKind : 'git-railpack';
		const sourceConfig = body?.sourceConfig && typeof body.sourceConfig === 'object' ? body.sourceConfig : { kind: sourceKind };
		const envText = String(body?.envText || '');
		const ports = Array.isArray(body?.ports) ? body.ports : [];
		const mounts = Array.isArray(body?.mounts) ? body.mounts : [];
		const domains = Array.isArray(body?.domains) ? body.domains : [];
		const command = String(body?.command || '').trim();
		const restartPolicy = String(body?.restartPolicy || 'unless-stopped');

		if (!nodeId || !name || !slug) {
			return NextResponse.json({ error: 'Target server, app name, and slug are required.' }, { status: 400 });
		}

		const db = (await database('xernerx')).models.panel as any;
		const node = await db.Node.findOne({ id: nodeId }).lean();
		if (!node) {
			return NextResponse.json({ error: 'Selected server node does not exist.' }, { status: 404 });
		}

		const duplicate = await db.App.findOne({ nodeId, slug }).lean();
		if (duplicate) {
			return NextResponse.json({ error: `App "${slug}" already exists on ${node.name}.` }, { status: 409 });
		}

		const id = generatePanelId('app');
		const created = await db.App.create({
			id,
			nodeId,
			slug,
			name,
			description,
			sourceKind,
			sourceConfigEncrypted: encryptPanelSecret(JSON.stringify({ ...sourceConfig, kind: sourceKind })),
			envEncrypted: encryptPanelSecret(envText),
			ports,
			mounts,
			domains,
			command,
			restartPolicy,
			status: 'stopped',
		});

		await recordAuditLog(req, {
			action: 'panel.app.created',
			targetType: 'panel_app',
			targetId: id,
			summary: `Created hosted app "${name}" (${slug}) on ${node.name}`,
			metadata: { nodeId, nodeName: node.name, slug, sourceKind },
		});

		return NextResponse.json(
			{
				id: created.id,
				nodeId: created.nodeId,
				nodeName: node.name,
				nodeSlug: node.slug,
				slug: created.slug,
				name: created.name,
				description: created.description,
				sourceKind: created.sourceKind,
				sourceConfig: { ...sourceConfig, kind: sourceKind, gitToken: undefined },
				envText,
				ports,
				mounts,
				domains,
				command,
				restartPolicy,
				status: created.status,
				lastDeployedAt: null,
			},
			{ status: 201 }
		);
	} catch (error: any) {
		return NextResponse.json({ error: error?.message || 'Internal Server Error' }, { status: 500 });
	}
}
