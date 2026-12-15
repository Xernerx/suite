/** @format */
'use client';

import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Key, Languages, Settings2 } from 'lucide-react';
import { useDictionary, useToast } from '@xernerx/providers';
import type { Token } from './types';
import { EditTokenModal } from './EditTokenModal';

interface TokenCardProps {
	token: Token;
	getEnvUrl: (url: string) => string;
	onTokenDeleted: (id: string) => void;
	onTokenUpdated: (updated: Token) => void;
	onViewAuditLogs?: (tokenId: string) => void;
}

export function TokenCard({ token, getEnvUrl, onTokenDeleted, onTokenUpdated, onViewAuditLogs }: TokenCardProps) {
	const { t } = useDictionary();
	const { toast } = useToast();
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [loadingDetails, setLoadingDetails] = useState(false);
	const [fullToken, setFullToken] = useState<Token | null>(null);
	const [saving, setSaving] = useState(false);
	const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
	const [deleting, setDeleting] = useState(false);

	// Editable form states
	const [name, setName] = useState(token.name || '');
	const [status, setStatus] = useState<Token['status']>(token.status || 'active');
	const [botId, setBotId] = useState('');
	const [selectedOwners, setSelectedOwners] = useState<string[]>(token.owners || []);
	const [secure, setSecure] = useState(Boolean(token.permissions?.secure));
	const [websocket, setWebsocket] = useState(Boolean(token.permissions?.websocket));
	const [translate, setTranslate] = useState(Boolean(token.permissions?.translate));
	const [ttlOption, setTtlOption] = useState<string>('never');
	const [allowedIpsInput, setAllowedIpsInput] = useState('');

	const isDirty = useMemo(() => {
		if (!fullToken) return false;
		const sortedSelectedOwners = selectedOwners.toSorted();
		const sortedOriginalOwners = (fullToken.owners || []).toSorted();
		const ownersChanged = JSON.stringify(sortedSelectedOwners) !== JSON.stringify(sortedOriginalOwners);
		const initialTtl = fullToken.expiresAt ? 'keep' : 'never';
		const normalizedIps = allowedIpsInput
			.split(',')
			.map((s) => s.trim())
			.filter(Boolean)
			.join(',');
		const originalIps = Array.isArray(fullToken.allowedIps)
			? fullToken.allowedIps
					.map((s) => String(s).trim())
					.filter(Boolean)
					.join(',')
			: '';
		return (
			name !== (fullToken.name || '') ||
			status !== (fullToken.status || 'active') ||
			botId !== (fullToken.botId || '') ||
			ownersChanged ||
			secure !== !!fullToken.permissions?.secure ||
			websocket !== !!fullToken.permissions?.websocket ||
			translate !== !!fullToken.permissions?.translate ||
			ttlOption !== initialTtl ||
			normalizedIps !== originalIps
		);
	}, [fullToken, name, status, botId, selectedOwners, secure, websocket, translate, ttlOption, allowedIpsInput]);

	const handleToggleExpand = async () => {
		setIsModalOpen(true);
		if (!fullToken && !loadingDetails) {
			setLoadingDetails(true);
			try {
				const res = await fetch(getEnvUrl(`https://api.xernerx.com/secure/tokens/${token.id}`), {
					credentials: 'include',
				});
				if (res.ok) {
					const data: Token = await res.json();
					setFullToken(data);
					setName(data.name || '');
					setStatus(data.status || 'active');
					setBotId(data.botId || '');
					setSelectedOwners(data.owners || []);
					setSecure(!!data.permissions?.secure);
					setWebsocket(!!data.permissions?.websocket);
					setTranslate(!!data.permissions?.translate);
					setTtlOption(data.expiresAt ? 'keep' : 'never');
					setAllowedIpsInput(Array.isArray(data.allowedIps) ? data.allowedIps.join(', ') : '');
				}
			} catch (err) {
				console.error('Failed to fetch token details:', err);
			} finally {
				setLoadingDetails(false);
			}
		}
	};

	const handleUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		const submitter = (e.nativeEvent as SubmitEvent).submitter;
		if (submitter && submitter.getAttribute('type') !== 'submit') return;
		setSaving(true);
		try {
			const parsedAllowedIps = allowedIpsInput
				.split(',')
				.map((s) => s.trim())
				.filter(Boolean);
			const payload = {
				name,
				status,
				botId: botId || undefined,
				owners: selectedOwners,
				ttlDays: ttlOption,
				allowedIps: parsedAllowedIps,
				permissions: {
					secure,
					websocket,
					translate,
				},
			};
			const res = await fetch(getEnvUrl(`https://api.xernerx.com/secure/tokens/${token.id}`), {
				method: 'PATCH',
				headers: {
					'Content-Type': 'application/json',
				},
				credentials: 'include',
				body: JSON.stringify(payload),
			});
			if (res.ok) {
				const updated = await res.json();
				const manuallyUpdatedToken: Token = {
					...(fullToken as Token),
					...updated,
					name,
					status,
					botId: botId || undefined,
					owners: selectedOwners,
					allowedIps: parsedAllowedIps,
					permissions: {
						secure,
						websocket,
						translate,
					},
				};
				setFullToken(manuallyUpdatedToken);
				setTtlOption(manuallyUpdatedToken.expiresAt ? 'keep' : 'never');
				onTokenUpdated(manuallyUpdatedToken);
				toast({
					title: t('admin.tokens.tokenUpdated'),
					type: 'success',
				});
			} else {
				const errData = await res.json().catch(() => ({}));
				throw new Error(errData.error || t('admin.tokens.toast.updateError'));
			}
		} catch (err: any) {
			toast({
				type: 'error',
				title: t('admin.tokens.toast.updateError'),
				description: err.message,
			});
		} finally {
			setSaving(false);
		}
	};

	const handleDelete = async () => {
		setDeleting(true);
		try {
			const res = await fetch(getEnvUrl(`https://api.xernerx.com/secure/tokens/${token.id}`), {
				method: 'DELETE',
				credentials: 'include',
			});
			if (res.ok) {
				onTokenDeleted(token.id);
				setIsModalOpen(false);
				toast({
					type: 'success',
					title: t('admin.tokens.tokenDeleted'),
				});
			} else {
				const errData = await res.json().catch(() => ({}));
				throw new Error(errData.error || t('admin.tokens.toast.deleteError'));
			}
		} catch (err: any) {
			toast({
				type: 'error',
				title: t('admin.tokens.toast.deleteError'),
				description: err.message,
			});
		} finally {
			setDeleting(false);
			setConfirmDeleteOpen(false);
		}
	};

	const statusColors = {
		active: 'bg-(--accent-green)/10 text-(--accent-green)',
		inactive: 'bg-(--text-muted)/10 text-(--text-muted)',
		suspended: 'bg-(--accent-red)/10 text-(--accent-red)',
		pending: 'bg-(--accent-orange)/10 text-(--accent-orange)',
	};

	const hasTranslatePerm = Boolean((fullToken ?? token).permissions?.translate);

	return (
		<>
			<motion.div
				layout
				initial={{ opacity: 0, y: 10 }}
				animate={{ opacity: 1, y: 0 }}
				exit={{ opacity: 0, scale: 0.95 }}
				onClick={handleToggleExpand}
				className="flex items-center justify-between rounded-3xl border border-(--border)/10 bg-(--foreground)/30 backdrop-blur-md shadow-sm overflow-hidden transition-all duration-300 cursor-pointer hover:shadow-xl hover:-translate-y-1 hover:border-(--accent)/30 group relative"
				style={{
					padding: 'calc(var(--ui-gap) * 0.75)',
				}}
			>
				<div className="absolute inset-0 bg-gradient-to-br from-transparent to-(--border)/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

				<div className="flex items-center relative z-10" style={{ gap: 'calc(var(--ui-gap) * 0.75)' }}>
					<div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-(--accent)/10 shrink-0 text-(--accent) shadow-inner transition-colors duration-300 group-hover:bg-(--accent)/20">
						<Key size={24} />
					</div>
					<div className="flex flex-col overflow-hidden">
						<h2 className="font-bold text-base text-(--text) truncate group-hover:text-(--accent) transition-colors">{token.name || t('admin.tokens.empty.title')}</h2>
						<div className="flex flex-wrap items-center gap-1.5 mt-0.5">
							<span className={`text-xs px-2 py-0.5 rounded-full font-medium capitalize ${statusColors[token.status] || statusColors.active}`}>
								{t(`admin.tokens.statusOptions.${token.status}`)}
							</span>
							{hasTranslatePerm && (
								<span className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full font-semibold bg-(--accent)/15 text-(--accent) border border-(--accent)/30">
									<Languages size={11} />
									<span>{t('account.tokens.translateBadge')}</span>
								</span>
							)}
						</div>
						<button
							type="button"
							onClick={(e) => {
								e.stopPropagation();
								navigator.clipboard.writeText(token.id);
								toast({
									title: t('admin.tokens.tokenIdCopied'),
									type: 'success',
								});
							}}
							className="inline-flex items-center gap-1 w-fit text-[10px] text-(--text-muted)/60 hover:text-(--text) font-mono mt-1 truncate transition-colors cursor-pointer"
						>
							<span className="truncate">
								{t('admin.tokens.card.idPrefix')}
								{token.id}
							</span>
							<Copy size={10} className="shrink-0 opacity-70" />
						</button>
					</div>
				</div>

				<div className="flex items-center justify-center w-8 h-8 rounded-full bg-(--border)/10 opacity-0 group-hover:opacity-100 transition-all text-(--text) relative z-10 shrink-0 mr-2">
					<Settings2 size={16} />
				</div>
			</motion.div>

			<EditTokenModal
				token={token}
				fullToken={fullToken}
				isModalOpen={isModalOpen}
				setIsModalOpen={setIsModalOpen}
				loadingDetails={loadingDetails}
				saving={saving}
				isDirty={isDirty}
				name={name}
				setName={setName}
				status={status}
				setStatus={setStatus}
				botId={botId}
				setBotId={setBotId}
				selectedOwners={selectedOwners}
				setSelectedOwners={setSelectedOwners}
				ttlOption={ttlOption}
				setTtlOption={setTtlOption}
				allowedIpsInput={allowedIpsInput}
				setAllowedIpsInput={setAllowedIpsInput}
				secure={secure}
				setSecure={setSecure}
				websocket={websocket}
				setWebsocket={setWebsocket}
				translate={translate}
				setTranslate={setTranslate}
				confirmDeleteOpen={confirmDeleteOpen}
				setConfirmDeleteOpen={setConfirmDeleteOpen}
				deleting={deleting}
				getEnvUrl={getEnvUrl}
				onSubmit={handleUpdate}
				onDelete={handleDelete}
				onViewAuditLogs={onViewAuditLogs}
			/>
		</>
	);
}
