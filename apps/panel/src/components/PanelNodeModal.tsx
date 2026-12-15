/** @format */
'use client';

import { useEffect, useState } from 'react';
import { useDictionary, useEnvironment, useToast } from '@xernerx/providers';
import { Button, CodeBlock, CopyButton, Input, Modal } from '@xernerx/ui';
import type { PanelNode } from './types';

interface PanelNodeModalProps {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	editingNode?: PanelNode | null;
	installData?: { nodeName: string; installCommand: string; nodeSecret: string } | null;
	onSaved: (createdInstall?: { nodeName: string; installCommand: string; nodeSecret: string }) => void;
}

export function PanelNodeModal({ open, onOpenChange, editingNode, installData, onSaved }: PanelNodeModalProps) {
	const { t } = useDictionary();
	const { getEnvUrl } = useEnvironment();
	const { toast } = useToast();

	const [name, setName] = useState('');
	const [slug, setSlug] = useState('');
	const [daemonUrl, setDaemonUrl] = useState('');
	const [publicIp, setPublicIp] = useState('');
	const [region, setRegion] = useState('');
	const [sshUser, setSshUser] = useState('root');
	const [sshPort, setSshPort] = useState('22');
	const [saving, setSaving] = useState(false);

	useEffect(() => {
		if (!open) return;
		if (editingNode) {
			setName(editingNode.name);
			setSlug(editingNode.slug);
			setDaemonUrl(editingNode.daemonUrl);
			setPublicIp(editingNode.publicIp || '');
			setRegion(editingNode.region || '');
			setSshUser(editingNode.sshUser || 'root');
			setSshPort(String(editingNode.sshPort || 22));
		} else {
			setName('');
			setSlug('');
			setDaemonUrl('');
			setPublicIp('');
			setRegion('');
			setSshUser('root');
			setSshPort('22');
		}
	}, [editingNode, open]);

	if (installData) {
		return (
			<Modal
				open={open}
				onOpenChange={onOpenChange}
				size="2xl"
				title={t('panel.nodes.installModal.title', { name: installData.nodeName })}
				description={t('panel.nodes.installModal.description')}
			>
				<div className="flex flex-col" style={{ gap: 'var(--ui-gap)' }}>
					<CodeBlock
						tabs={[
							{
								id: 'install-wings',
								label: t('panel.nodes.installModal.scriptLabel'),
								language: 'bash',
								code: installData.installCommand,
							},
						]}
					/>
					<div className="flex flex-wrap items-center justify-between rounded-2xl bg-(--background)/50 border border-(--border)/10 p-4 gap-3">
						<div className="flex flex-col gap-0.5 min-w-0">
							<span className="text-xs font-semibold text-(--text)">{t('panel.nodes.installModal.secretLabel')}</span>
							<span className="text-xs font-mono text-(--text-muted) truncate">{installData.nodeSecret}</span>
						</div>
						<CopyButton value={installData.nodeSecret} label={t('panel.common.copySecret')} variant="surface" />
					</div>
					<div className="flex justify-end">
						<Button onClick={() => onOpenChange(false)}>{t('panel.common.done')}</Button>
					</div>
				</div>
			</Modal>
		);
	}

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!name.trim() || !daemonUrl.trim()) {
			toast({ type: 'error', title: t('panel.nodes.errors.missingFields') });
			return;
		}
		setSaving(true);
		try {
			const endpoint = editingNode ? getEnvUrl(`https://api.xernerx.com/secure/panel/nodes/${encodeURIComponent(editingNode.id)}`) : getEnvUrl('https://api.xernerx.com/secure/panel/nodes');
			const res = await fetch(endpoint, {
				method: editingNode ? 'PATCH' : 'POST',
				credentials: 'include',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					name: name.trim(),
					slug: (slug || name).trim(),
					daemonUrl: daemonUrl.trim(),
					publicIp: publicIp.trim(),
					region: region.trim(),
					sshUser: sshUser.trim() || 'root',
					sshPort: Number(sshPort || 22),
				}),
			});
			const data = await res.json().catch(() => null);
			if (!res.ok) {
				toast({ type: 'error', title: data?.error || t('panel.nodes.errors.saveFailed') });
				return;
			}
			toast({
				type: 'success',
				title: editingNode ? t('panel.nodes.toasts.updated') : t('panel.nodes.toasts.created'),
			});
			if (!editingNode && data?.installCommand) {
				onSaved({
					nodeName: data.node?.name || name.trim(),
					installCommand: data.installCommand,
					nodeSecret: data.nodeSecret || '',
				});
			} else {
				onSaved();
				onOpenChange(false);
			}
		} catch (err: any) {
			toast({ type: 'error', title: err?.message || t('panel.nodes.errors.saveFailed') });
		} finally {
			setSaving(false);
		}
	};

	return (
		<Modal
			open={open}
			onOpenChange={onOpenChange}
			size="xl"
			title={editingNode ? t('panel.nodes.modal.editTitle') : t('panel.nodes.modal.createTitle')}
			description={t('panel.nodes.modal.description')}
		>
			<form onSubmit={handleSubmit} className="flex flex-col" style={{ gap: 'calc(var(--ui-gap) * 0.85)' }}>
				<div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
					<div className="flex flex-col gap-1.5">
						<label className="text-xs font-semibold text-(--text)">{t('panel.nodes.fields.name')}</label>
						<Input
							value={name}
							onChange={(e) => {
								setName(e.target.value);
								if (!editingNode) {
									setSlug(
										e.target.value
											.toLowerCase()
											.replace(/[^a-z0-9-]+/g, '-')
											.replace(/^-+|-+$/g, '')
									);
								}
							}}
							placeholder={t('panel.nodes.placeholders.name')}
							required
						/>
					</div>
					<div className="flex flex-col gap-1.5">
						<label className="text-xs font-semibold text-(--text)">{t('panel.nodes.fields.slug')}</label>
						<Input value={slug} onChange={(e) => setSlug(e.target.value)} placeholder={t('panel.nodes.placeholders.slug')} disabled={Boolean(editingNode)} required />
					</div>
				</div>

				<div className="flex flex-col gap-1.5">
					<label className="text-xs font-semibold text-(--text)">{t('panel.nodes.fields.daemonUrl')}</label>
					<Input value={daemonUrl} onChange={(e) => setDaemonUrl(e.target.value)} placeholder={t('panel.nodes.placeholders.daemonUrl')} required />
					<span className="text-[11px] text-(--text-muted)">{t('panel.nodes.fields.daemonUrlHint')}</span>
				</div>

				<div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
					<div className="flex flex-col gap-1.5">
						<label className="text-xs font-semibold text-(--text)">{t('panel.nodes.fields.publicIp')}</label>
						<Input value={publicIp} onChange={(e) => setPublicIp(e.target.value)} placeholder={t('panel.nodes.placeholders.publicIp')} />
					</div>
					<div className="flex flex-col gap-1.5">
						<label className="text-xs font-semibold text-(--text)">{t('panel.nodes.fields.region')}</label>
						<Input value={region} onChange={(e) => setRegion(e.target.value)} placeholder={t('panel.nodes.placeholders.region')} />
					</div>
				</div>

				<div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
					<div className="flex flex-col gap-1.5">
						<label className="text-xs font-semibold text-(--text)">{t('panel.nodes.fields.sshUser')}</label>
						<Input value={sshUser} onChange={(e) => setSshUser(e.target.value)} placeholder="root" />
					</div>
					<div className="flex flex-col gap-1.5">
						<label className="text-xs font-semibold text-(--text)">{t('panel.nodes.fields.sshPort')}</label>
						<Input variant="number" value={sshPort} onChange={(e) => setSshPort(e.target.value)} placeholder="22" />
					</div>
				</div>

				<div className="flex items-center justify-end gap-2 pt-2">
					<Button type="button" variant="secondary" onClick={() => onOpenChange(false)}>
						{t('common.buttons.cancel')}
					</Button>
					<Button type="submit" loading={saving}>
						{editingNode ? t('panel.common.save') : t('panel.nodes.actions.addServer')}
					</Button>
				</div>
			</form>
		</Modal>
	);
}
