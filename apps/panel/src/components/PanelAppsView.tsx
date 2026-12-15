/** @format */
'use client';

import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Boxes, GitBranch, Play, Plus, RefreshCw, Rocket, RotateCw, Server, Square } from 'lucide-react';
import { useDictionary, useEnvironment, useToast } from '@xernerx/providers';
import { Badge, Button, EmptyState, Input, Selector } from '@xernerx/ui';
import { PanelAppModal } from './PanelAppModal';
import type { PanelApp, PanelGithubRepo, PanelNode } from './types';

export function PanelAppsView({
	apps,
	nodes,
	selectedNodeFilter,
	onNodeFilterChange,
	pendingInitialRepo,
	onClearPendingRepo,
	autoOpenCreate,
	onClearAutoOpenCreate,
	loading,
	onRefresh,
	onOpenApp,
}: {
	apps: PanelApp[];
	nodes: PanelNode[];
	selectedNodeFilter: string;
	onNodeFilterChange: (nodeId: string) => void;
	pendingInitialRepo?: PanelGithubRepo | null;
	onClearPendingRepo?: () => void;
	autoOpenCreate?: boolean;
	onClearAutoOpenCreate?: () => void;
	loading: boolean;
	onRefresh: () => Promise<void> | void;
	onOpenApp: (appSlugOrId: string) => void;
}) {
	const { t } = useDictionary();
	const { getEnvUrl } = useEnvironment();
	const { toast } = useToast();

	const [query, setQuery] = useState('');
	const [createOpen, setCreateOpen] = useState(false);
	const [busyMap, setBusyMap] = useState<Record<string, string>>({});

	useEffect(() => {
		if ((pendingInitialRepo || autoOpenCreate) && nodes.length > 0) {
			setCreateOpen(true);
			if (autoOpenCreate && onClearAutoOpenCreate) onClearAutoOpenCreate();
		}
	}, [autoOpenCreate, nodes.length, onClearAutoOpenCreate, pendingInitialRepo]);

	const filterOptions = useMemo(() => [{ value: 'all', label: t('panel.apps.filters.allServers') }, ...nodes.map((n) => ({ value: n.id, label: `${n.name} (${n.slug})` }))], [nodes, t]);

	const filtered = useMemo(() => {
		const q = query.trim().toLowerCase();
		return apps.filter((a) => {
			if (selectedNodeFilter !== 'all' && a.nodeId !== selectedNodeFilter) return false;
			if (!q) return true;
			return `${a.name} ${a.slug} ${a.description} ${a.nodeName || ''} ${a.sourceConfig?.repoUrl || ''} ${a.sourceConfig?.image || ''}`.toLowerCase().includes(q);
		});
	}, [apps, query, selectedNodeFilter]);

	const triggerQuickAction = async (app: PanelApp, action: 'deploy' | 'start' | 'stop' | 'restart') => {
		setBusyMap((prev) => ({ ...prev, [app.id]: action }));
		try {
			const res = await fetch(getEnvUrl(`https://api.xernerx.com/secure/panel/apps/${encodeURIComponent(app.id)}`), {
				method: 'POST',
				credentials: 'include',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ action }),
			});
			const data = await res.json().catch(() => null);
			if (!res.ok) {
				toast({ type: 'error', title: data?.error || t('panel.apps.errors.actionFailed') });
				return;
			}
			toast({ type: 'success', title: t(`panel.apps.toasts.${action}` as any, { name: app.name }) });
			await onRefresh();
		} catch (err: any) {
			toast({ type: 'error', title: err?.message || t('panel.apps.errors.actionFailed') });
		} finally {
			setBusyMap((prev) => {
				const next = { ...prev };
				delete next[app.id];
				return next;
			});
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
						{t('panel.apps.title')}
					</h1>
					<p className="text-xs text-(--text-muted)">{t('panel.apps.subtitle')}</p>
				</div>

				<div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
					<div className="w-full sm:w-56">
						<Input variant="search" shortcut={true} value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('panel.apps.searchPlaceholder')} />
					</div>
					<div className="w-full sm:w-52">
						<Selector value={selectedNodeFilter} options={filterOptions} onChange={onNodeFilterChange} items />
					</div>
					<Button variant="secondary" onClick={() => onRefresh()} loading={loading}>
						<RefreshCw size={15} />
					</Button>
					<Button onClick={() => setCreateOpen(true)} disabled={nodes.length === 0}>
						<Plus size={15} />
						{t('panel.apps.actions.createApp')}
					</Button>
				</div>
			</div>

			{filtered.length === 0 ? (
				<EmptyState
					icon={<Boxes size={24} />}
					title={nodes.length === 0 ? t('panel.apps.empty.noServersTitle') : t('panel.apps.empty.title')}
					description={nodes.length === 0 ? t('panel.apps.empty.noServersDescription') : t('panel.apps.empty.description')}
					action={
						nodes.length > 0 ? (
							<Button onClick={() => setCreateOpen(true)}>
								<Plus size={15} />
								{t('panel.apps.actions.createApp')}
							</Button>
						) : undefined
					}
				/>
			) : (
				<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3" style={{ gap: 'var(--ui-gap)' }}>
					{filtered.map((app) => {
						const parentNode = nodes.find((n) => n.id === app.nodeId);
						const busy = busyMap[app.id];
						const isRunning = app.status === 'running';
						const repoShort = app.sourceConfig?.repoUrl ? app.sourceConfig.repoUrl.replace(/^https?:\/\/github\.com\//i, '').replace(/\.git$/i, '') : null;

						return (
							<div
								key={app.id}
								className="flex flex-col justify-between rounded-3xl bg-(--foreground)/30 backdrop-blur-md border border-(--border)/10 shadow-sm transition-all hover:border-(--accent)/35"
								style={{ padding: 'var(--ui-gap)', gap: 'calc(var(--ui-gap) * 0.85)' }}
							>
								<div className="flex flex-col gap-2.5">
									<div className="flex items-start justify-between gap-2">
										<div className="flex items-center gap-2.5 min-w-0">
											<div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-(--accent)/10 border border-(--accent)/25 text-(--accent)">
												<Boxes size={18} />
											</div>
											<div className="flex flex-col min-w-0">
												<h3 className="text-base font-bold text-(--text) truncate" style={{ fontFamily: 'var(--font-fredoka)' }}>
													{app.name}
												</h3>
												<span className="text-xs font-mono text-(--text-muted) truncate">{app.slug}</span>
											</div>
										</div>
										<Badge variant={isRunning ? 'success' : 'muted'} dot>
											{isRunning ? t('panel.apps.status.running') : t('panel.apps.status.stopped')}
										</Badge>
									</div>

									<div className="flex flex-wrap items-center gap-1.5">
										<Badge variant={parentNode?.online ? 'outline' : 'muted'}>
											<Server size={10} />
											{app.nodeName || parentNode?.name || app.nodeId}
										</Badge>
										{repoShort && (
											<Badge variant="accent">
												<GitBranch size={10} />
												{`${repoShort}${app.sourceConfig?.branch ? `#${app.sourceConfig.branch}` : ''}`}
											</Badge>
										)}
										{app.sourceConfig?.image && <Badge variant="muted">{app.sourceConfig.image}</Badge>}
									</div>

									{app.description && <p className="text-xs text-(--text-muted) line-clamp-2 leading-relaxed">{app.description}</p>}
								</div>

								<div className="flex items-center justify-between gap-2 pt-2 border-t border-(--border)/10">
									<div className="flex items-center gap-1">
										<Button
											size="sm"
											variant="secondary"
											loading={busy === 'deploy'}
											disabled={Boolean(busy)}
											onClick={() => triggerQuickAction(app, 'deploy')}
											title={t('panel.apps.actions.deploy')}
										>
											<Rocket size={13} />
										</Button>
										<Button
											size="sm"
											variant="secondary"
											loading={busy === 'start'}
											disabled={Boolean(busy)}
											onClick={() => triggerQuickAction(app, 'start')}
											title={t('panel.apps.actions.start')}
										>
											<Play size={13} />
										</Button>
										<Button
											size="sm"
											variant="secondary"
											loading={busy === 'restart'}
											disabled={Boolean(busy)}
											onClick={() => triggerQuickAction(app, 'restart')}
											title={t('panel.apps.actions.restart')}
										>
											<RotateCw size={13} />
										</Button>
										<Button
											size="sm"
											variant="secondary"
											loading={busy === 'stop'}
											disabled={Boolean(busy)}
											onClick={() => triggerQuickAction(app, 'stop')}
											title={t('panel.apps.actions.stop')}
										>
											<Square size={13} />
										</Button>
									</div>
									<Button size="sm" onClick={() => onOpenApp(app.slug || app.id)}>
										{t('panel.apps.actions.openConsole')}
										<ArrowRight size={14} />
									</Button>
								</div>
							</div>
						);
					})}
				</div>
			)}

			<PanelAppModal
				open={createOpen}
				onOpenChange={(next) => {
					setCreateOpen(next);
					if (!next && onClearPendingRepo) onClearPendingRepo();
				}}
				nodes={nodes}
				defaultNodeId={selectedNodeFilter !== 'all' ? selectedNodeFilter : nodes[0]?.id}
				initialRepo={pendingInitialRepo}
				onSaved={(created) => {
					if (onClearPendingRepo) onClearPendingRepo();
					void onRefresh();
					if (created?.slug || created?.id) onOpenApp(created.slug || created.id);
				}}
			/>
		</div>
	);
}
