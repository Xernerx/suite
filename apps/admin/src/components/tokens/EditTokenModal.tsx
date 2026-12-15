/** @format */
'use client';

import React from 'react';
import { Button, Confirm, Input, Modal, Selector, Toggle } from '@xernerx/ui';
import { Copy, ScrollText, Trash2 } from 'lucide-react';
import { useDictionary, useToast } from '@xernerx/providers';
import { Loading } from '@xernerx/feedback';
import type { Token } from './types';
import { BotProfilePreview } from './BotProfilePreview';
import { AsyncUserMultiSelector } from './AsyncUserMultiSelector';

interface EditTokenModalProps {
	token: Token;
	fullToken: Token | null;
	isModalOpen: boolean;
	setIsModalOpen: (open: boolean) => void;
	loadingDetails: boolean;
	saving: boolean;
	isDirty: boolean;
	name: string;
	setName: (val: string) => void;
	status: Token['status'];
	setStatus: (val: Token['status']) => void;
	botId: string;
	setBotId: (val: string) => void;
	selectedOwners: string[];
	setSelectedOwners: (val: string[]) => void;
	ttlOption: string;
	setTtlOption: (val: string) => void;
	allowedIpsInput: string;
	setAllowedIpsInput: (val: string) => void;
	secure: boolean;
	setSecure: (val: boolean) => void;
	websocket: boolean;
	setWebsocket: (val: boolean) => void;
	translate: boolean;
	setTranslate: (val: boolean) => void;
	confirmDeleteOpen: boolean;
	setConfirmDeleteOpen: (open: boolean) => void;
	deleting: boolean;
	getEnvUrl: (url: string) => string;
	onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
	onDelete: () => void;
	onViewAuditLogs?: (tokenId: string) => void;
}

