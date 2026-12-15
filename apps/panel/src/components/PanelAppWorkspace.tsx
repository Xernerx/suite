/** @format */
'use client';

import { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, Cpu, Folder, Globe, Pencil, Play, RefreshCw, Rocket, RotateCw, ScrollText, Server, Settings2, Square, Terminal as TerminalIcon, Trash2 } from 'lucide-react';
import { useDictionary, useEnvironment, useToast } from '@xernerx/providers';
import { Badge, Button, Confirm, Input, Selector, Tabs } from '@xernerx/ui';
import { PanelAppFilesTab } from './PanelAppFilesTab';
import { PanelAppModal } from './PanelAppModal';
import { useDaemonSocket } from './useDaemonSocket';
import type { PanelApp, PanelNode } from './types';

export function PanelAppWorkspace({
	appId,
	nodes,
	initialTab = 'console',
	onTabChange,
	onBack,
	onChanged,
	onDeleted,
}: {
	appId: string;
	nodes: PanelNode[];
	initialTab?: 'console' | 'files' | 'settings';
	onTabChange?: (tab: 'console' | 'files' | 'settings') => void;
	onBack: () => void;
	onChanged?: () => void;
	onDeleted: () => void;
}) {
	const { t } = useDictionary();
	const { getEnvUrl, isReady } = useEnvironment();
	const { toast } = useToast();

	const [app, setApp] = useState<PanelApp | null>(null);
	const [node, setNode] = useState<PanelNode | null>(null);
	const [loading, setLoading] = useState(true);
	const [activeTab, setActiveTab] = useState<'console' | 'files' | 'settings'>(initialTab);

	useEffect(() => {
		setActiveTab(initialTab);
	}, [initialTab]);

	const [busyAction, setBusyAction] = useState<string | null>(null);
	const [editModalOpen, setEditModalOpen] = useState(false);
	const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
	const [deleting, setDeleting] = useState(false);

	const [logBuffer, setLogBuffer] = useState('');
	const [terminalTarget, setTerminalTarget] = useState<'workspace' | 'container'>('workspace');
	const [terminalOutput, setTerminalOutput] = useState('');
	const [terminalInput, setTerminalInput] = useState('');
	const [activeTermStreamId, setActiveTermStreamId] = useState<string | null>(null);

	const fetchDetail = useCallback(async () => {
		if (!isReady) return;
		setLoading(true);
		try {
			const res = await fetch(getEnvUrl(`https://api.xernerx.com/secure/panel/apps/${encodeURIComponent(appId)}`), {
				credentials: 'include',
			});
			const data = await res.json().catch(() => null);
			if (!res.ok || !data?.app) {
				toast({ type: 'error', title: data?.error || t('panel.apps.errors.loadFailed') });
				return;
			}
			setApp(data.app);
			setNode(data.node || null);
		} finally {
			setLoading(false);
		}
	}, [appId, getEnvUrl, isReady, t, toast]);

	useEffect(() => {
		void fetchDetail();
	}, [fetchDetail]);

	const { status, metrics, projectsRoot, callRpc, sendFrame, onStream, reconnect } = useDaemonSocket(app?.nodeId, Boolean(app?.nodeId));
	const socketConnected = status === 'connected';

	useEffect(() => {
		if (activeTab !== 'console' || !app || !socketConnected) return;
		const logStreamId = `logs_${app.id}_${Date.now().toString(36)}`;
		setLogBuffer('');

		const unsub = onStream((pkt) => {
			if (pkt.streamId !== logStreamId) return;
			if (pkt.chunk) setLogBuffer((prev) => (prev + pkt.chunk!).slice(-40_000));
		});

		sendFrame({
			streamId: logStreamId,
			type: 'logs.open',
			params: {
				projectSlug: app.slug,
				serviceSlug: 'app',
				sourceKind: app.sourceKind,
				tail: 250,
			},
		});

		return () => {
			unsub();
			sendFrame({ streamId: logStreamId, type: 'logs.close' });
		};
	}, [activeTab, app, onStream, sendFrame, socketConnected]);

	useEffect(() => {
		if (activeTab !== 'console' || !app || !socketConnected) {
			setActiveTermStreamId(null);
			return;
		}
		const streamId = `term_${app.slug}_${terminalTarget}_${Date.now().toString(36)}`;
		setActiveTermStreamId(streamId);
		setTerminalOutput('');

		const unsub = onStream((pkt) => {
			if (pkt.streamId !== streamId) return;
			if (pkt.chunk) setTerminalOutput((prev) => (prev + pkt.chunk!).slice(-40_000));
			if (pkt.ended) {
				setTerminalOutput((prev) => `${prev}\n[process exited${pkt.exitCode !== undefined ? ` (${pkt.exitCode})` : ''}${pkt.error ? `: ${pkt.error}` : ''}]\n`);
			}
		});

		const targetPayload = terminalTarget === 'workspace' ? { kind: 'project', projectSlug: app.slug } : { kind: 'container', projectSlug: app.slug, serviceSlug: 'app' };

		sendFrame({
			streamId,
			type: 'terminal.open',
			params: {
				target: targetPayload,
				cols: 120,
				rows: 30,
			},
		});

		return () => {
			unsub();
			sendFrame({ streamId, type: 'terminal.close' });
		};
	}, [activeTab, app, onStream, sendFrame, socketConnected, terminalTarget]);

	const triggerAppAction = async (action: 'deploy' | 'start' | 'stop' | 'restart') => {
		if (!app) return;
		setBusyAction(action);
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
			await fetchDetail();
			onChanged?.();
		} catch (err: any) {
			toast({ type: 'error', title: err?.message || t('panel.apps.errors.actionFailed') });
		} finally {
			setBusyAction(null);
		}
	};

	const handleSyncDomains = async () => {
		if (!app?.nodeId) return;
		try {
			const res = await fetch(getEnvUrl(`https://api.xernerx.com/secure/panel/nodes/${encodeURIComponent(app.nodeId)}`), {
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

	const handleDeleteApp = async () => {
		if (!app) return;
		setDeleting(true);
		try {
			const res = await fetch(getEnvUrl(`https://api.xernerx.com/secure/panel/apps/${encodeURIComponent(app.id)}`), {
				method: 'DELETE',
				credentials: 'include',
			});
			if (!res.ok) {
				const data = await res.json().catch(() => null);
				toast({ type: 'error', title: data?.error || t('panel.apps.errors.deleteFailed') });
				return;
			}
			toast({ type: 'success', title: t('panel.apps.toasts.deleted') });
			setConfirmDeleteOpen(false);
			onDeleted();
		} finally {
			setDeleting(false);
		}
	};

	const handleTerminalSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		if (!activeTermStreamId || !socketConnected) return;
		sendFrame({
			streamId: activeTermStreamId,
			type: 'terminal.input',
			data: `${terminalInput}\n`,
		});
		setTerminalInput('');
	};

	if (!app) {
		return (
			<div className="rounded-3xl bg-(--foreground)/30 backdrop-blur-md border border-(--border)/10 p-6 text-sm text-(--text-muted)">
				{loading ? t('panel.common.loading') : t('panel.apps.errors.loadFailed')}
			</div>
		);
	}

	const isRunning = app.status === 'running';

	return (
		<div className="flex flex-col w-full" style={{ gap: 'var(--ui-gap)' }}>
			<div
				className="flex flex-wrap items-center justify-between rounded-3xl bg-(--foreground)/30 backdrop-blur-md border border-(--border)/10 shadow-sm"
				style={{ padding: 'var(--ui-gap)', gap: 'var(--ui-gap)' }}
			>
				<div className="flex items-center gap-3 min-w-0">
					<Button variant="secondary" size="icon" onClick={onBack} title={t('common.navigation.back')}>
						<ArrowLeft size={16} />
					</Button>
					<div className="flex flex-col min-w-0">
						<div className="flex flex-wrap items-center gap-2">
							<h1 className="text-2xl font-bold text-(--text) truncate" style={{ fontFamily: 'var(--font-fredoka)' }}>
								{app.name}
							</h1>
							<Badge variant={isRunning ? 'success' : 'muted'} dot>
								{isRunning ? t('panel.apps.status.running') : t('panel.apps.status.stopped')}
							</Badge>
							<Badge variant={socketConnected ? 'outline' : 'danger'} dot>
								<Server size={11} />
								{node?.name || app.nodeId}
							</Badge>
							{metrics && (
								<Badge variant="outline">
									<Cpu size={11} />
									{`${Math.round(metrics.cpuPercent)}% CPU`}
								</Badge>
							)}
						</div>
						<span className="text-xs font-mono text-(--text-muted) truncate">{`xernerx_${app.slug}_app`}</span>
					</div>
				</div>

				<div className="flex flex-wrap items-center gap-2">
					<Button size="sm" loading={busyAction === 'deploy'} disabled={Boolean(busyAction)} onClick={() => triggerAppAction('deploy')}>
						<Rocket size={14} />
						{t('panel.apps.actions.deploy')}
					</Button>
					<Button size="sm" variant="secondary" loading={busyAction === 'start'} disabled={Boolean(busyAction)} onClick={() => triggerAppAction('start')}>
						<Play size={14} />
					</Button>
					<Button size="sm" variant="secondary" loading={busyAction === 'restart'} disabled={Boolean(busyAction)} onClick={() => triggerAppAction('restart')}>
						<RotateCw size={14} />
					</Button>
					<Button size="sm" variant="secondary" loading={busyAction === 'stop'} disabled={Boolean(busyAction)} onClick={() => triggerAppAction('stop')}>
						<Square size={14} />
					</Button>
					<Button size="sm" variant="secondary" onClick={handleSyncDomains} title={t('panel.nodes.actions.syncProxy')}>
						<Globe size={14} />
					</Button>
					<Button size="sm" variant="secondary" onClick={() => void fetchDetail()} loading={loading}>
						<RefreshCw size={14} />
					</Button>
				</div>
			</div>

			<Tabs
				activeTab={activeTab}
				onChange={(id) => {
					const next = id as 'console' | 'files' | 'settings';
					setActiveTab(next);
					onTabChange?.(next);
				}}
				tabs={[
					{ id: 'console', label: t('panel.workspace.tabs.console'), icon: <TerminalIcon size={15} /> },
					{ id: 'files', label: t('panel.workspace.tabs.files'), icon: <Folder size={15} /> },
					{ id: 'settings', label: t('panel.workspace.tabs.settings'), icon: <Settings2 size={15} /> },
				]}
			/>

			{activeTab === 'console' && (
				<div className="flex flex-col w-full" style={{ gap: 'var(--ui-gap)' }}>
					<div className="flex flex-col rounded-3xl bg-(--foreground)/30 backdrop-blur-md border border-(--border)/10 overflow-hidden">
						<div className="flex items-center justify-between px-4 py-3 border-b border-(--border)/10 bg-(--background)/50">
							<div className="flex items-center gap-2">
								<ScrollText size={15} className="text-(--accent)" />
								<span className="text-xs font-bold text-(--text)">{t('panel.apps.logsTitle', { name: app.name })}</span>
							</div>
							{!socketConnected && (
								<Button size="sm" variant="secondary" onClick={reconnect}>
									{t('panel.common.reconnect')}
								</Button>
							)}
						</div>
						<pre className="p-4 h-60 overflow-auto text-xs font-mono text-(--text) whitespace-pre-wrap break-words bg-(--background)/75">
							{socketConnected ? logBuffer || t('panel.apps.logsWaiting') : t('panel.apps.logsDaemonOffline')}
						</pre>
					</div>

					<div className="flex flex-col rounded-3xl bg-(--foreground)/30 backdrop-blur-md border border-(--border)/10 overflow-hidden">
						<div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-(--border)/10 bg-(--background)/50">
							<div className="flex items-center gap-2">
								<TerminalIcon size={15} className="text-(--accent)" />
								<span className="text-xs font-bold text-(--text)">{t('panel.code.terminal.title')}</span>
							</div>
							<div className="w-full sm:w-64">
								<Selector
									value={terminalTarget}
									onChange={(v) => setTerminalTarget(v as 'workspace' | 'container')}
									options={[
										{ value: 'workspace', label: t('panel.code.terminal.hostWorkspace') },
										{ value: 'container', label: t('panel.code.terminal.containerShell') },
									]}
									items
								/>
							</div>
						</div>

						<pre className="p-4 h-64 overflow-y-auto text-xs font-mono text-(--text) whitespace-pre-wrap break-words bg-(--background)/80">
							{socketConnected ? terminalOutput || t('panel.code.terminal.readyPrompt') : t('panel.apps.logsDaemonOffline')}
						</pre>

						<form onSubmit={handleTerminalSubmit} className="flex items-center gap-2 p-3 border-t border-(--border)/10 bg-(--background)/50">
							<Input
								value={terminalInput}
								disabled={!socketConnected}
								onChange={(e) => setTerminalInput(e.target.value)}
								placeholder={t('panel.code.terminal.inputPlaceholder')}
								className="font-mono text-xs"
								onKeyDown={(e) => {
									if (e.nativeEvent.isComposing || e.keyCode === 229) return;
								}}
							/>
							<Button type="submit" size="sm" disabled={!socketConnected}>
								{t('panel.code.terminal.run')}
							</Button>
						</form>
					</div>
				</div>
			)}

			{activeTab === 'files' && <PanelAppFilesTab app={app} node={node} projectsRoot={projectsRoot} socketConnected={socketConnected} callRpc={callRpc} onReconnect={reconnect} />}

			{activeTab === 'settings' && (
				<div className="flex flex-col rounded-3xl bg-(--foreground)/30 backdrop-blur-md border border-(--border)/10 shadow-sm" style={{ padding: 'var(--ui-gap)', gap: 'var(--ui-gap)' }}>
					<div className="grid grid-cols-1 md:grid-cols-2 gap-3">
						<div className="rounded-2xl bg-(--background)/50 border border-(--border)/10 p-4 flex flex-col gap-1">
							<span className="text-xs text-(--text-muted)">{t('panel.apps.fields.sourceKind')}</span>
							<span className="text-sm font-bold font-mono text-(--text)">{app.sourceKind}</span>
						</div>
						<div className="rounded-2xl bg-(--background)/50 border border-(--border)/10 p-4 flex flex-col gap-1">
							<span className="text-xs text-(--text-muted)">{t('panel.apps.fields.repoUrl')}</span>
							<span className="text-sm font-mono text-(--text) truncate">{app.sourceConfig?.repoUrl || app.sourceConfig?.image || 'compose.yml'}</span>
						</div>
					</div>

					<div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-(--border)/10">
						<Button onClick={() => setEditModalOpen(true)}>
							<Pencil size={14} />
							{t('panel.apps.actions.editConfig')}
						</Button>
						<Button variant="danger" onClick={() => setConfirmDeleteOpen(true)}>
							<Trash2 size={14} />
							{t('panel.apps.actions.deleteApp')}
						</Button>
					</div>
				</div>
			)}

			<PanelAppModal
				open={editModalOpen}
				onOpenChange={setEditModalOpen}
				nodes={nodes}
				editingApp={app}
				onSaved={() => {
					void fetchDetail();
					onChanged?.();
				}}
			/>

			<Confirm
				open={confirmDeleteOpen}
				onOpenChange={setConfirmDeleteOpen}
				variant="danger"
				title={t('panel.apps.deleteConfirm.title')}
				description={t('panel.apps.deleteConfirm.description', { name: app.name })}
				confirmKeyword={app.slug}
				confirmText={t('common.buttons.delete')}
				cancelText={t('common.buttons.cancel')}
				loading={deleting}
				onConfirm={handleDeleteApp}
			/>
		</div>
	);
}
