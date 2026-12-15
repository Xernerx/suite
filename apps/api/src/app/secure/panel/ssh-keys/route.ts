/** @format */

import { NextResponse } from 'next/server';
import { database } from '@xernerx/lib/server';
import { recordAuditLog, resolveCallerAuth } from '@/lib/auditAndNotify';
import { callDaemonRpc, computeSshFingerprint, decryptPanelSecret, generatePanelId } from '@/lib/panelCrypto';

async function syncAllNodesSshKeys(db: any) {
	const [allKeys, allNodes] = await Promise.all([db.SshKey.find({}).lean(), db.Node.find({}).lean()]);
	const formattedKeys = (allKeys || []).map((k: any) => ({ label: k.label, publicKey: k.publicKey }));
	await Promise.allSettled(
		(allNodes || []).map(async (node: any) => {
			const secret = decryptPanelSecret(node.secretEncrypted);
			if (!secret || !node.daemonUrl) return;
			await callDaemonRpc(node.daemonUrl, secret, 'ssh.syncKeys', { keys: formattedKeys }, 5000);
		})
	);
}

export async function GET(req: Request) {
	try {
		const caller = await resolveCallerAuth(req, ['hosting']);
		if (!caller.authenticated) return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
		if (!caller.authorized) return NextResponse.json({ error: 'Missing hosting permission.' }, { status: 403 });

		const db = (await database('xernerx')).models.panel as any;
		const keys = await db.SshKey.find({}).sort({ createdAt: -1 }).lean();
		return NextResponse.json(
			(keys || []).map((k: any) => ({
				id: k.id,
				userId: k.userId,
				label: k.label,
				publicKey: k.publicKey,
				fingerprint: k.fingerprint,
				createdAt: k.createdAt,
			})),
			{ status: 200 }
		);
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
		const label = String(body?.label || '').trim();
		const publicKey = String(body?.publicKey || '').trim();
		if (!label || !publicKey.startsWith('ssh-')) {
			return NextResponse.json({ error: 'Valid key label and OpenSSH public key (ssh-ed25519 / ssh-rsa) are required.' }, { status: 400 });
		}

		const fingerprint = computeSshFingerprint(publicKey);
		const id = generatePanelId('key');
		const db = (await database('xernerx')).models.panel as any;
		const created = await db.SshKey.create({
			id,
			userId: caller.userId || 'staff',
			label,
			publicKey,
			fingerprint,
		});

		await syncAllNodesSshKeys(db);
		await recordAuditLog(req, {
			action: 'panel.ssh_key.added',
			targetType: 'panel_ssh_key',
			targetId: id,
			summary: `Added staff SSH key "${label}" (${fingerprint})`,
		});

		return NextResponse.json(
			{
				id: created.id,
				userId: created.userId,
				label: created.label,
				publicKey: created.publicKey,
				fingerprint: created.fingerprint,
				createdAt: created.createdAt,
			},
			{ status: 201 }
		);
	} catch (error: any) {
		return NextResponse.json({ error: error?.message || 'Internal Server Error' }, { status: 500 });
	}
}

export async function DELETE(req: Request) {
	try {
		const caller = await resolveCallerAuth(req, ['hosting']);
		if (!caller.authenticated) return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
		if (!caller.authorized) return NextResponse.json({ error: 'Missing hosting permission.' }, { status: 403 });

		const url = new URL(req.url);
		const id = url.searchParams.get('id')?.trim() || '';
		if (!id) return NextResponse.json({ error: 'Missing SSH key id.' }, { status: 400 });

		const db = (await database('xernerx')).models.panel as any;
		await db.SshKey.deleteOne({ id });
		await syncAllNodesSshKeys(db);

		return NextResponse.json({ ok: true }, { status: 200 });
	} catch (error: any) {
		return NextResponse.json({ error: error?.message || 'Internal Server Error' }, { status: 500 });
	}
}
