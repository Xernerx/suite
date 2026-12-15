/** @format */
'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Clock, Languages, Trash2 } from 'lucide-react';
import { Button, Toggle } from '@xernerx/ui';
import { useDictionary, useEnvironment, useSession, useSidebar, useToast } from '@xernerx/providers';
import { getWebTranslateContextAction, translateWebTextAction } from '@/app/actions';
import { FALLBACK_LANGUAGES, type TranslateLanguage } from '@/lib/languages';
import { TIER_LIMITS, type TranslateTier } from '@/lib/tiers';
import { TranslateEditorPanels } from './TranslateEditorPanels';

interface SessionHistoryItem {
	id: string;
	source: string;
	target: string;
	sourceText: string;
	translatedText: string;
}

const STORAGE_SOURCE_KEY = 'pref_translateSourceLang';
const STORAGE_TARGET_KEY = 'pref_translateTargetLang';
const STORAGE_RECENT_KEY = 'pref_translateRecentLangs';
const MAX_RECENT_LANGUAGES = 5;

function readStorage(key: string): string | null {
	if (typeof window === 'undefined') return null;
	try {
		return window.localStorage.getItem(key);
	} catch {
		return null;
	}
}

function writeStorage(key: string, value: string): void {
	if (typeof window === 'undefined') return;
	try {
		window.localStorage.setItem(key, value);
	} catch {}
}

