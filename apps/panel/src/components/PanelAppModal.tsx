/** @format */
'use client';

import { useEffect, useMemo, useState } from 'react';
import { Lock, Unlock } from 'lucide-react';
import { useDictionary, useEnvironment, useToast } from '@xernerx/providers';
import { Badge, Button, Input, Modal, Selector } from '@xernerx/ui';
import type { AppDomain, AppMount, AppPort, AppSourceKind, PanelApp, PanelGithubRepo, PanelNode } from './types';

interface PanelAppModalProps {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	nodes: PanelNode[];
	defaultNodeId?: string;
	initialRepo?: PanelGithubRepo | null;
	editingApp?: PanelApp | null;
	onSaved: (createdApp?: PanelApp) => void;
}

function parsePortsInput(raw: string): AppPort[] {
	const out: AppPort[] = [];
	for (const token of raw.split(/[\r\n,]+/)) {
		const trimmed = token.trim();
		if (!trimmed) continue;
		const [portsPart, protoRaw] = trimmed.split('/');
		const [hostStr, contStr] = (portsPart || '').split(':');
		const hostPort = Number(hostStr);
		const containerPort = Number(contStr || hostStr);
		if (Number.isInteger(hostPort) && hostPort > 0 && Number.isInteger(containerPort) && containerPort > 0) {
			out.push({
				hostPort,
				containerPort,
				protocol: protoRaw?.toLowerCase() === 'udp' ? 'udp' : 'tcp',
			});
		}
	}
	return out;
}

function formatPortsInput(ports: AppPort[]): string {
	return (ports || []).map((p) => `${p.hostPort}:${p.containerPort}/${p.protocol || 'tcp'}`).join(', ');
}

function parseDomainsInput(raw: string): AppDomain[] {
	const out: AppDomain[] = [];
	for (const line of raw.split(/\r?\n/)) {
		const trimmed = line.trim();
		if (!trimmed) continue;
		const [hostname, portStr] = trimmed.split(':');
		if (hostname?.trim()) {
			out.push({
				hostname: hostname.trim().toLowerCase(),
				targetPort: Number(portStr || 3000) || 3000,
				tlsMode: 'http01',
			});
		}
	}
	return out;
}

function formatDomainsInput(domains: AppDomain[]): string {
	return (domains || []).map((d) => `${d.hostname}:${d.targetPort || 3000}`).join('\n');
}

function parseMountsInput(raw: string): AppMount[] {
	const out: AppMount[] = [];
	for (const line of raw.split(/[\r\n,]+/)) {
		const trimmed = line.trim();
		if (!trimmed) continue;
		const [src, target] = trimmed.split(':');
		if (!src?.trim() || !target?.trim() || !target.trim().startsWith('/')) continue;
		const cleanSrc = src.trim();
		const cleanTarget = target.trim();
		if (cleanSrc.startsWith('/')) {
			out.push({ type: 'bind', hostPath: cleanSrc, mountPath: cleanTarget });
		} else {
			const slugName = cleanSrc
				.toLowerCase()
				.replace(/[^a-z0-9-]+/g, '-')
				.replace(/^-+|-+$/g, '');
			if (slugName) out.push({ type: 'volume', name: slugName, mountPath: cleanTarget });
		}
	}
	return out;
}

function formatMountsInput(mounts?: AppMount[]): string {
	return (mounts || []).map((m) => `${m.type === 'bind' ? m.hostPath : m.name}:${m.mountPath}`).join(', ');
}

