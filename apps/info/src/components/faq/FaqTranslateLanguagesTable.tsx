/** @format */
'use client';

import { FAQ_TRANSLATE_LANGUAGES_CATALOG, type FaqTranslateEngineId } from '@xernerx/lib';
import { useDictionary } from '@xernerx/providers';
import { Input } from '@xernerx/ui';
import { useMemo, useState } from 'react';

type EngineFilter = 'all' | FaqTranslateEngineId;

export function FaqTranslateLanguagesTable({ pageSearchQuery = '' }: { pageSearchQuery?: string }) {
	const { t } = useDictionary();
	const [filter, setFilter] = useState('');
	const [engineFilter, setEngineFilter] = useState<EngineFilter>('all');

	const counts = useMemo(() => {
		let libre = 0;
		let nllb = 0;
		for (const lang of FAQ_TRANSLATE_LANGUAGES_CATALOG) {
			if (lang.engine === 'libretranslate') libre += 1;
			else nllb += 1;
		}
		return { all: FAQ_TRANSLATE_LANGUAGES_CATALOG.length, libre, nllb };
	}, []);

	const filteredLanguages = useMemo(() => {
		const localQuery = filter.trim().toLowerCase();
		const pageQuery = pageSearchQuery.trim().toLowerCase();
		const pageMatchesSubset =
			!localQuery &&
			pageQuery.length > 0 &&
			FAQ_TRANSLATE_LANGUAGES_CATALOG.some((lang) => lang.name.toLowerCase().includes(pageQuery) || lang.nativeName.toLowerCase().includes(pageQuery) || lang.code.toLowerCase() === pageQuery);

		return FAQ_TRANSLATE_LANGUAGES_CATALOG.filter((lang) => {
			if (engineFilter !== 'all' && lang.engine !== engineFilter) return false;
			if (localQuery) {
				const engineLabel = lang.engine === 'libretranslate' ? t('faq.translations.table.engineLibre') : t('faq.translations.table.engineNllb');
				return (
					lang.name.toLowerCase().includes(localQuery) ||
					lang.nativeName.toLowerCase().includes(localQuery) ||
					lang.code.toLowerCase().includes(localQuery) ||
					engineLabel.toLowerCase().includes(localQuery)
				);
			}
			if (pageMatchesSubset) {
				return lang.name.toLowerCase().includes(pageQuery) || lang.nativeName.toLowerCase().includes(pageQuery) || lang.code.toLowerCase().includes(pageQuery);
			}
			return true;
		});
	}, [filter, pageSearchQuery, engineFilter, t]);

	const filterTabs: { id: EngineFilter; label: string }[] = [
		{ id: 'all', label: t('faq.translations.table.filterAll', { count: counts.all }) },
		{ id: 'libretranslate', label: t('faq.translations.table.filterLibre', { count: counts.libre }) },
		{ id: 'nllb', label: t('faq.translations.table.filterNllb', { count: counts.nllb }) },
	];

	return (
		<div className="flex flex-col gap-3">
			<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
				<div className="flex-1">
					<Input variant="search" value={filter} onChange={(e) => setFilter(e.target.value)} placeholder={t('faq.translations.table.searchPlaceholder')} />
				</div>
				<div className="flex flex-wrap items-center gap-1.5">
					{filterTabs.map((tab) => {
						const active = engineFilter === tab.id;
						return (
							<button
								key={tab.id}
								type="button"
								onClick={() => setEngineFilter(tab.id)}
								className={`rounded-full px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer border ${
									active ? 'bg-(--accent) text-white border-(--accent)' : 'bg-(--background)/50 text-(--text-muted) hover:text-(--text) border-(--border)/10'
								}`}
							>
								{tab.label}
							</button>
						);
					})}
				</div>
			</div>

			<div className="max-h-112 overflow-auto rounded-2xl border border-(--border)/10">
				<table className="w-full text-left border-collapse">
					<thead className="sticky top-0 z-10 bg-(--background)/90 backdrop-blur-md">
						<tr className="border-b border-(--border)/10">
							<th className="p-3 text-xs font-bold uppercase tracking-wider text-(--text)">{t('faq.translations.table.language')}</th>
							<th className="p-3 text-xs font-bold uppercase tracking-wider text-(--text)">{t('faq.translations.table.nativeName')}</th>
							<th className="p-3 text-xs font-bold uppercase tracking-wider text-(--text)">{t('faq.translations.table.code')}</th>
							<th className="p-3 text-xs font-bold uppercase tracking-wider text-(--text)">{t('faq.translations.table.engine')}</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-(--border)/10">
						{filteredLanguages.length === 0 ? (
							<tr>
								<td colSpan={4} className="p-6 text-center text-xs sm:text-sm text-(--text-muted)">
									{t('faq.translations.table.noMatch', { query: filter.trim() })}
								</td>
							</tr>
						) : (
							filteredLanguages.map((lang) => (
								<tr key={lang.code} className="hover:bg-(--foreground)/20 transition-colors">
									<td className="p-3 text-xs sm:text-sm font-semibold text-(--text)">{lang.name}</td>
									<td className="p-3 text-xs sm:text-sm text-(--text-muted)">{lang.nativeName}</td>
									<td className="p-3 whitespace-nowrap">
										<span className="font-mono text-xs text-(--text) bg-(--background)/60 px-2 py-0.5 rounded-lg border border-(--border)/10">{lang.code}</span>
									</td>
									<td className="p-3 whitespace-nowrap">
										<span
											className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold border ${
												lang.engine === 'libretranslate'
													? 'bg-(--accent)/12 text-(--accent) border-(--accent)/25'
													: 'bg-(--background)/50 text-(--text-muted) border-(--border)/15'
											}`}
										>
											{lang.engine === 'libretranslate' ? t('faq.translations.table.engineLibre') : t('faq.translations.table.engineNllb')}
										</span>
									</td>
								</tr>
							))
						)}
					</tbody>
				</table>
			</div>
		</div>
	);
}
