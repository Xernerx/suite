/** @format */
'use client';

import { useCallback, useEffect, useState } from 'react';
import { ArrowUp, ExternalLink, FilePlus2, FileText, Folder, FolderPlus, RefreshCw, Save, Trash2 } from 'lucide-react';
import { useDictionary, useShortcuts, useToast } from '@xernerx/providers';
import { Badge, Button, Confirm, CopyButton, EmptyState, Input, Modal } from '@xernerx/ui';
import type { DaemonFileEntry, PanelApp, PanelNode } from './types';

export function PanelAppFilesTab({
	app,
	node,
	projectsRoot,
	socketConnected,
	callRpc,
	onReconnect,
}: {
	app: PanelApp;
	node: PanelNode | null;
	projectsRoot: string;
	socketConnected: boolean;
	callRpc: <T = any>(method: string, params?: Record<string, any>, timeoutMs?: number) => Promise<T>;
	onReconnect: () => void;
}) {
	const { t } = useDictionary();
	const { toast } = useToast();
	const { registerShortcut } = useShortcuts();

	const [currentDir, setCurrentDir] = useState('');
	const [entries, setEntries] = useState<DaemonFileEntry[]>([]);
	const [loadingFiles, setLoadingFiles] = useState(false);

	const [activeFilePath, setActiveFilePath] = useState<string | null>(null);
	const [fileContent, setFileContent] = useState('');
	const [dirty, setDirty] = useState(false);
	const [savingFile, setSavingFile] = useState(false);

	const [createModalKind, setCreateModalKind] = useState<'file' | 'directory' | null>(null);
	const [newEntryName, setNewEntryName] = useState('');
	const [deletingEntry, setDeletingEntry] = useState<DaemonFileEntry | null>(null);

	const loadDirectory = useCallback(
		async (dirPath: string) => {
			if (!socketConnected) return;
			setLoadingFiles(true);
			try {
				await callRpc('project.ensure', { projectSlug: app.slug });
				const res = await callRpc<{ path: string; entries: DaemonFileEntry[] }>('files.list', {
					projectSlug: app.slug,
					relativePath: dirPath,
				});
				setCurrentDir(res?.path || '');
				setEntries(Array.isArray(res?.entries) ? res.entries : []);
			} catch (err: any) {
				toast({ type: 'error', title: err?.message || t('panel.code.errors.listFailed') });
			} finally {
				setLoadingFiles(false);
			}
		},
		[app.slug, callRpc, socketConnected, t, toast]
	);

	useEffect(() => {
		if (socketConnected) {
			void loadDirectory(currentDir);
		}
	}, [currentDir, loadDirectory, socketConnected]);

	const openFile = async (entry: DaemonFileEntry) => {
		if (entry.type === 'directory') {
			setCurrentDir(entry.path);
			return;
		}
		try {
			const res = await callRpc<{ path: string; content: string }>('files.read', {
				projectSlug: app.slug,
				relativePath: entry.path,
			});
			setActiveFilePath(res.path);
			setFileContent(res.content ?? '');
			setDirty(false);
		} catch (err: any) {
			toast({ type: 'error', title: err?.message || t('panel.code.errors.readFailed') });
		}
	};

	const saveActiveFile = useCallback(async () => {
		if (!activeFilePath || !socketConnected) return;
		setSavingFile(true);
		try {
			await callRpc('files.write', {
				projectSlug: app.slug,
				relativePath: activeFilePath,
				content: fileContent,
			});
			setDirty(false);
			toast({ type: 'success', title: t('panel.code.toasts.saved', { path: activeFilePath }) });
		} catch (err: any) {
			toast({ type: 'error', title: err?.message || t('panel.code.errors.saveFailed') });
		} finally {
			setSavingFile(false);
		}
	}, [activeFilePath, app.slug, callRpc, fileContent, socketConnected, t, toast]);

	useEffect(() => {
		registerShortcut({
			key: 'Ctrl + S',
			description: t('panel.code.actions.saveFile'),
			icon: Save,
		});
	}, [registerShortcut, t]);

	useEffect(() => {
		if (!activeFilePath || !dirty) return;
		const onKeyDown = (e: KeyboardEvent) => {
			if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
				e.preventDefault();
				void saveActiveFile();
			}
		};
		window.addEventListener('keydown', onKeyDown);
		return () => window.removeEventListener('keydown', onKeyDown);
	}, [activeFilePath, dirty, saveActiveFile]);

	const handleCreateEntry = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!createModalKind || !newEntryName.trim()) return;
		const relPath = currentDir ? `${currentDir}/${newEntryName.trim()}` : newEntryName.trim();
		try {
			await callRpc('files.create', {
				projectSlug: app.slug,
				relativePath: relPath,
				kind: createModalKind,
				content: '',
			});
			const createdKind = createModalKind;
			setCreateModalKind(null);
			setNewEntryName('');
			await loadDirectory(currentDir);
			if (createdKind === 'file') {
				setActiveFilePath(relPath);
				setFileContent('');
				setDirty(false);
			}
		} catch (err: any) {
			toast({ type: 'error', title: err?.message || t('panel.code.errors.createFailed') });
		}
	};

	const handleDeleteEntry = async () => {
		if (!deletingEntry) return;
		try {
			await callRpc('files.delete', {
				projectSlug: app.slug,
				relativePath: deletingEntry.path,
			});
			if (activeFilePath === deletingEntry.path) {
				setActiveFilePath(null);
				setFileContent('');
				setDirty(false);
			}
			setDeletingEntry(null);
			await loadDirectory(currentDir);
		} catch (err: any) {
			toast({ type: 'error', title: err?.message || t('panel.code.errors.deleteFailed') });
		}
	};

	const sshHost =
		node?.publicIp ||
		(() => {
			try {
				return node?.daemonUrl ? new URL(node.daemonUrl).hostname : '';
			} catch {
				return '';
			}
		})();
	const sshUser = node?.sshUser || 'root';
	const sshPort = node?.sshPort || 22;
	const cleanRoot = projectsRoot.replace(/\\/g, '/').replace(/\/+$/, '');
	const remoteFolder = `${cleanRoot.startsWith('/') ? cleanRoot : `/${cleanRoot}`}/${app.slug}`;
	const sshTargetAuthority = sshHost ? `${sshUser}@${sshHost}${sshPort !== 22 ? `:${sshPort}` : ''}` : '';
	const vscodeUri = sshTargetAuthority ? `vscode://vscode-remote/ssh-remote+${sshTargetAuthority}${remoteFolder}` : '';
	const cursorUri = sshTargetAuthority ? `cursor://vscode-remote/ssh-remote+${sshTargetAuthority}${remoteFolder}` : '';
	const sshCliCommand = sshHost ? `ssh ${sshPort !== 22 ? `-p ${sshPort} ` : ''}${sshUser}@${sshHost}` : '';

	if (!socketConnected) {
		return (
			<EmptyState
				icon={<Folder size={24} />}
				title={t('panel.code.offline.title')}
				description={t('panel.code.offline.description')}
				action={
					<Button onClick={onReconnect}>
						<RefreshCw size={15} />
						{t('panel.common.reconnect')}
					</Button>
				}
			/>
		);
	}

	return (
		<div className="flex flex-col w-full" style={{ gap: 'var(--ui-gap)' }}>
			{sshHost && (
				<div className="flex flex-wrap items-center justify-between rounded-3xl bg-(--foreground)/30 backdrop-blur-md border border-(--border)/10 px-4 py-3 gap-3">
					<div className="flex items-center gap-2 min-w-0">
						<Badge variant="accent">{t('panel.code.remoteSshBadge')}</Badge>
						<span className="text-xs font-mono text-(--text-muted) truncate">{`${sshTargetAuthority}:${remoteFolder}`}</span>
					</div>
					<div className="flex flex-wrap items-center gap-2">
						<CopyButton value={sshCliCommand} label={sshCliCommand} variant="surface" size="sm" />
						<Button size="sm" variant="secondary" onClick={() => (window.location.href = vscodeUri)}>
							<ExternalLink size={13} />
							{t('panel.code.actions.openVscode')}
						</Button>
						<Button size="sm" variant="secondary" onClick={() => (window.location.href = cursorUri)}>
							<ExternalLink size={13} />
							{t('panel.code.actions.openCursor')}
						</Button>
					</div>
				</div>
			)}

			<div className="grid grid-cols-1 lg:grid-cols-12" style={{ gap: 'var(--ui-gap)' }}>
				<div className="lg:col-span-4 flex flex-col rounded-3xl bg-(--foreground)/30 backdrop-blur-md border border-(--border)/10 p-4 gap-3">
					<div className="flex items-center justify-between gap-2">
						<span className="text-xs font-mono font-semibold text-(--text) truncate">{`/${currentDir}`}</span>
						<div className="flex items-center gap-1">
							{currentDir && (
								<Button
									size="sm"
									variant="ghost"
									onClick={() => {
										const parts = currentDir.split('/').filter(Boolean);
										parts.pop();
										setCurrentDir(parts.join('/'));
									}}
								>
									<ArrowUp size={14} />
								</Button>
							)}
							<Button size="sm" variant="ghost" onClick={() => setCreateModalKind('file')} title={t('panel.code.actions.newFile')}>
								<FilePlus2 size={14} />
							</Button>
							<Button size="sm" variant="ghost" onClick={() => setCreateModalKind('directory')} title={t('panel.code.actions.newFolder')}>
								<FolderPlus size={14} />
							</Button>
							<Button size="sm" variant="ghost" onClick={() => void loadDirectory(currentDir)} loading={loadingFiles}>
								<RefreshCw size={14} />
							</Button>
						</div>
					</div>

					<div className="flex flex-col gap-1 max-h-96 overflow-y-auto">
						{entries.length === 0 ? (
							<p className="py-6 text-center text-xs text-(--text-muted)">{t('panel.code.emptyFolder')}</p>
						) : (
							entries.map((entry) => (
								<div
									key={entry.path}
									className={`flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-xs transition-colors ${
										activeFilePath === entry.path ? 'bg-(--accent)/15 text-(--accent) font-semibold' : 'hover:bg-(--background)/50 text-(--text)'
									}`}
								>
									<button type="button" onClick={() => void openFile(entry)} className="flex items-center gap-2 min-w-0 flex-1 text-left cursor-pointer">
										{entry.type === 'directory' ? <Folder size={14} className="text-(--accent) shrink-0" /> : <FileText size={14} className="text-(--text-muted) shrink-0" />}
										<span className="truncate font-mono">{entry.name}</span>
									</button>
									<Button size="sm" variant="ghost" onClick={() => setDeletingEntry(entry)} className="h-6 px-1.5">
										<Trash2 size={12} className="text-(--accent-red)" />
									</Button>
								</div>
							))
						)}
					</div>
				</div>

				<div className="lg:col-span-8 flex flex-col rounded-3xl bg-(--foreground)/30 backdrop-blur-md border border-(--border)/10 p-4 gap-3">
					<div className="flex items-center justify-between gap-2">
						<div className="flex items-center gap-2 min-w-0">
							<span className="text-xs font-mono font-semibold text-(--text) truncate">{activeFilePath || t('panel.code.selectFilePrompt')}</span>
							{dirty && <Badge variant="warning">{t('panel.code.unsaved')}</Badge>}
						</div>
						<Button size="sm" disabled={!activeFilePath || !dirty} loading={savingFile} onClick={() => void saveActiveFile()}>
							<Save size={14} />
							{t('panel.code.actions.saveFile')}
						</Button>
					</div>

					<Input
						variant="textarea"
						rows={18}
						disabled={!activeFilePath}
						value={fileContent}
						onChange={(e) => {
							setFileContent(e.target.value);
							setDirty(true);
						}}
						placeholder={t('panel.code.editorPlaceholder')}
						className="font-mono text-xs bg-(--background)/60"
					/>
				</div>
			</div>

			<Modal
				open={Boolean(createModalKind)}
				onOpenChange={(next) => {
					if (!next) setCreateModalKind(null);
				}}
				size="md"
				title={createModalKind === 'directory' ? t('panel.code.actions.newFolder') : t('panel.code.actions.newFile')}
			>
				<form onSubmit={handleCreateEntry} className="flex flex-col gap-3">
					<Input value={newEntryName} onChange={(e) => setNewEntryName(e.target.value)} placeholder={createModalKind === 'directory' ? 'src' : 'index.ts'} autoFocus required />
					<div className="flex justify-end gap-2">
						<Button type="button" variant="secondary" onClick={() => setCreateModalKind(null)}>
							{t('common.buttons.cancel')}
						</Button>
						<Button type="submit">{t('panel.common.create')}</Button>
					</div>
				</form>
			</Modal>

			<Confirm
				open={Boolean(deletingEntry)}
				onOpenChange={(next) => {
					if (!next) setDeletingEntry(null);
				}}
				variant="danger"
				title={t('panel.code.deleteConfirm.title')}
				description={t('panel.code.deleteConfirm.description', { name: deletingEntry?.name || '' })}
				confirmText={t('common.buttons.delete')}
				cancelText={t('common.buttons.cancel')}
				onConfirm={handleDeleteEntry}
			/>
		</div>
	);
}
