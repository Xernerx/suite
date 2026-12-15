/** @format */
'use client';

import Link from 'next/link';
import { Activity, Boxes, CheckCircle2, ExternalLink, GitBranch, Link2, Plus, Radio, RefreshCw } from 'lucide-react';
import { SidebarAccountActionButton, SidebarAccountCard } from '@xernerx/components';
import { useDictionary } from '@xernerx/providers';
import { Selector } from '@xernerx/ui';
import type { PanelApp, PanelGithubState, PanelNode } from './types';

interface PanelSidebarTopProps {
	isCollapsed: boolean;
	nodes: PanelNode[];
	apps: PanelApp[];
	activeAppId: string;
	isOverviewActive: boolean;
	onSelectApp: (appId: string) => void;
	onCloseMobile: () => void;
}

export function PanelSidebarTop({ isCollapsed, nodes, apps, activeAppId, isOverviewActive, onSelectApp, onCloseMobile }: PanelSidebarTopProps) {
	const { t } = useDictionary();

	const onlineNodes = nodes.filter((n) => n.online).length;
	const runningApps = apps.filter((a) => a.status === 'running').length;
	const resolvedActiveApp = apps.find((a) => a.id === activeAppId || a.slug === activeAppId) || apps[0] || null;
	const hasOnlineServer = onlineNodes > 0;

	const overviewSubtitle = t('panel.sidebar.overviewSubtitle', {
		running: String(runningApps),
		projects: String(apps.length),
	});

	if (isCollapsed) {
		return (
			<div className="flex flex-col items-center gap-2">
				<Link
					href="/"
					onClick={onCloseMobile}
					title={`${t('panel.sidebar.controlPlaneLabel')}: ${t('panel.sidebar.overviewTitle')}`}
					aria-label={`${t('panel.sidebar.controlPlaneLabel')}: ${t('panel.sidebar.overviewTitle')}`}
					className={`relative flex h-10 w-10 items-center justify-center rounded-2xl overflow-hidden border transition-all cursor-pointer ${
						isOverviewActive
							? 'border-(--accent) bg-(--accent)/20 text-(--accent) ring-2 ring-(--accent)/35 shadow-[0_0_14px_color-mix(in_srgb,var(--accent)_35%,transparent)]'
							: 'border-(--border)/20 bg-(--foreground)/40 text-(--text-muted) hover:text-(--text) hover:border-(--accent)/60'
					}`}
				>
					<Radio size={17} className="relative z-10" />
					{hasOnlineServer && <span className="absolute top-1 right-1 z-20 h-2 w-2 rounded-full bg-(--accent-green) ring-2 ring-(--background) animate-pulse" />}
				</Link>

				{resolvedActiveApp ? (
					<button
						type="button"
						title={`${resolvedActiveApp.name} (${resolvedActiveApp.status === 'running' ? t('panel.apps.status.running') : t('panel.apps.status.stopped')})`}
						aria-label={resolvedActiveApp.name}
						onClick={() => {
							const idx = apps.findIndex((a) => a.id === resolvedActiveApp.id);
							const next = apps[(idx + 1) % apps.length] || resolvedActiveApp;
							onSelectApp(next.id);
							onCloseMobile();
						}}
						className="relative flex h-10 w-10 items-center justify-center rounded-2xl overflow-hidden border border-(--accent)/40 bg-(--foreground)/40 hover:border-(--accent) transition-all cursor-pointer shadow-xs"
					>
						<span className="text-xs font-extrabold text-(--accent)" style={{ fontFamily: 'var(--font-fredoka)' }}>
							{resolvedActiveApp.name.slice(0, 2).toUpperCase()}
						</span>
						{resolvedActiveApp.status === 'running' && <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-(--accent-green) ring-2 ring-(--background)" />}
					</button>
				) : (
					<Link
						href="/projects?create=1"
						onClick={onCloseMobile}
						title={t('panel.sidebar.createFirstProject')}
						aria-label={t('panel.sidebar.createFirstProject')}
						className="flex h-10 w-10 items-center justify-center rounded-2xl border border-dashed border-(--accent)/40 bg-(--accent)/10 text-(--accent) hover:bg-(--accent) hover:text-(--accent-contrast) transition-all cursor-pointer"
					>
						<Plus size={16} />
					</Link>
				)}
			</div>
		);
	}

	return (
		<div className="flex flex-col gap-3">
			{/* Control Plane Overview Card (Navigates to '/') */}
			<div className="flex flex-col gap-1.5">
				<div className="flex items-center justify-between px-4">
					<span className="text-[11px] font-bold uppercase tracking-wider text-(--text-muted)">{t('panel.sidebar.controlPlaneLabel')}</span>
					<span className={`inline-flex items-center gap-1 text-[10px] font-extrabold ${hasOnlineServer ? 'text-(--accent-green)' : 'text-(--text-muted)'}`}>
						{hasOnlineServer && <span className="h-1.5 w-1.5 rounded-full bg-(--accent-green) animate-pulse" />}
						<span>{t('panel.sidebar.onlineBadge', { online: String(onlineNodes), total: String(nodes.length) })}</span>
					</span>
				</div>

				<Link
					href="/"
					onClick={onCloseMobile}
					className={`group relative flex items-center justify-between gap-2.5 overflow-hidden rounded-2xl border px-3 py-2.5 transition-all cursor-pointer ${
						isOverviewActive
							? 'border-(--accent) ring-1 ring-(--accent)/45 bg-(--active-accent)/35 shadow-[0_0_18px_color-mix(in_srgb,var(--accent)_25%,transparent)]'
							: 'border-(--border)/15 bg-(--foreground)/35 hover:border-(--accent)/55 hover:bg-(--foreground)/50'
					}`}
				>
					<div className="relative z-10 flex min-w-0 items-center gap-2.5">
						<div
							className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border ${
								hasOnlineServer
									? 'border-(--accent-green)/35 bg-(--accent-green)/15 text-(--accent-green)'
									: isOverviewActive
										? 'border-(--accent)/35 bg-(--accent)/15 text-(--accent)'
										: 'border-(--border)/15 bg-(--background)/60 text-(--text-muted)'
							}`}
						>
							<Activity size={15} />
						</div>

						<div className="flex min-w-0 flex-col leading-tight">
							<span className="truncate text-[13px] font-extrabold text-(--text)" style={{ fontFamily: 'var(--font-fredoka)' }}>
								{t('panel.sidebar.overviewTitle')}
							</span>
							<span className="truncate text-[10px] font-medium text-(--text-muted)">{overviewSubtitle}</span>
						</div>
					</div>
				</Link>
			</div>

			{/* Active Project Top Selector */}
			<div className="flex flex-col gap-1.5">
				<div className="flex items-center justify-between px-4">
					<span className="text-[11px] font-bold uppercase tracking-wider text-(--text-muted)">{t('panel.sidebar.activeProjectLabel')}</span>
					<Link href="/projects?create=1" onClick={onCloseMobile} className="text-[10px] font-extrabold text-(--accent) hover:underline cursor-pointer">
						{t('panel.sidebar.newProjectShort')}
					</Link>
				</div>

				{resolvedActiveApp ? (
					<Selector
						items={true}
						value={resolvedActiveApp.id}
						toggleClassName="min-w-0! h-12 pl-2.5 pr-3"
						optionClassName="h-11 pl-2! pr-3! py-0!"
						onChange={(val) => {
							onSelectApp(val);
							onCloseMobile();
						}}
						options={apps.map((app) => {
							const isRunning = app.status === 'running';
							return {
								value: app.id,
								label: (
									<span className="flex w-full items-center justify-between gap-2.5">
										<span className="flex min-w-0 items-center gap-2.5">
											<span
												className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
													isRunning ? 'border-(--accent-green)/35 bg-(--accent-green)/15 text-(--accent-green)' : 'border-(--accent)/30 bg-(--accent)/10 text-(--accent)'
												}`}
											>
												<Boxes size={15} />
											</span>
											<span className="truncate text-[14px] font-extrabold leading-none tracking-wide text-(--text)" style={{ fontFamily: 'var(--font-fredoka)' }}>
												{app.name}
											</span>
										</span>
										<span
											className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-extrabold leading-none shrink-0 border ${
												isRunning ? 'bg-(--accent-green)/15 text-(--accent-green) border-(--accent-green)/35' : 'bg-(--background)/65 text-(--text-muted) border-(--border)/20'
											}`}
										>
											<span className={`h-1.5 w-1.5 rounded-full ${isRunning ? 'bg-(--accent-green)' : 'bg-(--text-muted)'}`} />
											{isRunning ? t('panel.apps.status.running') : t('panel.apps.status.stopped')}
										</span>
									</span>
								),
							};
						})}
					/>
				) : (
					<Link
						href="/projects?create=1"
						onClick={onCloseMobile}
						className="flex h-11 w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-(--accent)/40 bg-(--accent)/10 px-3 text-xs font-bold text-(--accent) hover:bg-(--accent) hover:text-(--accent-contrast) transition-all cursor-pointer"
					>
						<Plus size={14} />
						<span>{t('panel.sidebar.createFirstProject')}</span>
					</Link>
				)}
			</div>
		</div>
	);
}

interface PanelSidebarBottomProps {
	isCollapsed: boolean;
	github: PanelGithubState;
	isRefreshing: boolean;
	onOpenGithub: () => void;
	onRefresh: () => void;
}

export function PanelSidebarBottom({ isCollapsed, github, isRefreshing, onOpenGithub, onRefresh }: PanelSidebarBottomProps) {
	const { t } = useDictionary();

	if (github.configured && github.account) {
		const loginTitle = t('panel.sidebar.githubConnected', { login: github.account.login });
		const subtitle = t('panel.sidebar.githubReposSubtitle', { count: String(github.repos.length) });

		return (
			<SidebarAccountCard
				isCollapsed={isCollapsed}
				title={loginTitle}
				subtitle={subtitle}
				avatarUrl={github.account.avatarUrl || undefined}
				avatarAlt={github.account.login}
				avatarShape="squircle"
				avatarFallback={<GitBranch size={16} className="text-(--accent-green)" />}
				badge={<CheckCircle2 size={13} className="text-(--accent-green) shrink-0" />}
				subtitleIcon={<ExternalLink size={11} className="opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />}
				tooltip={`${loginTitle} — ${subtitle}`}
				onClick={onOpenGithub}
				actions={
					<SidebarAccountActionButton onClick={onRefresh} disabled={isRefreshing} tooltip={t('panel.common.refresh')}>
						<RefreshCw size={isCollapsed ? 20 : 18} className={isRefreshing ? 'animate-spin text-(--accent)' : ''} />
					</SidebarAccountActionButton>
				}
			/>
		);
	}

	return (
		<SidebarAccountCard
			isCollapsed={isCollapsed}
			title={t('panel.sidebar.connectGithub')}
			subtitle={t('panel.sidebar.githubSubtitle')}
			avatarShape="squircle"
			avatarFallback={<Link2 size={16} className="text-(--accent)" />}
			tooltip={t('panel.sidebar.connectGithub')}
			onClick={onOpenGithub}
			actions={
				<SidebarAccountActionButton onClick={onRefresh} disabled={isRefreshing} tooltip={t('panel.common.refresh')}>
					<RefreshCw size={isCollapsed ? 20 : 18} className={isRefreshing ? 'animate-spin text-(--accent)' : ''} />
				</SidebarAccountActionButton>
			}
		/>
	);
}
