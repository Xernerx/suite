/** @format */
'use client';

import React, { useMemo } from 'react';
import { ArrowLeftRight, Eraser, Loader2, Sparkles, Wand2 } from 'lucide-react';
import { CircleFlag } from 'react-circle-flags';
import { Badge, Button, CopyButton, Input, Selector, type SelectorOption } from '@xernerx/ui';
import { useDictionary } from '@xernerx/providers';
import type { TranslateLanguage } from '@/lib/languages';
import type { TranslateTier } from '@/lib/tiers';

interface TranslateEditorPanelsProps {
	languages: TranslateLanguage[];
	recentLanguages: string[];
	sourceLang: string;
	setSourceLang: (code: string) => void;
	targetLang: string;
	setTargetLang: (code: string) => void;
	sourceText: string;
	setSourceText: (val: string) => void;
	translatedText: string;
	setTranslatedText: (val: string) => void;
	alternatives: string[];
	detectedLanguage: { code: string; confidence: number } | null;
	latencyMs: number | null;
	maxCharacters: number;
	tier: TranslateTier;
	translating: boolean;
	errorMessage: string | null;
	onTranslate: () => void;
	onSwapLanguages: () => void;
	onClear: () => void;
}

export function TranslateEditorPanels({
	languages,
	recentLanguages,
	sourceLang,
	setSourceLang,
	targetLang,
	setTargetLang,
	sourceText,
	setSourceText,
	translatedText,
	setTranslatedText,
	alternatives,
	detectedLanguage,
	latencyMs,
	maxCharacters,
	tier,
	translating,
	errorMessage,
	onTranslate,
	onSwapLanguages,
	onClear,
}: TranslateEditorPanelsProps) {
	const { t } = useDictionary();

	const languageNameByCode = useMemo(() => {
		const map = new Map<string, TranslateLanguage>();
		for (const lang of languages) {
			map.set(lang.code, lang);
		}
		return map;
	}, [languages]);

	const recentLanguageObjects = useMemo(() => {
		const list: TranslateLanguage[] = [];
		for (const code of recentLanguages.slice(0, 5)) {
			const found = languageNameByCode.get(code);
			if (found) list.push(found);
		}
		return list;
	}, [recentLanguages, languageNameByCode]);

	const buildLanguageOption = (lang: TranslateLanguage, group?: string): SelectorOption => ({
		value: lang.code,
		group,
		label: (
			<span className="inline-flex items-center gap-2">
				<CircleFlag countryCode={lang.flagCode} height={16} width={16} className="w-4 h-4 rounded-full shrink-0" />
				<span>{lang.name}</span>
			</span>
		),
		badge: lang.nativeName !== lang.name ? <span className="text-[11px] text-(--text-muted)">{lang.nativeName}</span> : undefined,
	});

	const sourceOptions = useMemo<SelectorOption[]>(() => {
		const hasRecents = recentLanguageObjects.length > 0;
		const recentGroupLabel = hasRecents ? t('translate.editor.recentLanguages') : undefined;
		const allGroupLabel = hasRecents ? t('translate.editor.allLanguages') : undefined;

		const autoOpt: SelectorOption = {
			value: 'auto',
			label: (
				<span className="inline-flex items-center gap-2">
					<Wand2 size={15} className="text-(--accent) shrink-0" />
					<span>{t('translate.editor.autoDetect')}</span>
				</span>
			),
		};
		const recentOpts = recentLanguageObjects.map((lang) => buildLanguageOption(lang, recentGroupLabel));
		const allOpts = languages.map((lang) => buildLanguageOption(lang, allGroupLabel));
		return [autoOpt, ...recentOpts, ...allOpts];
	}, [languages, recentLanguageObjects, t]);

	const targetOptions = useMemo<SelectorOption[]>(() => {
		const hasRecents = recentLanguageObjects.length > 0;
		const recentGroupLabel = hasRecents ? t('translate.editor.recentLanguages') : undefined;
		const allGroupLabel = hasRecents ? t('translate.editor.allLanguages') : undefined;

		const recentOpts = recentLanguageObjects.map((lang) => buildLanguageOption(lang, recentGroupLabel));
		const allOpts = languages.map((lang) => buildLanguageOption(lang, allGroupLabel));
		return [...recentOpts, ...allOpts];
	}, [languages, recentLanguageObjects, t]);

	const charCount = sourceText.length;
	const isOverLimit = charCount > maxCharacters;
	const detectedLangObj = detectedLanguage ? languageNameByCode.get(detectedLanguage.code) : undefined;
	const canSwap = sourceLang !== 'auto' || Boolean(detectedLanguage?.code);

	return (
		<div className="flex flex-col rounded-3xl bg-(--foreground)/30 backdrop-blur-md border border-(--border)/10 shadow-sm" style={{ padding: 'var(--ui-gap)', gap: 'var(--ui-gap)' }}>
			{/* Language Selector Bar */}
			<div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center" style={{ gap: 'calc(var(--ui-gap) * 0.75)' }}>
				<Selector value={sourceLang} options={sourceOptions} onChange={setSourceLang} />

				<div className="flex justify-center">
					<Button
						type="button"
						variant="secondary"
						size="sm"
						onClick={onSwapLanguages}
						disabled={!canSwap}
						aria-label={t('translate.editor.swapAria')}
						title={t('translate.editor.swapAria')}
						className="rounded-2xl px-3.5 py-2.5"
					>
						<ArrowLeftRight size={16} />
					</Button>
				</div>

				<Selector value={targetLang} options={targetOptions} onChange={setTargetLang} />
			</div>

			{/* Dual Source / Target Panes */}
			<div className="grid grid-cols-1 lg:grid-cols-2" style={{ gap: 'var(--ui-gap)' }}>
				{/* Source Input Column */}
				<div className="flex flex-col justify-between" style={{ gap: 'calc(var(--ui-gap) * 0.75)' }}>
					<Input
						variant="textarea"
						rows={9}
						value={sourceText}
						onChange={(e) => setSourceText(e.target.value)}
						onKeyDown={(e) => {
							if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
								e.preventDefault();
								if (sourceText.trim() && !isOverLimit && !translating) {
									onTranslate();
								}
							}
						}}
						placeholder={t('translate.editor.sourcePlaceholder')}
						className="min-h-56 resize-y text-base leading-relaxed bg-(--background)/50!"
					/>

					<div className="flex flex-wrap items-center justify-between gap-2">
						<div className="flex items-center gap-2">
							<span className={`text-xs font-mono font-semibold ${isOverLimit ? 'text-(--accent-red)' : 'text-(--text-muted)'}`}>
								{t('translate.editor.charCounter', {
									used: charCount.toLocaleString(),
									max: maxCharacters.toLocaleString(),
								})}
							</span>
							{sourceLang === 'auto' && detectedLanguage && (
								<Badge variant="outline" size="sm">
									{t('translate.editor.detectedBadge', {
										language: detectedLangObj?.name || detectedLanguage.code.toUpperCase(),
										confidence: detectedLanguage.confidence,
									})}
								</Badge>
							)}
						</div>

						<div className="flex items-center gap-2">
							{sourceText.length > 0 && (
								<Button type="button" variant="ghost" size="sm" onClick={onClear} className="gap-1.5">
									<Eraser size={14} />
									<span>{t('translate.editor.clearButton')}</span>
								</Button>
							)}
							<Button type="button" variant="primary" size="sm" onClick={onTranslate} disabled={!sourceText.trim() || isOverLimit || translating} className="gap-2 px-5">
								{translating ? <Loader2 size={15} className="animate-spin" /> : null}
								<span>{translating ? t('translate.editor.translating') : t('translate.editor.translateButton')}</span>
							</Button>
						</div>
					</div>
				</div>

				{/* Target Output Column */}
				<div className="flex flex-col justify-between" style={{ gap: 'calc(var(--ui-gap) * 0.75)' }}>
					<div className="flex flex-col justify-between min-h-56 rounded-2xl bg-(--background)/50 backdrop-blur-md border border-(--border)/10 p-4">
						{errorMessage ? (
							<p className="text-sm font-medium text-(--accent-red) leading-relaxed">{errorMessage}</p>
						) : translating && !translatedText ? (
							<div className="flex items-center gap-2 text-sm text-(--text-muted)">
								<Loader2 size={16} className="animate-spin text-(--accent)" />
								<span>{t('translate.editor.translating')}</span>
							</div>
						) : translatedText ? (
							<p className="text-base text-(--text) whitespace-pre-wrap break-words leading-relaxed">{translatedText}</p>
						) : (
							<p className="text-base text-(--text-muted)/70 select-none">{t('translate.editor.targetPlaceholder')}</p>
						)}

						{tier === 'premium' && alternatives.length > 0 && (
							<div className="flex flex-col gap-2 pt-4 mt-4 border-t border-(--border)/10">
								<div className="flex items-center justify-between gap-2">
									<span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-(--accent)">
										<Sparkles size={12} />
										<span>{t('translate.editor.alternativesTitle')}</span>
									</span>
									<span className="text-[11px] text-(--text-muted)">{t('translate.editor.useAlternativeHint')}</span>
								</div>
								<div className="flex flex-wrap gap-1.5">
									{alternatives.map((alt) => (
										<button
											key={alt}
											type="button"
											onClick={() => setTranslatedText(alt)}
											className="text-left text-xs px-3 py-1.5 rounded-xl bg-(--foreground)/40 hover:bg-(--accent)/15 border border-(--border)/10 hover:border-(--accent)/30 text-(--text) transition-colors cursor-pointer"
										>
											{alt}
										</button>
									))}
								</div>
							</div>
						)}
					</div>

					<div className="flex flex-wrap items-center justify-between gap-2 min-h-9">
						<div className="flex items-center gap-2">
							{latencyMs !== null && translatedText && (
								<Badge variant="muted" size="sm">
									{t('translate.editor.latencyBadge', { ms: latencyMs })}
								</Badge>
							)}
						</div>

						{translatedText && (
							<CopyButton
								value={translatedText}
								label={t('translate.editor.copyButton')}
								copiedLabel={t('translate.editor.copiedButton')}
								toastTitle={t('translate.editor.copiedToast')}
								variant="surface"
								size="sm"
								mono={false}
							/>
						)}
					</div>
				</div>
			</div>
		</div>
	);
}
