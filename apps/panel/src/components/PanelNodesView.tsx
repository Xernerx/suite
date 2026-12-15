/** @format */
'use client';

import { useMemo, useState } from 'react';
import { Cpu, FolderGit2, Globe, HardDrive, KeyRound, Pencil, Plus, RefreshCw, RotateCw, Server, Trash2 } from 'lucide-react';
import { useDictionary, useEnvironment, useToast } from '@xernerx/providers';
import { Badge, Button, Confirm, CopyButton, EmptyState, Input } from '@xernerx/ui';
import { PanelNodeModal } from './PanelNodeModal';
import { useDaemonSocket } from './useDaemonSocket';
import type { PanelNode } from './types';

function formatGiB(bytes: number): string {
	if (!Number.isFinite(bytes) || bytes <= 0) return '0.0 GB';
	return `${(bytes / (1024 * 1024 * 1024)).toFixed(1)} GB`;
}

function NodeCard({
	node,
	onEdit,
	onDelete,
	onRotateSecret,
	onSyncProxy,
	onOpenApps,
}: {
	node: PanelNode;
	onEdit: (node: PanelNode) => void;
	onDelete: (node: PanelNode) => void;
	onRotateSecret: (node: PanelNode) => void;
	onSyncProxy: (node: PanelNode) => void;
	onOpenApps: (nodeId: string) => void;
}) {
	const { t } = useDictionary();
	const { status, metrics } = useDaemonSocket(node.id, node.online);
	const isLive = status === 'connected' || node.online;

	const memPct = metrics && metrics.memTotalBytes > 0 ? Math.min(100, Math.round((metrics.memUsedBytes / metrics.memTotalBytes) * 100)) : 0;
	const diskPct = metrics && metrics.diskTotalBytes > 0 ? Math.min(100, Math.round((metrics.diskUsedBytes / metrics.diskTotalBytes) * 100)) : 0;
	const cpuPct = metrics ? Math.min(100, Math.round(metrics.cpuPercent)) : 0;

	return (
		<div
			className="flex flex-col justify-between rounded-3xl bg-(--foreground)/30 backdrop-blur-md border border-(--border)/10 shadow-sm transition-all hover:border-(--accent)/35"
			style={{ padding: 'var(--ui-gap)', gap: 'calc(var(--ui-gap) * 0.85)' }}
		>
			<div className="flex items-start justify-between gap-3">
				<div className="flex items-center gap-3 min-w-0">
					<div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-(--accent)/10 border border-(--accent)/25 text-(--accent)">
						<Server size={20} />
					</div>
					<div className="flex flex-col min-w-0">
						<h3 className="text-base font-bold text-(--text) truncate" style={{ fontFamily: 'var(--font-fredoka)' }}>
							{node.name}
						</h3>
						<span className="text-xs font-mono text-(--text-muted) truncate">{node.daemonUrl}</span>
					</div>
				</div>
				<Badge variant={isLive ? 'success' : 'danger'} dot>
					{isLive ? t('panel.nodes.status.online') : t('panel.nodes.status.offline')}
				</Badge>
			</div>

			<div className="flex flex-wrap items-center gap-2 text-xs text-(--text-muted)">
				{node.region && <Badge variant="muted">{node.region}</Badge>}
				{node.publicIp && <CopyButton value={node.publicIp} label={node.publicIp} variant="pill" size="sm" />}
				{node.latencyMs !== null && <Badge variant="outline">{`${node.latencyMs}ms`}</Badge>}
				<Badge variant="accent">{t('panel.nodes.appCount', { count: String(node.appCount || 0) })}</Badge>
			</div>

			{metrics ? (
				<div className="grid grid-cols-3 gap-2 rounded-2xl bg-(--background)/50 border border-(--border)/10 p-3">
					<div className="flex flex-col gap-1">
						<span className="inline-flex items-center gap-1 text-[11px] text-(--text-muted)">
							<Cpu size={12} className="text-(--accent)" />
							{t('panel.nodes.metrics.cpu')}
						</span>
						<span className="text-sm font-bold font-mono text-(--text)">{`${cpuPct}%`}</span>
						<div className="h-1.5 w-full rounded-full bg-(--foreground) overflow-hidden">
							<div className="h-full rounded-full bg-(--accent) transition-all" style={{ width: `${cpuPct}%` }} />
						</div>
					</div>
					<div className="flex flex-col gap-1">
						<span className="inline-flex items-center gap-1 text-[11px] text-(--text-muted)">
							<Server size={12} className="text-(--accent)" />
							{t('panel.nodes.metrics.ram')}
						</span>
						<span className="text-sm font-bold font-mono text-(--text)">{`${memPct}%`}</span>
						<span className="text-[10px] font-mono text-(--text-muted) truncate">{`${formatGiB(metrics.memUsedBytes)} / ${formatGiB(metrics.memTotalBytes)}`}</span>
					</div>
					<div className="flex flex-col gap-1">
						<span className="inline-flex items-center gap-1 text-[11px] text-(--text-muted)">
							<HardDrive size={12} className="text-(--accent)" />
							{t('panel.nodes.metrics.disk')}
						</span>
						<span className="text-sm font-bold font-mono text-(--text)">{`${diskPct}%`}</span>
						<span className="text-[10px] font-mono text-(--text-muted) truncate">{`${formatGiB(metrics.diskUsedBytes)} / ${formatGiB(metrics.diskTotalBytes)}`}</span>
					</div>
				</div>
			) : (
				<div className="rounded-2xl bg-(--background)/50 border border-(--border)/10 p-3 text-xs text-(--text-muted)">
					{isLive ? t('panel.nodes.metrics.connecting') : t('panel.nodes.metrics.offlineHint')}
				</div>
			)}

			<div className="flex flex-wrap items-center justify-between gap-2 pt-1">
				<Button size="sm" onClick={() => onOpenApps(node.id)}>
					<FolderGit2 size={14} />
					{t('panel.nodes.actions.viewApps')}
				</Button>
				<div className="flex items-center gap-1.5">
					<Button size="sm" variant="secondary" onClick={() => onSyncProxy(node)} title={t('panel.nodes.actions.syncProxy')}>
						<Globe size={14} />
					</Button>
					<Button size="sm" variant="secondary" onClick={() => onRotateSecret(node)} title={t('panel.nodes.actions.rotateSecret')}>
						<KeyRound size={14} />
					</Button>
					<Button size="sm" variant="secondary" onClick={() => onEdit(node)} title={t('panel.common.edit')}>
						<Pencil size={14} />
					</Button>
					<Button size="sm" variant="danger" onClick={() => onDelete(node)} title={t('common.buttons.delete')}>
						<Trash2 size={14} />
					</Button>
				</div>
			</div>
		</div>
	);
}