export function PanelAppModal({ open, onOpenChange, nodes, defaultNodeId, initialRepo, editingApp, onSaved }: PanelAppModalProps) {
	const { t } = useDictionary();
	const { getEnvUrl, isReady } = useEnvironment();
	const { toast } = useToast();

	const [nodeId, setNodeId] = useState('');
	const [name, setName] = useState('');
	const [slug, setSlug] = useState('');
	const [description, setDescription] = useState('');
	const [sourceKind, setSourceKind] = useState<AppSourceKind>('git-railpack');
	const [image, setImage] = useState('node:24-alpine');
	const [repoUrl, setRepoUrl] = useState('');
	const [selectedRepoFullName, setSelectedRepoFullName] = useState('custom');
	const [branch, setBranch] = useState('main');
	const [dockerfilePath, setDockerfilePath] = useState('Dockerfile');
	const [gitToken, setGitToken] = useState('');
	const [composeYaml, setComposeYaml] = useState('');
	const [command, setCommand] = useState('');
	const [restartPolicy, setRestartPolicy] = useState('unless-stopped');
	const [portsRaw, setPortsRaw] = useState('');
	const [mountsRaw, setMountsRaw] = useState('');
	const [domainsRaw, setDomainsRaw] = useState('');
	const [envText, setEnvText] = useState('');
	const [saving, setSaving] = useState(false);

	const [githubRepos, setGithubRepos] = useState<PanelGithubRepo[]>([]);
	const [githubConfigured, setGithubConfigured] = useState(false);
	const [repoBranches, setRepoBranches] = useState<string[]>([]);

	useEffect(() => {
		if (!open || !isReady) return;
		fetch(getEnvUrl('https://api.xernerx.com/secure/panel/github'), { credentials: 'include' })
			.then((r) => (r.ok ? r.json() : null))
			.then((data) => {
				if (data?.configured && Array.isArray(data.repos)) {
					setGithubConfigured(true);
					setGithubRepos(data.repos);
				} else {
					setGithubConfigured(false);
					setGithubRepos([]);
				}
			})
			.catch(() => {});
	}, [getEnvUrl, isReady, open]);

	useEffect(() => {
		if (!open || !isReady || !selectedRepoFullName || selectedRepoFullName === 'custom') {
			setRepoBranches([]);
			return;
		}
		fetch(getEnvUrl(`https://api.xernerx.com/secure/panel/github?repo=${encodeURIComponent(selectedRepoFullName)}`), { credentials: 'include' })
			.then((r) => (r.ok ? r.json() : null))
			.then((data) => {
				if (Array.isArray(data?.branches)) setRepoBranches(data.branches);
			})
			.catch(() => {});
	}, [getEnvUrl, isReady, open, selectedRepoFullName]);

	useEffect(() => {
		if (!open) return;
		if (editingApp) {
			setNodeId(editingApp.nodeId);
			setName(editingApp.name);
			setSlug(editingApp.slug);
			setDescription(editingApp.description || '');
			setSourceKind(editingApp.sourceKind);
			setImage(editingApp.sourceConfig?.image || 'node:24-alpine');
			setRepoUrl(editingApp.sourceConfig?.repoUrl || '');
			setSelectedRepoFullName('custom');
			setBranch(editingApp.sourceConfig?.branch || 'main');
			setDockerfilePath(editingApp.sourceConfig?.dockerfilePath || 'Dockerfile');
			setGitToken(editingApp.sourceConfig?.gitToken || '');
			setComposeYaml(editingApp.sourceConfig?.composeYaml || '');
			setCommand(editingApp.command || '');
			setRestartPolicy(editingApp.restartPolicy || 'unless-stopped');
			setPortsRaw(formatPortsInput(editingApp.ports));
			setMountsRaw(formatMountsInput(editingApp.mounts));
			setDomainsRaw(formatDomainsInput(editingApp.domains));
			setEnvText(editingApp.envText || '');
		} else {
			setNodeId(defaultNodeId || nodes[0]?.id || '');
			setSourceKind('git-railpack');
			setImage('node:24-alpine');
			setDockerfilePath('Dockerfile');
			setGitToken('');
			setComposeYaml('services:\n  bot:\n    image: node:24-alpine\n');
			setCommand('');
			setRestartPolicy('unless-stopped');
			setPortsRaw('');
			setMountsRaw('');
			setDomainsRaw('');
			setEnvText('');
			if (initialRepo) {
				setSelectedRepoFullName(initialRepo.fullName);
				setRepoUrl(initialRepo.cloneUrl);
				setBranch(initialRepo.defaultBranch || 'main');
				setName(initialRepo.name);
				setSlug(
					initialRepo.name
						.toLowerCase()
						.replace(/[^a-z0-9-]+/g, '-')
						.replace(/^-+|-+$/g, '')
				);
				setDescription(initialRepo.description || '');
			} else {
				setSelectedRepoFullName('custom');
				setRepoUrl('');
				setBranch('main');
				setName('');
				setSlug('');
				setDescription('');
			}
		}
	}, [defaultNodeId, editingApp, initialRepo, nodes, open]);

	const nodeOptions = useMemo(
		() =>
			nodes.map((n) => ({
				value: n.id,
				label: `${n.name} (${n.slug})`,
				badge: (
					<Badge variant={n.online ? 'success' : 'muted'} size="sm" dot>
						{n.online ? t('panel.nodes.status.online') : t('panel.nodes.status.offline')}
					</Badge>
				),
			})),
		[nodes, t]
	);

	const repoOptions = useMemo(
		() => [
			{ value: 'custom', label: t('panel.apps.placeholders.customGitUrl') },
			...githubRepos.map((r) => ({
				value: r.fullName,
				label: r.fullName,
				badge: (
					<Badge variant={r.private ? 'accent' : 'muted'} size="sm">
						{r.private ? <Lock size={10} /> : <Unlock size={10} />}
						{r.private ? t('panel.github.private') : t('panel.github.public')}
					</Badge>
				),
			})),
		],
		[githubRepos, t]
	);

	const branchOptions = useMemo(() => {
		const list = repoBranches.includes(branch) || !branch ? repoBranches : [branch, ...repoBranches];
		return list.map((b) => ({ value: b, label: b }));
	}, [branch, repoBranches]);

	const sourceOptions = [
		{ value: 'git-railpack', label: t('panel.apps.sources.gitRailpack') },
		{ value: 'git-dockerfile', label: t('panel.apps.sources.gitDockerfile') },
		{ value: 'image', label: t('panel.apps.sources.image') },
		{ value: 'compose', label: t('panel.apps.sources.compose') },
	];

	const restartOptions = [
		{ value: 'unless-stopped', label: 'unless-stopped' },
		{ value: 'always', label: 'always' },
		{ value: 'on-failure', label: 'on-failure' },
		{ value: 'no', label: 'no' },
	];

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!nodeId || !name.trim()) {
			toast({ type: 'error', title: t('panel.apps.errors.missingFields') });
			return;
		}

		let sourceConfig: Record<string, any> = { kind: sourceKind };
		if (sourceKind === 'image') {
			sourceConfig = { kind: 'image', image: image.trim() || 'alpine:latest' };
		} else if (sourceKind === 'git-dockerfile') {
			sourceConfig = {
				kind: 'git-dockerfile',
				repoUrl: repoUrl.trim(),
				branch: branch.trim() || 'main',
				dockerfilePath: dockerfilePath.trim() || 'Dockerfile',
				contextDir: '.',
				...(gitToken.trim() ? { gitToken: gitToken.trim() } : {}),
			};
		} else if (sourceKind === 'git-railpack') {
			sourceConfig = {
				kind: 'git-railpack',
				repoUrl: repoUrl.trim(),
				branch: branch.trim() || 'main',
				rootDir: '.',
				...(gitToken.trim() ? { gitToken: gitToken.trim() } : {}),
			};
		} else if (sourceKind === 'compose') {
			sourceConfig = {
				kind: 'compose',
				composeYaml,
			};
		}

		setSaving(true);
		try {
			const endpoint = editingApp ? getEnvUrl(`https://api.xernerx.com/secure/panel/apps/${encodeURIComponent(editingApp.id)}`) : getEnvUrl('https://api.xernerx.com/secure/panel/apps');
			const res = await fetch(endpoint, {
				method: editingApp ? 'PATCH' : 'POST',
				credentials: 'include',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					nodeId,
					name: name.trim(),
					slug: (slug || name).trim(),
					description: description.trim(),
					sourceKind,
					sourceConfig,
					command: command.trim(),
					restartPolicy,
					ports: parsePortsInput(portsRaw),
					mounts: parseMountsInput(mountsRaw),
					domains: parseDomainsInput(domainsRaw),
					envText,
				}),
			});
			const data = await res.json().catch(() => null);
			if (!res.ok) {
				toast({ type: 'error', title: data?.error || t('panel.apps.errors.saveFailed') });
				return;
			}
			toast({
				type: 'success',
				title: editingApp ? t('panel.apps.toasts.updated') : t('panel.apps.toasts.created'),
			});
			onSaved(!editingApp ? data : undefined);
			onOpenChange(false);
		} catch (err: any) {
			toast({ type: 'error', title: err?.message || t('panel.apps.errors.saveFailed') });
		} finally {
			setSaving(false);
		}
	};

	return (
		<Modal
			open={open}
			onOpenChange={onOpenChange}
			size="2xl"
			title={editingApp ? t('panel.apps.modal.editTitle') : t('panel.apps.modal.createTitle')}
			description={t('panel.apps.modal.description')}
		>
			<form onSubmit={handleSubmit} className="flex flex-col" style={{ gap: 'calc(var(--ui-gap) * 0.8)' }}>
				<div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
					<div className="flex flex-col gap-1.5">
						<label className="text-xs font-semibold text-(--text)">{t('panel.apps.fields.server')}</label>
						<Selector value={nodeId} options={nodeOptions} onChange={setNodeId} disabled={Boolean(editingApp)} required />
					</div>
					<div className="flex flex-col gap-1.5">
						<label className="text-xs font-semibold text-(--text)">{t('panel.apps.fields.sourceKind')}</label>
						<Selector value={sourceKind} options={sourceOptions} onChange={(v) => setSourceKind(v as AppSourceKind)} items />
					</div>
				</div>

				{(sourceKind === 'git-dockerfile' || sourceKind === 'git-railpack') && githubConfigured && (
					<div className="flex flex-col gap-1.5">
						<label className="text-xs font-semibold text-(--text)">{t('panel.apps.fields.githubRepo')}</label>
						<Selector
							value={selectedRepoFullName}
							options={repoOptions}
							onChange={(val) => {
								setSelectedRepoFullName(val);
								const picked = githubRepos.find((r) => r.fullName === val);
								if (picked) {
									setRepoUrl(picked.cloneUrl);
									setBranch(picked.defaultBranch || 'main');
									if (!editingApp) {
										setName(picked.name);
										setSlug(
											picked.name
												.toLowerCase()
												.replace(/[^a-z0-9-]+/g, '-')
												.replace(/^-+|-+$/g, '')
										);
										if (!description.trim() && picked.description) setDescription(picked.description);
									}
								}
							}}
						/>
						<span className="text-[11px] text-(--text-muted)">{t('panel.apps.githubAutoTokenHint')}</span>
					</div>
				)}

				<div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
					<div className="flex flex-col gap-1.5">
						<label className="text-xs font-semibold text-(--text)">{t('panel.apps.fields.name')}</label>
						<Input
							value={name}
							onChange={(e) => {
								setName(e.target.value);
								if (!editingApp) {
									setSlug(
										e.target.value
											.toLowerCase()
											.replace(/[^a-z0-9-]+/g, '-')
											.replace(/^-+|-+$/g, '')
									);
								}
							}}
							placeholder={t('panel.apps.placeholders.name')}
							required
						/>
					</div>
					<div className="flex flex-col gap-1.5">
						<label className="text-xs font-semibold text-(--text)">{t('panel.apps.fields.slug')}</label>
						<Input value={slug} onChange={(e) => setSlug(e.target.value)} placeholder={t('panel.apps.placeholders.slug')} disabled={Boolean(editingApp)} required />
					</div>
				</div>

				{sourceKind === 'image' && (
					<div className="flex flex-col gap-1.5">
						<label className="text-xs font-semibold text-(--text)">{t('panel.apps.fields.image')}</label>
						<Input value={image} onChange={(e) => setImage(e.target.value)} placeholder="node:24-alpine" required />
					</div>
				)}

				{(sourceKind === 'git-dockerfile' || sourceKind === 'git-railpack') && (
					<div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
						<div className="flex flex-col gap-1.5 sm:col-span-2">
							<label className="text-xs font-semibold text-(--text)">{t('panel.apps.fields.repoUrl')}</label>
							<Input value={repoUrl} onChange={(e) => setRepoUrl(e.target.value)} placeholder="https://github.com/Xernerx/examples.git" required />
						</div>
						<div className="flex flex-col gap-1.5">
							<label className="text-xs font-semibold text-(--text)">{t('panel.apps.fields.branch')}</label>
							{branchOptions.length > 0 ? (
								<Selector value={branch} options={branchOptions} onChange={setBranch} />
							) : (
								<Input value={branch} onChange={(e) => setBranch(e.target.value)} placeholder="main" />
							)}
						</div>
						{sourceKind === 'git-dockerfile' ? (
							<div className="flex flex-col gap-1.5">
								<label className="text-xs font-semibold text-(--text)">{t('panel.apps.fields.dockerfilePath')}</label>
								<Input value={dockerfilePath} onChange={(e) => setDockerfilePath(e.target.value)} placeholder="Dockerfile" />
							</div>
						) : (
							<div className="flex flex-col gap-1.5">
								<label className="text-xs font-semibold text-(--text)">{t('panel.apps.fields.restartPolicy')}</label>
								<Selector value={restartPolicy} options={restartOptions} onChange={setRestartPolicy} items />
							</div>
						)}
					</div>
				)}

				{sourceKind === 'compose' && (
					<div className="flex flex-col gap-1.5">
						<label className="text-xs font-semibold text-(--text)">{t('panel.apps.fields.composeYaml')}</label>
						<Input variant="textarea" rows={5} value={composeYaml} onChange={(e) => setComposeYaml(e.target.value)} className="font-mono text-xs" />
					</div>
				)}

				<div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
					<div className="flex flex-col gap-1.5">
						<label className="text-xs font-semibold text-(--text)">{t('panel.apps.fields.command')}</label>
						<Input value={command} onChange={(e) => setCommand(e.target.value)} placeholder={t('panel.apps.placeholders.command')} />
					</div>
					<div className="flex flex-col gap-1.5">
						<label className="text-xs font-semibold text-(--text)">{t('panel.apps.fields.ports')}</label>
						<Input value={portsRaw} onChange={(e) => setPortsRaw(e.target.value)} placeholder="3000:3000/tcp" />
					</div>
				</div>

				<div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
					<div className="flex flex-col gap-1.5">
						<label className="text-xs font-semibold text-(--text)">{t('panel.apps.fields.mounts')}</label>
						<Input value={mountsRaw} onChange={(e) => setMountsRaw(e.target.value)} placeholder="data:/app/data" />
					</div>
					<div className="flex flex-col gap-1.5">
						<label className="text-xs font-semibold text-(--text)">{t('panel.apps.fields.domains')}</label>
						<Input value={domainsRaw} onChange={(e) => setDomainsRaw(e.target.value)} placeholder="bot.xernerx.com:3000" />
					</div>
				</div>

				<div className="flex flex-col gap-1.5">
					<label className="text-xs font-semibold text-(--text)">{t('panel.apps.fields.env')}</label>
					<Input variant="textarea" rows={4} value={envText} onChange={(e) => setEnvText(e.target.value)} placeholder={'DISCORD_TOKEN=...\nMONGO_URI=...'} className="font-mono text-xs" />
				</div>

				<div className="flex items-center justify-end gap-2 pt-2">
					<Button type="button" variant="secondary" onClick={() => onOpenChange(false)}>
						{t('common.buttons.cancel')}
					</Button>
					<Button type="submit" loading={saving} disabled={nodes.length === 0}>
						{editingApp ? t('panel.common.save') : t('panel.apps.actions.createApp')}
					</Button>
				</div>
			</form>
		</Modal>
	);
}