export function TranslateWorkspace() {
	const { t } = useDictionary();
	const { getEnvUrl } = useEnvironment();
	const { status: sessionStatus } = useSession();
	const { hide, clearNavItems } = useSidebar();
	const { toast } = useToast();

	const [tier, setTier] = useState<TranslateTier>('free');
	const [authenticated, setAuthenticated] = useState(false);
	const [languages, setLanguages] = useState<TranslateLanguage[]>(FALLBACK_LANGUAGES);

	const [sourceLang, setSourceLangState] = useState('auto');
	const [targetLang, setTargetLangState] = useState('nl');
	const [recentLanguages, setRecentLanguages] = useState<string[]>([]);
	const [sourceText, setSourceText] = useState('');
	const [translatedText, setTranslatedText] = useState('');
	const [alternatives, setAlternatives] = useState<string[]>([]);
	const [detectedLanguage, setDetectedLanguage] = useState<{ code: string; confidence: number } | null>(null);
	const [latencyMs, setLatencyMs] = useState<number | null>(null);
	const [errorMessage, setErrorMessage] = useState<string | null>(null);
	const [translating, setTranslating] = useState(false);

	const [autoTranslate, setAutoTranslate] = useState(true);
	const [preserveHtml, setPreserveHtml] = useState(false);
	const [history, setHistory] = useState<SessionHistoryItem[]>([]);

	const requestSeqRef = useRef(0);

	const recordRecentLanguages = useCallback((...codes: (string | undefined | null)[]) => {
		const validCodes = codes.map((c) => (typeof c === 'string' ? c.trim() : '')).filter((c) => c.length > 0 && c !== 'auto');
		if (validCodes.length === 0) return;

		setRecentLanguages((prev) => {
			let next = [...prev];
			for (let i = validCodes.length - 1; i >= 0; i--) {
				const code = validCodes[i];
				next = [code, ...next.filter((item) => item !== code)];
			}
			const trimmed = next.slice(0, MAX_RECENT_LANGUAGES);
			writeStorage(STORAGE_RECENT_KEY, JSON.stringify(trimmed));
			return trimmed;
		});
	}, []);

	useEffect(() => {
		const savedSource = readStorage(STORAGE_SOURCE_KEY);
		const savedTarget = readStorage(STORAGE_TARGET_KEY);
		const savedRecentRaw = readStorage(STORAGE_RECENT_KEY);

		let parsedRecent: string[] = [];
		if (savedRecentRaw) {
			try {
				const parsed = JSON.parse(savedRecentRaw);
				if (Array.isArray(parsed)) {
					parsedRecent = parsed.filter((item): item is string => typeof item === 'string' && item.trim().length > 0 && item !== 'auto').slice(0, MAX_RECENT_LANGUAGES);
				}
			} catch {}
		}

		const initialSource = savedSource && savedSource.trim() ? savedSource.trim() : 'auto';
		const initialTarget = savedTarget && savedTarget.trim() && savedTarget.trim() !== 'auto' ? savedTarget.trim() : 'nl';

		setSourceLangState(initialSource);
		setTargetLangState(initialTarget);

		if (parsedRecent.length > 0) {
			setRecentLanguages(parsedRecent);
		} else {
			const seeded = [initialTarget, ...(initialSource !== 'auto' && initialSource !== initialTarget ? [initialSource] : [])].slice(0, MAX_RECENT_LANGUAGES);
			setRecentLanguages(seeded);
			writeStorage(STORAGE_RECENT_KEY, JSON.stringify(seeded));
		}
	}, []);

	const handleSelectSourceLang = useCallback(
		(nextSource: string) => {
			if (nextSource !== 'auto' && nextSource === targetLang) {
				const fallbackTarget = sourceLang !== 'auto' && sourceLang !== nextSource ? sourceLang : recentLanguages.find((c) => c !== nextSource) || (nextSource === 'en' ? 'nl' : 'en');
				setTargetLangState(fallbackTarget);
				writeStorage(STORAGE_TARGET_KEY, fallbackTarget);
				recordRecentLanguages(nextSource, fallbackTarget);
			} else if (nextSource !== 'auto') {
				recordRecentLanguages(nextSource);
			}
			setSourceLangState(nextSource);
			writeStorage(STORAGE_SOURCE_KEY, nextSource);
		},
		[targetLang, sourceLang, recentLanguages, recordRecentLanguages]
	);

	const handleSelectTargetLang = useCallback(
		(nextTarget: string) => {
			if (sourceLang !== 'auto' && sourceLang === nextTarget) {
				setSourceLangState(targetLang);
				writeStorage(STORAGE_SOURCE_KEY, targetLang);
				recordRecentLanguages(nextTarget, targetLang);
			} else {
				recordRecentLanguages(nextTarget);
			}
			setTargetLangState(nextTarget);
			writeStorage(STORAGE_TARGET_KEY, nextTarget);
		},
		[sourceLang, targetLang, recordRecentLanguages]
	);

	useEffect(() => {
		clearNavItems();
		hide();
	}, [clearNavItems, hide]);

	useEffect(() => {
		let cancelled = false;
		getWebTranslateContextAction()
			.then((ctx) => {
				if (cancelled) return;
				setTier(ctx.tier);
				setAuthenticated(ctx.authenticated);
				if (Array.isArray(ctx.languages) && ctx.languages.length > 0) {
					setLanguages(ctx.languages);
					setSourceLangState((prev) => (prev === 'auto' || ctx.languages.some((l) => l.code === prev) ? prev : 'auto'));
					setTargetLangState((prev) => (ctx.languages.some((l) => l.code === prev) ? prev : ctx.languages[0].code));
				}
			})
			.catch(() => {});
		return () => {
			cancelled = true;
		};
	}, [sessionStatus]);

	const limits = TIER_LIMITS[tier];

	const runTranslate = useCallback(
		async (textToTranslate: string, src: string, tgt: string, htmlMode: boolean) => {
			const trimmed = textToTranslate.trim();
			if (!trimmed) {
				setTranslatedText('');
				setAlternatives([]);
				setDetectedLanguage(null);
				setLatencyMs(null);
				setErrorMessage(null);
				return;
			}

			if (textToTranslate.length > limits.maxCharacters) {
				toast({
					type: 'error',
					title: t('translate.editor.overLimitToast', { max: limits.maxCharacters.toLocaleString() }),
				});
				return;
			}

			const seq = ++requestSeqRef.current;
			setTranslating(true);
			setErrorMessage(null);

			const res = await translateWebTextAction({
				text: textToTranslate,
				source: src,
				target: tgt,
				format: tier === 'premium' && htmlMode ? 'html' : 'text',
				includeAlternatives: tier === 'premium',
			});

			if (seq !== requestSeqRef.current) return;
			setTranslating(false);

			if (!res.ok) {
				setErrorMessage(res.error);
				return;
			}

			const outputStr = Array.isArray(res.result.translatedText) ? res.result.translatedText.join('\n') : res.result.translatedText;
			setTier(res.result.tier);
			setTranslatedText(outputStr);
			setAlternatives(res.result.alternatives || []);
			setDetectedLanguage(res.result.detectedLanguage);
			setLatencyMs(res.result.latencyMs);
			recordRecentLanguages(res.result.target, src !== 'auto' ? src : undefined);

			if (outputStr.trim()) {
				setHistory((prev) => {
					const filtered = prev.filter((item) => !(item.sourceText === textToTranslate && item.target === tgt));
					return [
						{
							id: `${Date.now()}-${seq}`,
							source: res.result.source,
							target: res.result.target,
							sourceText: textToTranslate,
							translatedText: outputStr,
						},
						...filtered,
					].slice(0, 6);
				});
			}
		},
		[limits.maxCharacters, recordRecentLanguages, t, tier, toast]
	);

	useEffect(() => {
		if (!autoTranslate) return;
		if (!sourceText.trim()) {
			setTranslatedText('');
			setAlternatives([]);
			setDetectedLanguage(null);
			setLatencyMs(null);
			setErrorMessage(null);
			return;
		}
		if (sourceText.length > limits.maxCharacters) return;

		const timer = setTimeout(() => {
			runTranslate(sourceText, sourceLang, targetLang, preserveHtml);
		}, 480);

		return () => clearTimeout(timer);
	}, [autoTranslate, sourceText, sourceLang, targetLang, preserveHtml, limits.maxCharacters, runTranslate]);

	const handleSwapLanguages = () => {
		const effectiveSource = sourceLang === 'auto' ? detectedLanguage?.code : sourceLang;
		if (!effectiveSource) return;
		const prevTarget = targetLang;
		setSourceLangState(prevTarget);
		setTargetLangState(effectiveSource);
		writeStorage(STORAGE_SOURCE_KEY, prevTarget);
		writeStorage(STORAGE_TARGET_KEY, effectiveSource);
		recordRecentLanguages(effectiveSource, prevTarget);
		if (translatedText) {
			setSourceText(translatedText);
			setTranslatedText(sourceText);
			setAlternatives([]);
		}
	};

	const handleClear = () => {
		requestSeqRef.current += 1;
		setSourceText('');
		setTranslatedText('');
		setAlternatives([]);
		setDetectedLanguage(null);
		setLatencyMs(null);
		setErrorMessage(null);
		setTranslating(false);
	};

	const loginHref = `${getEnvUrl('https://account.xernerx.com/login')}?callbackUrl=${encodeURIComponent(getEnvUrl('https://translate.xernerx.com'))}`;
	const storeHref = getEnvUrl('https://store.xernerx.com');

	return (
		<div className="max-w-(--page-width) mx-auto w-full flex flex-col" style={{ padding: 'var(--ui-gap)', gap: 'var(--ui-gap)' }}>
			{/* Header & Tier Tag */}
			<div className="flex flex-col lg:flex-row lg:items-center justify-between" style={{ gap: 'var(--ui-gap)' }}>
				<div className="flex flex-col gap-1">
					<div className="flex flex-wrap items-center gap-2.5">
						<div className="h-10 w-10 rounded-2xl bg-(--accent)/10 border border-(--accent)/25 flex items-center justify-center text-(--accent) shrink-0">
							<Languages size={20} />
						</div>
						<h1 className="text-3xl sm:text-4xl font-extrabold text-(--text) tracking-tight" style={{ fontFamily: 'var(--font-fredoka)' }}>
							{t('translate.workspace.title')}
						</h1>
						<span
							className={`px-2 py-0.5 rounded-full text-[11px] font-medium border select-none ${
								tier === 'premium' ? 'bg-(--accent)/8 text-(--accent)/80 border-(--accent)/15' : 'bg-(--foreground)/30 text-(--text-muted) border-(--border)/10'
							}`}
						>
							{tier === 'premium' ? t('translate.tiers.premiumBadge') : t('translate.tiers.freeBadge')}
						</span>
					</div>
					<div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-(--text-muted)">
						<span>{t('translate.workspace.subtitle')}</span>
						{tier === 'free' && (
							<>
								<span className="opacity-40">•</span>
								{!authenticated ? (
									<a href={loginHref} className="text-xs font-medium text-(--text-muted) hover:text-(--accent) underline underline-offset-4 transition-colors">
										{t('translate.workspace.signInUpgradeHint')}
									</a>
								) : (
									<a href={storeHref} className="text-xs font-medium text-(--text-muted) hover:text-(--accent) underline underline-offset-4 transition-colors">
										{t('translate.workspace.upgradeHint')}
									</a>
								)}
							</>
						)}
					</div>
				</div>

				{/* Quick Settings Toggles */}
				<div className="flex flex-wrap items-center gap-3 rounded-2xl bg-(--foreground)/30 backdrop-blur-md border border-(--border)/10 px-4 py-2.5 shrink-0 w-fit">
					<div className="flex items-center gap-2">
						<span className="text-xs font-semibold text-(--text)">{t('translate.workspace.autoTranslateLabel')}</span>
						<Toggle checked={autoTranslate} onChange={(e) => setAutoTranslate(e.target.checked)} size="sm" />
					</div>
					{tier === 'premium' && (
						<div className="flex items-center gap-2 pl-3 border-l border-(--border)/10">
							<span className="text-xs font-semibold text-(--text)">{t('translate.workspace.preserveHtmlLabel')}</span>
							<Toggle checked={preserveHtml} onChange={(e) => setPreserveHtml(e.target.checked)} size="sm" />
						</div>
					)}
				</div>
			</div>

			{/* Dual Translation Editor */}
			<TranslateEditorPanels
				languages={languages}
				recentLanguages={recentLanguages}
				sourceLang={sourceLang}
				setSourceLang={handleSelectSourceLang}
				targetLang={targetLang}
				setTargetLang={handleSelectTargetLang}
				sourceText={sourceText}
				setSourceText={setSourceText}
				translatedText={translatedText}
				setTranslatedText={setTranslatedText}
				alternatives={alternatives}
				detectedLanguage={detectedLanguage}
				latencyMs={latencyMs}
				maxCharacters={limits.maxCharacters}
				tier={tier}
				translating={translating}
				errorMessage={errorMessage}
				onTranslate={() => runTranslate(sourceText, sourceLang, targetLang, preserveHtml)}
				onSwapLanguages={handleSwapLanguages}
				onClear={handleClear}
			/>

			{/* Ephemeral Session History */}
			{history.length > 0 && (
				<div
					className="flex flex-col rounded-3xl bg-(--foreground)/30 backdrop-blur-md border border-(--border)/10 shadow-sm"
					style={{ padding: 'var(--ui-gap)', gap: 'calc(var(--ui-gap) * 0.75)' }}
				>
					<div className="flex items-center justify-between gap-2">
						<span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-(--text-muted)">
							<Clock size={13} className="text-(--accent)" />
							<span>{t('translate.history.title')}</span>
						</span>
						<Button type="button" variant="ghost" size="sm" onClick={() => setHistory([])} className="gap-1.5 text-xs">
							<Trash2 size={13} />
							<span>{t('translate.history.clearButton')}</span>
						</Button>
					</div>
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3" style={{ gap: 'calc(var(--ui-gap) * 0.75)' }}>
						{history.map((entry) => (
							<button
								key={entry.id}
								type="button"
								onClick={() => {
									handleSelectSourceLang(entry.source);
									handleSelectTargetLang(entry.target);
									setSourceText(entry.sourceText);
									setTranslatedText(entry.translatedText);
								}}
								className="flex flex-col items-start text-left p-3.5 rounded-2xl bg-(--background)/50 hover:bg-(--accent)/10 border border-(--border)/10 hover:border-(--accent)/30 transition-colors cursor-pointer gap-1.5"
							>
								<span className="text-[10px] font-mono font-bold uppercase text-(--accent)">
									{entry.source} → {entry.target}
								</span>
								<span className="text-xs font-medium text-(--text) line-clamp-1 w-full">{entry.sourceText}</span>
								<span className="text-xs text-(--text-muted) line-clamp-1 w-full">{entry.translatedText}</span>
							</button>
						))}
					</div>
				</div>
			)}
		</div>
	);
}
