/** @format */
'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Boxes, GitBranch, KeyRound, Plus, RefreshCw, Server } from 'lucide-react';
import { useDictionary } from '@xernerx/providers';
import { Badge, Button, EmptyState } from '@xernerx/ui';
import { usePanel } from './PanelContext';

export function PanelOverviewView() {
	const router = useRouter();
	const { t } = useDictionary();
	const { nodes, apps, sshKeys, githubState, dataLoading, fetchAllData } = usePanel();

	const onlineNodes = nodes.filter((n) => n.online).length;
	const runningApps = apps.filter((a) => a.status === 'running').length;

	return (
		<div className="flex flex-col w-full" style={{ gap: 'var(--ui-gap)' }}>
			<div
				className="flex flex-wrap items-center justify-between rounded-3xl bg-(--foreground)/30 backdrop-blur-md border border-(--border)/10 shadow-sm"
				style={{ padding: 'var(--ui-gap)', gap: 'var(--ui-gap)' }}
			>
				<div className="flex flex-col gap-0.5">
					<h1 className="text-2xl font-bold text-(--text)" style={{ fontFamily: 'var(--font-fredoka)' }}>
						{t('panel.overview.title')}
					</h1>
					<p className="text-xs text-(--text-muted)">{t('panel.overview.subtitle')}</p>
				</div>

				<div className="flex flex-wrap items-center gap-2">
					<Button variant="secondary" onClick={() => void fetchAllData()} loading={dataLoading}>
						<RefreshCw size={15} />
						{t('panel.common.refresh')}
					</Button>
					<Button variant="secondary" onClick={() => router.push('/servers')}>
						<Server size={15} />
						{t('panel.overview.manageServers')}
					</Button>
					<Button onClick={() => router.push('/projects?create=1')} disabled={nodes.length === 0}>
						<Plus size={15} />
						{t('panel.apps.actions.createApp')}
					</Button>
				</div>
			</div>

			{/* 4 Live KPI Cards */}
			<div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4" style={{ gap: 'var(--ui-gap)' }}>
				<Link
					href="/projects"
					className="flex items-center justify-between rounded-3xl bg-(--foreground)/30 backdrop-blur-md border border-(--border)/10 hover:border-(--accent)/45 transition-all p-5 gap-3"
				>
					<div className="flex flex-col gap-1 min-w-0">
						<span className="text-xs font-semibold text-(--text-muted)">{t('panel.overview.kpiProjects')}</span>
						<span className="text-2xl font-extrabold text-(--text)" style={{ fontFamily: 'var(--font-fredoka)' }}>
							{apps.length}
						</span>
						<span className="text-xs text-(--text-muted) truncate">{t('panel.overview.kpiProjectsSub', { running: String(runningApps), total: String(apps.length) })}</span>
					</div>
					<div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-(--accent)/10 border border-(--accent)/25 text-(--accent)">
						<Boxes size={20} />
					</div>
				</Link>

				<Link
					href="/servers"
					className="flex items-center justify-between rounded-3xl bg-(--foreground)/30 backdrop-blur-md border border-(--border)/10 hover:border-(--accent)/45 transition-all p-5 gap-3"
				>
					<div className="flex flex-col gap-1 min-w-0">
						<span className="text-xs font-semibold text-(--text-muted)">{t('panel.overview.kpiServers')}</span>
						<span className="text-2xl font-extrabold text-(--text)" style={{ fontFamily: 'var(--font-fredoka)' }}>
							{nodes.length}
						</span>
						<span className="text-xs text-(--text-muted) truncate">{t('panel.overview.kpiServersSub', { online: String(onlineNodes), total: String(nodes.length) })}</span>
					</div>
					<div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-(--accent)/10 border border-(--accent)/25 text-(--accent)">
						<Server size={20} />
					</div>
				</Link>

				<Link
					href="/repositories"
					className="flex items-center justify-between rounded-3xl bg-(--foreground)/30 backdrop-blur-md border border-(--border)/10 hover:border-(--accent)/45 transition-all p-5 gap-3"
				>
					<div className="flex flex-col gap-1 min-w-0">
						<span className="text-xs font-semibold text-(--text-muted)">{t('panel.overview.kpiGithub')}</span>
						<span className="text-2xl font-extrabold text-(--text)" style={{ fontFamily: 'var(--font-fredoka)' }}>
							{githubState.repos.length}
						</span>
						<span className="text-xs text-(--text-muted) truncate">
							{githubState.configured && githubState.account
								? t('panel.overview.kpiGithubConnected', { login: githubState.account.login, count: String(githubState.repos.length) })
								: t('panel.overview.kpiGithubDisconnected')}
						</span>
					</div>
					<div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-(--accent)/10 border border-(--accent)/25 text-(--accent)">
						<GitBranch size={20} />
					</div>
				</Link>

				<Link
					href="/ssh-keys"
					className="flex items-center justify-between rounded-3xl bg-(--foreground)/30 backdrop-blur-md border border-(--border)/10 hover:border-(--accent)/45 transition-all p-5 gap-3"
				>
					<div className="flex flex-col gap-1 min-w-0">
						<span className="text-xs font-semibold text-(--text-muted)">{t('panel.overview.kpiSsh')}</span>
						<span className="text-2xl font-extrabold text-(--text)" style={{ fontFamily: 'var(--font-fredoka)' }}>
							{sshKeys.length}
						</span>
						<span className="text-xs text-(--text-muted) truncate">{t('panel.overview.kpiSshSub', { count: String(sshKeys.length) })}</span>
					</div>
					<div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-(--accent)/10 border border-(--accent)/25 text-(--accent)">
						<KeyRound size={20} />
					</div>
				</Link>
			</div>

			{/* Two-Column Hosted Projects & Server Fleet Summary */}
			<div className="grid grid-cols-1 lg:grid-cols-12" style={{ gap: 'var(--ui-gap)' }}>
				<div
					className="lg:col-span-7 flex flex-col rounded-3xl bg-(--foreground)/30 backdrop-blur-md border border-(--border)/10 shadow-sm"
					style={{ padding: 'var(--ui-gap)', gap: 'var(--ui-gap)' }}
				>
					<div className="flex items-center justify-between gap-2">
						<h2 className="text-lg font-bold text-(--text)" style={{ fontFamily: 'var(--font-fredoka)' }}>
							{t('panel.overview.recentProjectsTitle')}
						</h2>
						<Button size="sm" variant="secondary" onClick={() => router.push('/projects')}>
							{t('panel.overview.viewAllProjects')}
							<ArrowRight size={14} />
						</Button>
					</div>

					{apps.length === 0 ? (
						<EmptyState
							icon={<Boxes size={22} />}
							title={nodes.length === 0 ? t('panel.apps.empty.noServersTitle') : t('panel.apps.empty.title')}
							description={nodes.length === 0 ? t('panel.apps.empty.noServersDescription') : t('panel.apps.empty.description')}
							action={
								nodes.length > 0 ? (
									<Button size="sm" onClick={() => router.push('/projects?create=1')}>
										<Plus size={14} />
										{t('panel.apps.actions.createApp')}
									</Button>
								) : undefined
							}
						/>
					) : (
						<div className="flex flex-col gap-2.5">
							{apps.slice(0, 6).map((app) => {
								const isRunning = app.status === 'running';
								const parentNode = nodes.find((n) => n.id === app.nodeId);
								return (
									<div
										key={app.id}
										className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-(--background)/50 border border-(--border)/10 p-3.5 transition-all hover:border-(--accent)/35"
									>
										<div className="flex items-center gap-3 min-w-0">
											<div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-(--accent)/10 border border-(--accent)/25 text-(--accent)">
												<Boxes size={16} />
											</div>
											<div className="flex flex-col min-w-0">
												<span className="text-sm font-bold text-(--text) truncate" style={{ fontFamily: 'var(--font-fredoka)' }}>
													{app.name}
												</span>
												<span className="text-xs font-mono text-(--text-muted) truncate">{`${app.nodeName || parentNode?.name || app.nodeId} • /${app.slug}`}</span>
											</div>
										</div>
										<div className="flex items-center gap-2">
											<Badge variant={isRunning ? 'success' : 'muted'} dot>
												{isRunning ? t('panel.apps.status.running') : t('panel.apps.status.stopped')}
											</Badge>
											<Button size="sm" onClick={() => router.push(`/projects/${encodeURIComponent(app.slug)}`)}>
												{t('panel.apps.actions.openConsole')}
												<ArrowRight size={13} />
											</Button>
										</div>
									</div>
								);
							})}
						</div>
					)}
				</div>

				<div
					className="lg:col-span-5 flex flex-col rounded-3xl bg-(--foreground)/30 backdrop-blur-md border border-(--border)/10 shadow-sm"
					style={{ padding: 'var(--ui-gap)', gap: 'var(--ui-gap)' }}
				>
					<div className="flex items-center justify-between gap-2">
						<h2 className="text-lg font-bold text-(--text)" style={{ fontFamily: 'var(--font-fredoka)' }}>
							{t('panel.overview.fleetHealthTitle')}
						</h2>
						<Button size="sm" variant="secondary" onClick={() => router.push('/servers')}>
							{t('panel.overview.manageServers')}
							<ArrowRight size={14} />
						</Button>
					</div>

					{nodes.length === 0 ? (
						<EmptyState icon={<Server size={22} />} title={t('panel.nodes.empty.title')} description={t('panel.nodes.empty.description')} />
					) : (
						<div className="flex flex-col gap-2.5">
							{nodes.map((node) => (
								<div key={node.id} className="flex items-center justify-between gap-3 rounded-2xl bg-(--background)/50 border border-(--border)/10 p-3.5">
									<div className="flex items-center gap-3 min-w-0">
										<div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-(--accent)/10 border border-(--accent)/25 text-(--accent)">
											<Server size={16} />
										</div>
										<div className="flex flex-col min-w-0">
											<span className="text-sm font-bold text-(--text) truncate" style={{ fontFamily: 'var(--font-fredoka)' }}>
												{node.name}
											</span>
											<span className="text-xs font-mono text-(--text-muted) truncate">{node.region || node.daemonUrl}</span>
										</div>
									</div>
									<div className="flex items-center gap-2 shrink-0">
										{node.latencyMs !== null && <Badge variant="outline">{`${node.latencyMs}ms`}</Badge>}
										<Badge variant={node.online ? 'success' : 'danger'} dot>
											{node.online ? t('panel.nodes.status.online') : t('panel.nodes.status.offline')}
										</Badge>
									</div>
								</div>
							))}
						</div>
					)}
				</div>
			</div>
		</div>
	);
}
