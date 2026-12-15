/** @format */
'use client';

import { useMemo, useState } from 'react';
import { KeyRound, Plus, RefreshCw, Trash2 } from 'lucide-react';
import { useDictionary, useEnvironment, useToast } from '@xernerx/providers';
import { Badge, Button, Confirm, CopyButton, EmptyState, Input, Modal } from '@xernerx/ui';
import type { PanelSshKey } from './types';

export function PanelSshKeysView({ keys, loading, onRefresh }: { keys: PanelSshKey[]; loading: boolean; onRefresh: () => Promise<void> | void }) {
	const { t } = useDictionary();
	const { getEnvUrl } = useEnvironment();
	const { toast } = useToast();

	const [query, setQuery] = useState('');
	const [addOpen, setAddOpen] = useState(false);
	const [label, setLabel] = useState('');
	const [publicKey, setPublicKey] = useState('');
	const [saving, setSaving] = useState(false);
	const [deletingKey, setDeletingKey] = useState<PanelSshKey | null>(null);
	const [deleting, setDeleting] = useState(false);

	const filtered = useMemo(() => {
		const q = query.trim().toLowerCase();
		if (!q) return keys;
		return keys.filter((k) => `${k.label} ${k.fingerprint} ${k.publicKey}`.toLowerCase().includes(q));
	}, [keys, query]);

	const handleAddKey = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!label.trim() || !publicKey.trim()) return;
		setSaving(true);
		try {
			const res = await fetch(getEnvUrl('https://api.xernerx.com/secure/panel/ssh-keys'), {
				method: 'POST',
				credentials: 'include',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ label: label.trim(), publicKey: publicKey.trim() }),
			});
			const data = await res.json().catch(() => null);
			if (!res.ok) {
				toast({ type: 'error', title: data?.error || t('panel.ssh.errors.addFailed') });
				return;
			}
			toast({ type: 'success', title: t('panel.ssh.toasts.added') });
			setLabel('');
			setPublicKey('');
			setAddOpen(false);
			await onRefresh();
		} finally {
			setSaving(false);
		}
	};

	const handleDeleteKey = async () => {
		if (!deletingKey) return;
		setDeleting(true);
		try {
			const res = await fetch(getEnvUrl(`https://api.xernerx.com/secure/panel/ssh-keys?id=${encodeURIComponent(deletingKey.id)}`), {
				method: 'DELETE',
				credentials: 'include',
			});
			if (!res.ok) {
				const data = await res.json().catch(() => null);
				toast({ type: 'error', title: data?.error || t('panel.ssh.errors.deleteFailed') });
				return;
			}
			toast({ type: 'success', title: t('panel.ssh.toasts.deleted') });
			setDeletingKey(null);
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
						{t('panel.ssh.title')}
					</h1>
					<p className="text-xs text-(--text-muted)">{t('panel.ssh.subtitle')}</p>
				</div>
				<div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
					<div className="w-full sm:w-64">
						<Input variant="search" shortcut={true} value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('panel.ssh.searchPlaceholder')} />
					</div>
					<Button variant="secondary" onClick={() => onRefresh()} loading={loading}>
						<RefreshCw size={15} />
					</Button>
					<Button onClick={() => setAddOpen(true)}>
						<Plus size={15} />
						{t('panel.ssh.actions.addKey')}
					</Button>
				</div>
			</div>

			{filtered.length === 0 ? (
				<EmptyState
					icon={<KeyRound size={24} />}
					title={t('panel.ssh.empty.title')}
					description={t('panel.ssh.empty.description')}
					action={
						<Button onClick={() => setAddOpen(true)}>
							<Plus size={15} />
							{t('panel.ssh.actions.addKey')}
						</Button>
					}
				/>
			) : (
				<div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: 'var(--ui-gap)' }}>
					{filtered.map((k) => (
						<div key={k.id} className="flex flex-col justify-between rounded-3xl bg-(--foreground)/30 backdrop-blur-md border border-(--border)/10 p-5 gap-3">
							<div className="flex items-start justify-between gap-2">
								<div className="flex items-center gap-2.5 min-w-0">
									<div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-(--accent)/10 border border-(--accent)/25 text-(--accent)">
										<KeyRound size={18} />
									</div>
									<div className="flex flex-col min-w-0">
										<h3 className="text-base font-bold text-(--text) truncate" style={{ fontFamily: 'var(--font-fredoka)' }}>
											{k.label}
										</h3>
										<CopyButton value={k.fingerprint} label={k.fingerprint} variant="pill" size="sm" />
									</div>
								</div>
								<Button size="sm" variant="danger" onClick={() => setDeletingKey(k)}>
									<Trash2 size={14} />
								</Button>
							</div>
							<div className="flex items-center justify-between gap-2 pt-2 border-t border-(--border)/10">
								<Badge variant="muted">{k.publicKey.split(/\s+/)[0] || 'ssh-ed25519'}</Badge>
								<CopyButton value={k.publicKey} label={t('panel.ssh.actions.copyPublicKey')} variant="surface" size="sm" />
							</div>
						</div>
					))}
				</div>
			)}

			<Modal open={addOpen} onOpenChange={setAddOpen} size="lg" title={t('panel.ssh.modal.title')} description={t('panel.ssh.modal.description')}>
				<form onSubmit={handleAddKey} className="flex flex-col gap-3">
					<div className="flex flex-col gap-1.5">
						<label className="text-xs font-semibold text-(--text)">{t('panel.ssh.fields.label')}</label>
						<Input value={label} onChange={(e) => setLabel(e.target.value)} placeholder={t('panel.ssh.placeholders.label')} required />
					</div>
					<div className="flex flex-col gap-1.5">
						<label className="text-xs font-semibold text-(--text)">{t('panel.ssh.fields.publicKey')}</label>
						<Input
							variant="textarea"
							rows={4}
							value={publicKey}
							onChange={(e) => setPublicKey(e.target.value)}
							placeholder="ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAA..."
							className="font-mono text-xs"
							required
						/>
					</div>
					<div className="flex justify-end gap-2 pt-2">
						<Button type="button" variant="secondary" onClick={() => setAddOpen(false)}>
							{t('common.buttons.cancel')}
						</Button>
						<Button type="submit" loading={saving}>
							{t('panel.ssh.actions.addKey')}
						</Button>
					</div>
				</form>
			</Modal>

			<Confirm
				open={Boolean(deletingKey)}
				onOpenChange={(next) => {
					if (!next) setDeletingKey(null);
				}}
				variant="danger"
				title={t('panel.ssh.deleteConfirm.title')}
				description={t('panel.ssh.deleteConfirm.description', { label: deletingKey?.label || '' })}
				confirmText={t('common.buttons.delete')}
				cancelText={t('common.buttons.cancel')}
				loading={deleting}
				onConfirm={handleDeleteKey}
			/>
		</div>
	);
}