export function PanelNodesView({
	nodes,
	loading,
	onRefresh,
	onOpenAppsForNode,
}: {
	nodes: PanelNode[];
	loading: boolean;
	onRefresh: () => Promise<void> | void;
	onOpenAppsForNode: (nodeId: string) => void;
}) {
	const { t } = useDictionary();
	const { getEnvUrl } = useEnvironment();
	const { toast } = useToast();

	const [query, setQuery] = useState('');
	const [modalOpen, setModalOpen] = useState(false);
	const [editingNode, setEditingNode] = useState<PanelNode | null>(null);
	const [installData, setInstallData] = useState<{ nodeName: string; installCommand: string; nodeSecret: string } | null>(null);
	const [deletingNode, setDeletingNode] = useState<PanelNode | null>(null);
	const [deleting, setDeleting] = useState(false);

	const filtered = useMemo(() => {
		const q = query.trim().toLowerCase();
		if (!q) return nodes;
		return nodes.filter((n) => `${n.name} ${n.slug} ${n.daemonUrl} ${n.publicIp} ${n.region}`.toLowerCase().includes(q));
	}, [nodes, query]);

	const handleRotateSecret = async (node: PanelNode) => {
		try {
			const res = await fetch(getEnvUrl(`https://api.xernerx.com/secure/panel/nodes/${encodeURIComponent(node.id)}`), {
				method: 'POST',
				credentials: 'include',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ action: 'rotate-secret' }),
			});
			const data = await res.json().catch(() => null);
			if (!res.ok) {
				toast({ type: 'error', title: data?.error || t('panel.nodes.errors.rotateFailed') });
				return;
			}
			setEditingNode(null);
			setInstallData({
				nodeName: node.name,
				installCommand: data.installCommand,
				nodeSecret: data.nodeSecret,
			});
			setModalOpen(true);
		} catch (err: any) {
			toast({ type: 'error', title: err?.message || t('panel.nodes.errors.rotateFailed') });
		}
	};

	const handleSyncProxy = async (node: PanelNode) => {
		try {
			const res = await fetch(getEnvUrl(`https://api.xernerx.com/secure/panel/nodes/${encodeURIComponent(node.id)}`), {
				method: 'POST',
				credentials: 'include',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ action: 'sync-proxy' }),
			});
			const data = await res.json().catch(() => null);
			if (!res.ok) {
				toast({ type: 'error', title: data?.error || t('panel.nodes.errors.syncFailed') });
				return;
			}
			toast({ type: 'success', title: t('panel.nodes.toasts.proxySynced') });
		} catch (err: any) {
			toast({ type: 'error', title: err?.message || t('panel.nodes.errors.syncFailed') });
		}
	};

	const handleConfirmDelete = async () => {
		if (!deletingNode) return;
		setDeleting(true);
		try {
			const res = await fetch(getEnvUrl(`https://api.xernerx.com/secure/panel/nodes/${encodeURIComponent(deletingNode.id)}`), {
				method: 'DELETE',
				credentials: 'include',
			});
			if (!res.ok) {
				const data = await res.json().catch(() => null);
				toast({ type: 'error', title: data?.error || t('panel.nodes.errors.deleteFailed') });
				return;
			}
			toast({ type: 'success', title: t('panel.nodes.toasts.deleted') });
			setDeletingNode(null);
			await onRefresh();
		} finally {
			setDeleting(false);
		}
	};

	return (
		<div className="flex flex-col w-full" style={{ gap: 'var(--ui-gap)' }}>
			<div
				className="flex flex-wrap items-center justify-between rounded-3xl bg-(--foreground)/30 backdrop-blur-md border border-(--border)/10 shadow-sm"
				style={{ padding: 'var(--ui-gap)', gap: 'var(--ui-gap)' }}
			>
				<div className="flex flex-col gap-0.5">
					<h1 className="text-2xl font-bold text-(--text)" style={{ fontFamily: 'var(--font-fredoka)' }}>
						{t('panel.nodes.title')}
					</h1>
					<p className="text-xs text-(--text-muted)">{t('panel.nodes.subtitle')}</p>
				</div>
				<div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
					<div className="w-full sm:w-64">
						<Input variant="search" shortcut={true} value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('panel.nodes.searchPlaceholder')} />
					</div>
					<Button variant="secondary" onClick={() => onRefresh()} loading={loading}>
						<RefreshCw size={15} />
						{t('panel.common.refresh')}
					</Button>
					<Button
						onClick={() => {
							setEditingNode(null);
							setInstallData(null);
							setModalOpen(true);
						}}
					>
						<Plus size={15} />
						{t('panel.nodes.actions.addServer')}
					</Button>
				</div>
			</div>

			{filtered.length === 0 ? (
				<EmptyState
					icon={<RotateCw size={24} />}
					title={t('panel.nodes.empty.title')}
					description={t('panel.nodes.empty.description')}
					action={
						<Button
							onClick={() => {
								setEditingNode(null);
								setInstallData(null);
								setModalOpen(true);
							}}
						>
							<Plus size={15} />
							{t('panel.nodes.actions.addServer')}
						</Button>
					}
				/>
			) : (
				<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3" style={{ gap: 'var(--ui-gap)' }}>
					{filtered.map((node) => (
						<NodeCard
							key={node.id}
							node={node}
							onEdit={(target) => {
								setInstallData(null);
								setEditingNode(target);
								setModalOpen(true);
							}}
							onDelete={(target) => setDeletingNode(target)}
							onRotateSecret={handleRotateSecret}
							onSyncProxy={handleSyncProxy}
							onOpenApps={onOpenAppsForNode}
						/>
					))}
				</div>
			)}

			<PanelNodeModal
				open={modalOpen}
				onOpenChange={(next) => {
					setModalOpen(next);
					if (!next) setInstallData(null);
				}}
				editingNode={editingNode}
				installData={installData}
				onSaved={(createdInstall) => {
					if (createdInstall) setInstallData(createdInstall);
					void onRefresh();
				}}
			/>

			<Confirm
				open={Boolean(deletingNode)}
				onOpenChange={(next) => {
					if (!next) setDeletingNode(null);
				}}
				variant="danger"
				title={t('panel.nodes.deleteConfirm.title')}
				description={t('panel.nodes.deleteConfirm.description', { name: deletingNode?.name || '' })}
				confirmKeyword={deletingNode?.slug}
				confirmText={t('common.buttons.delete')}
				cancelText={t('common.buttons.cancel')}
				loading={deleting}
				onConfirm={handleConfirmDelete}
			/>
		</div>
	);
}
