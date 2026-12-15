/** @format */
'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Boxes, Folder, GitBranch, KeyRound, Server, Settings2, ShieldAlert, Terminal } from 'lucide-react';
import { useDictionary, useEnvironment, useSession, useSidebar, useUser, type SidebarNavItem } from '@xernerx/providers';
import { PanelSidebarBottom, PanelSidebarTop } from './PanelSidebarSlots';
import { PanelSkeleton } from './PanelSkeleton';
import ReturnPage from './ReturnPage';
import type { PanelApp, PanelGithubRepo, PanelGithubState, PanelNode, PanelSshKey } from './types';

const ACTIVE_APP_STORAGE_KEY = 'xernerx_panel_active_app';

interface PanelContextValue {
	nodes: PanelNode[];
	apps: PanelApp[];
	sshKeys: PanelSshKey[];
	githubState: PanelGithubState;
	dataLoading: boolean;
	fetchAllData: () => Promise<void>;
	activeApp: PanelApp | null;
	activeAppId: string;
	setActiveAppId: (id: string) => void;
	selectedNodeFilter: string;
	setSelectedNodeFilter: (nodeId: string) => void;
	pendingInitialRepo: PanelGithubRepo | null;
	setPendingInitialRepo: (repo: PanelGithubRepo | null) => void;
}

const PanelContext = createContext<PanelContextValue | null>(null);

export function usePanel(): PanelContextValue {
	const ctx = useContext(PanelContext);
	if (!ctx) throw new Error('usePanel must be used within PanelProvider');
	return ctx;
}

