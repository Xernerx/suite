/** @format */
'use client';

import { useMemo, useState } from 'react';
import { CheckCircle2, ExternalLink, FolderGit2, GitBranch, KeyRound, Lock, RefreshCw, Trash2, Unlock } from 'lucide-react';
import { useDictionary, useEnvironment, useToast } from '@xernerx/providers';
import { Badge, Button, Confirm, CopyButton, EmptyState, Input } from '@xernerx/ui';
import type { PanelGithubRepo, PanelGithubState } from './types';

export function PanelGithubView({
	github,
	loading,
	onRefresh,
	onCreateAppFromRepo,
}: {
	github: PanelGithubState;
	loading: boolean;
	onRefresh: () => Promise<void> | void;
	onCreateAppFromRepo: (repo: PanelGithubRepo) => void;
}) {
	const { t } = useDictionary();
	const { getEnvUrl } = useEnvironment();
	const { toast } = useToast();

	const [tokenInput, setTokenInput] = useState('');
	const [saving, setSaving] = useState(false);
	const [query, setQuery] = useState('');
	const [confirmDisconnect, setConfirmDisconnect] = useState(false);
	const [disconnecting, setDisconnecting] = useState(false);

	const filteredRepos = useMemo(() => {
		const q = query.trim().toLowerCase();
		if (!q) return github.repos;
		return github.repos.filter((r) => `${r.fullName} ${r.description} ${r.language || ''}`.toLowerCase().includes(q));
	}, [github.repos, query]);

	const handleSaveToken = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!tokenInput.trim()) return;
		setSaving(true);
		try {
			const res = await fetch(getEnvUrl('https://api.xernerx.com/secure/panel/github'), {
				method: 'POST',
				credentials: 'include',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ token: tokenInput.trim() }),
			});
			const data = await res.json().catch(() => null);
			if (!res.ok) {
				toast({ type: 'error', title: data?.error || t('panel.github.errors.saveFailed') });
				return;
			}
			toast({
				type: 'success',
				title: t('panel.github.toasts.connected', { login: data?.account?.login || 'GitHub' }),
			});
			setTokenInput('');
			await onRefresh();
		} catch (err: any) {
			toast({ type: 'error', title: err?.message || t('panel.github.errors.saveFailed') });
		} finally {
			setSaving(false);
		}
	};

	const handleDisconnect = async () => {
		setDisconnecting(true);
		try {
			const res = await fetch(getEnvUrl('https://api.xernerx.com/secure/panel/github'), {
				method: 'DELETE',
				credentials: 'include',
			});
			if (!res.ok) {
				toast({ type: 'error', title: t('panel.github.errors.disconnectFailed') });
				return;
			}
			toast({ type: 'success', title: t('panel.github.toasts.disconnected') });
			setConfirmDisconnect(false);
			await onRefresh();
		} finally {
			setDisconnecting(false);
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
						{t('panel.github.title')}
					</h1>
					<p className="text-xs text-(--text-muted)">{t('panel.github.subtitle')}</p>
				</div>

				<div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
					{github.configured && (
						<div className="w-full sm:w-64">
							<Input variant="search" shortcut={true} value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('panel.github.searchPlaceholder')} />
						</div>
					)}
					<Button variant="secondary" onClick={() => onRefresh()} loading={loading}>
						<RefreshCw size={15} />
						{t('panel.common.refresh')}
					</Button>
				</div>
			</div>

			<div
				className="grid grid-cols-1 lg:grid-cols-12 rounded-3xl bg-(--foreground)/30 backdrop-blur-md border border-(--border)/10 shadow-sm"
				style={{ padding: 'var(--ui-gap)', gap: 'var(--ui-gap)' }}
			>
				<div className="lg:col-span-5 flex flex-col justify-between rounded-2xl bg-(--background)/50 border border-(--border)/10 p-4 gap-3">
					<div className="flex items-start justify-between gap-3">
						<div className="flex items-center gap-3 min-w-0">
							{github.account?.avatarUrl ? (
								<img src={github.account.avatarUrl} alt={github.account.login} className="h-11 w-11 rounded-full border border-(--border)/15 shrink-0" />
							) : (
								<div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-(--accent)/10 border border-(--accent)/25 text-(--accent)">
									<KeyRound size={20} />
								</div>
							)}
							<div className="flex flex-col min-w-0">
								<span className="text-base font-bold text-(--text) truncate" style={{ fontFamily: 'var(--font-fredoka)' }}>
									{github.account ? `@${github.account.login}` : t('panel.github.notConnected')}
								</span>
								<span className="text-xs text-(--text-muted) truncate">
									{github.configured ? t('panel.github.repoCount', { count: String(github.repos.length) }) : github.tokenError || t('panel.github.scopesHint')}
								</span>
							</div>
						</div>
						<Badge variant={github.configured ? 'success' : 'warning'} dot>
							{github.configured ? (github.source === 'env' ? t('panel.github.sourceEnv') : t('panel.github.sourcePanel')) : t('panel.github.statusMissing')}
						</Badge>
					</div>

					<div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-(--border)/10">
						<span className="inline-flex items-center gap-1.5 text-xs text-(--text-muted)">
							<CheckCircle2 size={13} className="text-(--accent)" />
							{t('panel.github.submodulesBadge')}
						</span>
						{github.source === 'panel' && (
							<Button size="sm" variant="danger" onClick={() => setConfirmDisconnect(true)}>
								<Trash2 size={13} />
								{t('panel.github.actions.removeToken')}
							</Button>
						)}
					</div>
				</div>

				<form onSubmit={handleSaveToken} className="lg:col-span-7 flex flex-col justify-between gap-3">
					<div className="flex flex-col gap-1.5">
						<label className="text-xs font-semibold text-(--text)">{t('panel.github.fields.token')}</label>
						<Input type="password" value={tokenInput} onChange={(e) => setTokenInput(e.target.value)} placeholder="github_pat_... / ghp_..." className="font-mono text-xs" />
						<span className="text-[11px] text-(--text-muted)">{t('panel.github.fields.tokenHint')}</span>
					</div>
					<div className="flex justify-end gap-2">
						<Button type="submit" loading={saving} disabled={!tokenInput.trim()}>
							<KeyRound size={14} />
							{github.configured ? t('panel.github.actions.updateToken') : t('panel.github.actions.saveToken')}
						</Button>
					</div>
				</form>
			</div>

			{!github.configured ? (
				<EmptyState icon={<FolderGit2 size={24} />} title={t('panel.github.empty.title')} description={t('panel.github.empty.description')} />
			) : filteredRepos.length === 0 ? (
				<EmptyState icon={<FolderGit2 size={24} />} title={t('panel.github.emptySearch.title')} description={t('panel.github.emptySearch.description')} />
			) : (
				<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3" style={{ gap: 'var(--ui-gap)' }}>
					{filteredRepos.map((repo) => (
						<div
							key={repo.id}
							className="flex flex-col justify-between rounded-3xl bg-(--foreground)/30 backdrop-blur-md border border-(--border)/10 p-5 gap-3 transition-all hover:border-(--accent)/35"
						>
							<div className="flex flex-col gap-2">
								<div className="flex items-start justify-between gap-2">
									<div className="flex flex-col min-w-0">
										<h3 className="text-base font-bold text-(--text) truncate" style={{ fontFamily: 'var(--font-fredoka)' }}>
											{repo.fullName}
										</h3>
										<span className="inline-flex items-center gap-1 text-xs font-mono text-(--text-muted)">
											<GitBranch size={12} className="text-(--accent)" />
											{repo.defaultBranch}
										</span>
									</div>
									<Badge variant={repo.private ? 'accent' : 'outline'}>
										{repo.private ? <Lock size={10} /> : <Unlock size={10} />}
										{repo.private ? t('panel.github.private') : t('panel.github.public')}
									</Badge>
								</div>
								{repo.description && <p className="text-xs text-(--text-muted) line-clamp-2 leading-relaxed">{repo.description}</p>}
							</div>

							<div className="flex items-center justify-between gap-2 pt-2 border-t border-(--border)/10">
								<div className="flex items-center gap-1.5">
									{repo.language && <Badge variant="muted">{repo.language}</Badge>}
									<CopyButton value={repo.cloneUrl} label={t('panel.github.actions.copyClone')} variant="pill" size="sm" />
								</div>
								<div className="flex items-center gap-1.5">
									<Button size="sm" variant="secondary" onClick={() => window.open(repo.htmlUrl, '_blank', 'noopener,noreferrer')}>
										<ExternalLink size={13} />
									</Button>
									<Button size="sm" onClick={() => onCreateAppFromRepo(repo)}>
										{t('panel.github.actions.createApp')}
									</Button>
								</div>
							</div>
						</div>
					))}
				</div>
			)}

			<Confirm
				open={confirmDisconnect}
				onOpenChange={setConfirmDisconnect}
				variant="danger"
				title={t('panel.github.disconnectConfirm.title')}
				description={t('panel.github.disconnectConfirm.description')}
				confirmText={t('common.buttons.delete')}
				cancelText={t('common.buttons.cancel')}
				loading={disconnecting}
				onConfirm={handleDisconnect}
			/>
		</div>
	);
}