export function EditTokenModal({
	token,
	fullToken,
	isModalOpen,
	setIsModalOpen,
	loadingDetails,
	saving,
	isDirty,
	name,
	setName,
	status,
	setStatus,
	botId,
	setBotId,
	selectedOwners,
	setSelectedOwners,
	ttlOption,
	setTtlOption,
	allowedIpsInput,
	setAllowedIpsInput,
	secure,
	setSecure,
	websocket,
	setWebsocket,
	translate,
	setTranslate,
	confirmDeleteOpen,
	setConfirmDeleteOpen,
	deleting,
	getEnvUrl,
	onSubmit,
	onDelete,
	onViewAuditLogs,
}: EditTokenModalProps) {
	const { t } = useDictionary();
	const { toast } = useToast();

	return (
		<>
			<Modal
				open={isModalOpen}
				onOpenChange={setIsModalOpen}
				title={t('admin.tokens.manage.modalTitle')}
				description={t('admin.tokens.manage.description', { name: token.name || t('admin.tokens.empty.title') })}
				maxWidth="max-w-2xl"
			>
				<div
					className="flex flex-col overflow-visible"
					style={{
						padding: 'var(--ui-gap)',
						gap: 'var(--ui-gap)',
					}}
				>
					{loadingDetails ? (
						<div className="flex justify-center py-6">
							<Loading variant="small" />
						</div>
					) : (
						<form
							onSubmit={onSubmit}
							className="flex flex-col overflow-visible"
							style={{
								gap: 'calc(var(--ui-gap) * 1.25)',
							}}
						>
							<div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: 'var(--ui-gap)' }}>
								<div className="flex flex-col" style={{ gap: 'calc(var(--ui-gap) * 0.4)' }}>
									<label className="block text-xs font-medium text-(--text)">{t('admin.tokens.manage.nameLabel')}</label>
									<Input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
								</div>

								<div className="flex flex-col" style={{ gap: 'calc(var(--ui-gap) * 0.4)' }}>
									<label className="block text-xs font-medium text-(--text)">{t('admin.tokens.edit.status')}</label>
									<Selector
										value={status}
										options={[
											{ label: t('admin.tokens.statusOptions.active'), value: 'active' },
											{ label: t('admin.tokens.statusOptions.inactive'), value: 'inactive' },
											{ label: t('admin.tokens.statusOptions.suspended'), value: 'suspended' },
											{ label: t('admin.tokens.statusOptions.pending'), value: 'pending' },
										]}
										onChange={(val: string) => setStatus(val as Token['status'])}
									/>
								</div>
							</div>

							<div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: 'var(--ui-gap)' }}>
								<div className="flex flex-col" style={{ gap: 'calc(var(--ui-gap) * 0.4)' }}>
									<label className="block text-xs font-medium text-(--text)">{t('admin.tokens.edit.botId')}</label>
									<div className="flex flex-col gap-2 w-full">
										{botId && botId.length >= 15 && (
											<div className="flex flex-wrap gap-2">
												<BotProfilePreview botId={botId} getEnvUrl={getEnvUrl} onClear={() => setBotId('')} />
											</div>
										)}
										<div className="relative w-full">
											<Input type="text" value={botId} onChange={(e) => setBotId(e.target.value)} placeholder={t('admin.tokens.edit.botIdPlaceholder')} />
										</div>
									</div>
								</div>

								<div className="flex flex-col overflow-visible" style={{ gap: 'calc(var(--ui-gap) * 0.4)' }}>
									<label className="block text-xs font-medium text-(--text)">{t('admin.tokens.manage.ownersLabel')}</label>
									<AsyncUserMultiSelector values={selectedOwners} onChange={setSelectedOwners} getEnvUrl={getEnvUrl} />
								</div>
							</div>

							<div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: 'var(--ui-gap)' }}>
								<div className="flex flex-col" style={{ gap: 'calc(var(--ui-gap) * 0.4)' }}>
									<label className="block text-xs font-medium text-(--text)">{t('account.tokens.ttl.label')}</label>
									<Selector
										value={ttlOption}
										onChange={setTtlOption}
										options={[
											...(fullToken?.expiresAt
												? [
														{
															value: 'keep',
															label: t('account.tokens.ttl.keepCurrent', {
																date: new Date(fullToken.expiresAt).toLocaleDateString(),
															}),
														},
													]
												: []),
											{ value: 'never', label: t('account.tokens.ttl.never') },
											{ value: '7', label: t('account.tokens.ttl.days7') },
											{ value: '30', label: t('account.tokens.ttl.days30') },
											{ value: '90', label: t('account.tokens.ttl.days90') },
											{ value: '365', label: t('account.tokens.ttl.days365') },
										]}
									/>
								</div>

								<div className="flex flex-col" style={{ gap: 'calc(var(--ui-gap) * 0.4)' }}>
									<label className="block text-xs font-medium text-(--text)">{t('account.tokens.allowedIps.label')}</label>
									<Input type="text" value={allowedIpsInput} onChange={(e) => setAllowedIpsInput(e.target.value)} placeholder={t('account.tokens.allowedIps.placeholder')} />
								</div>
							</div>

							<div className="flex flex-col gap-2">
								<div className="flex items-center justify-between p-3 rounded-2xl border border-(--border)/10 bg-(--background)/50 backdrop-blur-md shadow-sm">
									<div className="flex flex-col">
										<span className="text-xs font-medium text-(--text)">{t('admin.tokens.edit.secure')}</span>
										<span className="text-[11px] text-(--text-muted)">{t('admin.tokens.edit.allowFetching')}</span>
									</div>
									<Toggle checked={secure} onChange={(e) => setSecure(e.target.checked)} size="sm" />
								</div>

								<div className="flex items-center justify-between p-3 rounded-2xl border border-(--border)/10 bg-(--background)/50 backdrop-blur-md shadow-sm">
									<div className="flex flex-col">
										<span className="text-xs font-medium text-(--text)">{t('admin.tokens.edit.websocket')}</span>
										<span className="text-[11px] text-(--text-muted)">{t('admin.tokens.edit.websocketDescription')}</span>
									</div>
									<Toggle checked={websocket} onChange={(e) => setWebsocket(e.target.checked)} size="sm" />
								</div>

								<div className="flex items-center justify-between p-3 rounded-2xl border border-(--border)/10 bg-(--background)/50 backdrop-blur-md shadow-sm">
									<div className="flex flex-col">
										<span className="text-xs font-medium text-(--text)">{t('admin.tokens.edit.translate')}</span>
										<span className="text-[11px] text-(--text-muted)">{t('admin.tokens.edit.translateDescription')}</span>
									</div>
									<Toggle checked={translate} onChange={(e) => setTranslate(e.target.checked)} size="sm" />
								</div>
							</div>

							<div className="flex items-center justify-between pt-4 border-t border-(--border)/10 mt-auto">
								<div className="flex flex-wrap items-center gap-2">
									<button
										type="button"
										onClick={() => setConfirmDeleteOpen(true)}
										className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-(--accent-red)/10 hover:bg-(--accent-red)/20 text-(--accent-red) text-xs font-medium transition-colors cursor-pointer"
									>
										<Trash2 size={14} />
										{t('admin.tokens.manage.revokeTitle')}
									</button>
									<button
										type="button"
										onClick={() => {
											navigator.clipboard.writeText(token.id);
											toast({
												title: t('admin.tokens.tokenIdCopied'),
												type: 'success',
											});
										}}
										className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-(--background)/50 hover:bg-(--border)/10 text-(--text-muted) text-xs font-mono font-medium transition-colors cursor-pointer"
									>
										<Copy size={12} />
										{(token.id || '').substring(0, 8)}...
									</button>
									{onViewAuditLogs && (
										<button
											type="button"
											onClick={() => {
												setIsModalOpen(false);
												onViewAuditLogs(token.id);
											}}
											className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-(--background)/50 hover:bg-(--border)/10 text-(--text-muted) hover:text-(--accent) text-xs font-medium transition-colors cursor-pointer"
										>
											<ScrollText size={13} />
											{t('admin.users.viewAuditHistory')}
										</button>
									)}
								</div>
								<Button type="submit" disabled={saving || !isDirty}>
									{saving ? t('admin.roles.saving') : t('admin.tokens.manage.saveButton')}
								</Button>
							</div>
						</form>
					)}
				</div>
			</Modal>

			<Confirm
				open={confirmDeleteOpen}
				onOpenChange={setConfirmDeleteOpen}
				title={t('admin.tokens.manage.revokeTitle')}
				description={t('admin.tokens.manage.deleteConfirm')}
				confirmKeyword={token.name || token.id}
				confirmText={t('admin.roles.confirmDelete')}
				cancelText={t('admin.roles.cancel')}
				onConfirm={onDelete}
				loading={deleting}
			/>
		</>
	);
}