export function PanelProvider({ children, initialDbError }: { children: React.ReactNode; initialDbError?: string | null }) {
	const router = useRouter();
	const pathname = usePathname();
	const { data: session, status } = useSession();
	const { user, loading: userLoading } = useUser() as { user: any; loading: boolean };
	const { getEnvUrl, isReady } = useEnvironment();
	const { t } = useDictionary();
	const { show, setNavItems, clearNavItems, setTopSlot, setAccountSlot, setMobileOpen, setView } = useSidebar();

	const [roleLoading, setRoleLoading] = useState(true);
	const [authorized, setAuthorized] = useState(false);

	const [nodes, setNodes] = useState<PanelNode[]>([]);
	const [apps, setApps] = useState<PanelApp[]>([]);
	const [sshKeys, setSshKeys] = useState<PanelSshKey[]>([]);
	const [githubState, setGithubState] = useState<PanelGithubState>({ configured: false, source: null, account: null, repos: [] });
	const [dataLoading, setDataLoading] = useState(false);

	const [activeAppId, setActiveAppIdState] = useState<string>(() => {
		if (typeof window !== 'undefined') {
			try {
				return localStorage.getItem(ACTIVE_APP_STORAGE_KEY) || '';
			} catch {}
		}
		return '';
	});
	const [selectedNodeFilter, setSelectedNodeFilter] = useState<string>('all');
	const [pendingInitialRepo, setPendingInitialRepo] = useState<PanelGithubRepo | null>(null);

	const setActiveAppId = useCallback((id: string) => {
		setActiveAppIdState(id);
		if (typeof window !== 'undefined') {
			try {
				if (id) localStorage.setItem(ACTIVE_APP_STORAGE_KEY, id);
				else localStorage.removeItem(ACTIVE_APP_STORAGE_KEY);
			} catch {}
		}
	}, []);

	const fetchAllData = useCallback(async () => {
		if (!isReady) return;
		setDataLoading(true);
		try {
			const [nodesRes, appsRes, keysRes, githubRes] = await Promise.all([
				fetch(getEnvUrl('https://api.xernerx.com/secure/panel/nodes'), { credentials: 'include' }).catch(() => null),
				fetch(getEnvUrl('https://api.xernerx.com/secure/panel/apps'), { credentials: 'include' }).catch(() => null),
				fetch(getEnvUrl('https://api.xernerx.com/secure/panel/ssh-keys'), { credentials: 'include' }).catch(() => null),
				fetch(getEnvUrl('https://api.xernerx.com/secure/panel/github'), { credentials: 'include' }).catch(() => null),
			]);
			if (nodesRes?.ok) {
				const data = await nodesRes.json().catch(() => []);
				if (Array.isArray(data)) setNodes(data);
			}
			if (appsRes?.ok) {
				const data = await appsRes.json().catch(() => []);
				if (Array.isArray(data)) setApps(data);
			}
			if (keysRes?.ok) {
				const data = await keysRes.json().catch(() => []);
				if (Array.isArray(data)) setSshKeys(data);
			}
			if (githubRes?.ok) {
				const data = await githubRes.json().catch(() => null);
				if (data && typeof data === 'object') {
					setGithubState({
						configured: Boolean(data.configured),
						source: data.source || null,
						account: data.account || null,
						repos: Array.isArray(data.repos) ? data.repos : [],
						tokenError: data.tokenError,
					});
				}
			}
		} finally {
			setDataLoading(false);
		}
	}, [getEnvUrl, isReady]);

	useEffect(() => {
		if (!isReady || userLoading) return;
		let cancelled = false;

		async function checkPermissions() {
			const rawRoles = Array.isArray(user?.roles) ? user.roles : user?.role ? [user.role] : [];
			const roleIds = rawRoles.map((r: any) => (typeof r === 'string' ? r : r?.id)).filter((id: any): id is string => typeof id === 'string' && id.trim().length > 0);
			try {
				if (roleIds.length > 0) {
					const rolesRes = await fetch(getEnvUrl('https://api.xernerx.com/secure/core'), { credentials: 'include' }).catch(() => null);
					if (rolesRes?.ok) {
						const allRoles = await rolesRes.json().catch(() => []);
						const allowed = Array.isArray(allRoles) && allRoles.some((r: any) => roleIds.includes(r?.id) && (r?.permissions?.hosting === true || r?.permissions?.access === true));
						if (!cancelled) {
							setAuthorized(allowed);
							if (allowed) void fetchAllData();
						}
					}
				}
			} finally {
				if (!cancelled) setRoleLoading(false);
			}
		}

		void checkPermissions();
		return () => {
			cancelled = true;
		};
	}, [fetchAllData, getEnvUrl, isReady, user, userLoading]);

	// Sync activeAppId with URL when visiting /projects/[slug]
	useEffect(() => {
		if (!pathname.startsWith('/projects/') || apps.length === 0) return;
		const seg = decodeURIComponent(pathname.slice('/projects/'.length).split('/')[0] || '');
		if (!seg) return;
		const matched = apps.find((a) => a.slug === seg || a.id === seg);
		if (matched && matched.id !== activeAppId) {
			setActiveAppId(matched.id);
		}
	}, [activeAppId, apps, pathname, setActiveAppId]);

	const activeApp = useMemo(() => {
		if (apps.length === 0) return null;
		return apps.find((a) => a.id === activeAppId || a.slug === activeAppId) || apps[0] || null;
	}, [activeAppId, apps]);

	const handleSelectSidebarApp = useCallback(
		(nextAppId: string) => {
			setActiveAppId(nextAppId);
			const target = apps.find((a) => a.id === nextAppId || a.slug === nextAppId);
			if (!target) return;
			if (pathname.startsWith('/projects/')) {
				const parts = pathname.slice('/projects/'.length).split('/');
				const subTab = parts[1];
				if (subTab === 'files' || subTab === 'settings') {
					router.push(`/projects/${encodeURIComponent(target.slug)}/${subTab}`);
					return;
				}
			}
			router.push(`/projects/${encodeURIComponent(target.slug)}`);
		},
		[apps, pathname, router, setActiveAppId]
	);

	// Configure Sidebar Top Slot, Subdirectory NavItems, and Account Slot
	useEffect(() => {
		if (!isReady || status === 'loading' || userLoading || roleLoading || !session || !authorized) return;

		show();

		const isOverviewActive = pathname === '/';
		const isProjectsIndex = pathname === '/projects';
		const isProjectDetail = pathname.startsWith('/projects/');
		const detailParts = isProjectDetail ? pathname.slice('/projects/'.length).split('/') : [];
		const detailSub = detailParts[1] || 'console';

		const items: SidebarNavItem[] = [];

		if (activeApp) {
			items.push(
				{
					category: activeApp.name,
					icon: Terminal,
					label: t('panel.workspace.tabs.console'),
					href: `/projects/${encodeURIComponent(activeApp.slug)}`,
					view: isProjectDetail && detailSub !== 'files' && detailSub !== 'settings' ? 'active' : undefined,
				},
				{
					category: activeApp.name,
					icon: Folder,
					label: t('panel.workspace.tabs.files'),
					href: `/projects/${encodeURIComponent(activeApp.slug)}/files`,
					view: isProjectDetail && detailSub === 'files' ? 'active' : undefined,
				},
				{
					category: activeApp.name,
					icon: Settings2,
					label: t('panel.workspace.tabs.settings'),
					href: `/projects/${encodeURIComponent(activeApp.slug)}/settings`,
					view: isProjectDetail && detailSub === 'settings' ? 'active' : undefined,
				}
			);
		}

		items.push(
			{
				category: t('panel.nav.categories.fleet'),
				icon: Boxes,
				label: t('panel.nav.items.projects'),
				href: '/projects',
				view: isProjectsIndex || (isProjectDetail && !activeApp) ? 'active' : undefined,
			},
			{
				category: t('panel.nav.categories.fleet'),
				icon: Server,
				label: t('panel.nav.items.nodes'),
				href: '/servers',
				view: pathname === '/servers' ? 'active' : undefined,
			},
			{
				category: t('panel.nav.categories.fleet'),
				icon: GitBranch,
				label: t('panel.nav.items.github'),
				href: '/repositories',
				view: pathname === '/repositories' ? 'active' : undefined,
			},
			{
				category: t('panel.nav.categories.fleet'),
				icon: KeyRound,
				label: t('panel.nav.items.sshKeys'),
				href: '/ssh-keys',
				view: pathname === '/ssh-keys' ? 'active' : undefined,
			},
			{
				category: t('panel.nav.categories.suite'),
				icon: Server,
				label: t('lib.navigation.items.hosting'),
				href: getEnvUrl('https://hosting.xernerx.com'),
			},
			{
				category: t('panel.nav.categories.suite'),
				icon: ShieldAlert,
				label: t('lib.navigation.items.admin'),
				href: getEnvUrl('https://admin.xernerx.com'),
			}
		);

		setNavItems(items);
		setView(isOverviewActive ? null : 'active');

		setTopSlot((opts) => (
			<PanelSidebarTop
				isCollapsed={Boolean(opts?.isCollapsed)}
				nodes={nodes}
				apps={apps}
				activeAppId={activeApp?.id || ''}
				isOverviewActive={isOverviewActive}
				onSelectApp={handleSelectSidebarApp}
				onCloseMobile={() => setMobileOpen(false)}
			/>
		));

		setAccountSlot((opts) => (
			<PanelSidebarBottom
				isCollapsed={Boolean(opts?.isCollapsed)}
				github={githubState}
				isRefreshing={dataLoading}
				onOpenGithub={() => {
					setMobileOpen(false);
					router.push('/repositories');
				}}
				onRefresh={() => void fetchAllData()}
			/>
		));
	}, [
		activeApp,
		apps,
		authorized,
		dataLoading,
		fetchAllData,
		getEnvUrl,
		githubState,
		handleSelectSidebarApp,
		isReady,
		nodes,
		pathname,
		roleLoading,
		router,
		session,
		setAccountSlot,
		setMobileOpen,
		setNavItems,
		setTopSlot,
		setView,
		show,
		status,
		t,
		userLoading,
	]);

	useEffect(() => {
		return () => {
			clearNavItems();
			setTopSlot(null);
			setAccountSlot(null);
		};
	}, [clearNavItems, setAccountSlot, setTopSlot]);

	if (initialDbError) {
		return <ReturnPage session={session} dbError={initialDbError} />;
	}

	if (!isReady || status === 'loading' || userLoading || roleLoading) {
		return <PanelSkeleton />;
	}

	if (!session || !authorized) {
		return <ReturnPage session={session} />;
	}

	const value: PanelContextValue = {
		nodes,
		apps,
		sshKeys,
		githubState,
		dataLoading,
		fetchAllData,
		activeApp,
		activeAppId: activeApp?.id || '',
		setActiveAppId,
		selectedNodeFilter,
		setSelectedNodeFilter,
		pendingInitialRepo,
		setPendingInitialRepo,
	};

	return (
		<PanelContext.Provider value={value}>
			<div className="flex flex-col flex-1 w-full max-w-(--page-width) mx-auto" style={{ padding: 'var(--ui-gap)', gap: 'var(--ui-gap)' }}>
				{children}
			</div>
		</PanelContext.Provider>
	);
}
