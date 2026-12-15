/** @format */
'use client';

import { ArrowLeft, Globe, Languages, Layers, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useDictionary, useSidebar } from '@xernerx/providers';
import { Loading, NotPermitted } from '@xernerx/feedback';
import { Input } from '@xernerx/ui';
import { TranslateOverviewAndAuth } from '@/components/translate/TranslateOverviewAndAuth';
import { TranslateEndpoints } from '@/components/translate/TranslateEndpoints';
import { useDocsAccess } from '@/components/useDocsAccess';

const HTTP_METHODS = ['ALL', 'GET', 'POST'] as const;

const HASH_TO_VIEW: Record<string, string> = {
	overview: 'overview',
	authentication: 'overview',
	languages: 'languages',
	translate: 'translate',
};

export default function TranslateDocsPage() {
	const { t } = useDictionary();
	const { setNavItems, show, hide, clearNavItems, view, setView } = useSidebar();
	const { hasTranslate, loading } = useDocsAccess();

	const [searchQuery, setSearchQuery] = useState('');
	const [methodFilter, setMethodFilter] = useState<string>('ALL');

	useEffect(() => {
		if (!hasTranslate) return;
		const applyHash = () => {
			if (typeof window === 'undefined') return;
			const rawHash = window.location.hash.replace('#', '');
			if (rawHash && HASH_TO_VIEW[rawHash]) {
				setView(HASH_TO_VIEW[rawHash]);
				setTimeout(() => {
					const el = document.getElementById(rawHash);
					if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
				}, 80);
				return;
			}
			setView('overview');
		};

		applyHash();
		window.addEventListener('hashchange', applyHash);
		return () => window.removeEventListener('hashchange', applyHash);
	}, [setView, hasTranslate]);

	useEffect(() => {
		if (loading) return;
		if (!hasTranslate) {
			clearNavItems();
			hide();
			return;
		}
		show();
		setNavItems([
			{ label: t('docs.translate.nav.backToCategories'), href: '/', icon: ArrowLeft, category: t('docs.translate.nav.categoryNavigation') },
			{ label: t('docs.api.common.nav.overviewAndAuth'), view: 'overview', icon: Globe, category: t('docs.translate.nav.categoryTranslateApi') },
			{ label: t('docs.api.common.nav.allEndpoints'), view: 'all', icon: Layers, category: t('docs.translate.nav.categoryEndpoints') },
			{ label: t('docs.translate.nav.languagesAndTier'), view: 'languages', icon: Globe, category: t('docs.translate.nav.categoryEndpoints') },
			{ label: t('docs.translate.nav.translateText'), view: 'translate', icon: Languages, category: t('docs.translate.nav.categoryEndpoints') },
		]);

		return () => clearNavItems();
	}, [setNavItems, show, hide, clearNavItems, t, hasTranslate, loading]);

	if (loading) return <Loading />;
	if (!hasTranslate) return <NotPermitted />;

	const activeView = view || 'overview';
	const isFiltering = searchQuery.trim().length > 0 || methodFilter !== 'ALL';
	const showEndpointSearchBar = activeView !== 'overview' || isFiltering;

	return (
		<div className="max-w-(--page-width) mx-auto py-8 px-4 sm:px-6 lg:px-8 w-full selection:bg-(--accent) selection:text-white">
			<motion.div initial={{ opacity: 1, y: 0 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-2 pb-6 mb-6 border-b border-(--border)/10">
				<div className="flex flex-wrap items-center gap-3">
					<h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-(--text)" style={{ fontFamily: 'var(--font-fredoka)' }}>
						{t('docs.translate.title')}
					</h1>
					<span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-(--accent)/15 text-(--accent) border border-(--accent)/30">translate.xernerx.com/api</span>
				</div>
				<p className="text-sm sm:text-base text-(--text-muted) leading-relaxed max-w-3xl">{t('docs.translate.description')}</p>
			</motion.div>

			{showEndpointSearchBar && (
				<div className="rounded-3xl border border-(--border)/10 bg-(--foreground)/30 backdrop-blur-md shadow-sm mb-8" style={{ padding: 'var(--ui-gap)' }}>
					<div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
						<div className="flex-1 min-w-0">
							<Input
								variant="search"
								shortcut={true}
								value={searchQuery}
								onChange={(e) => setSearchQuery(e.target.value)}
								placeholder={t('docs.api.common.searchEndpointsPlaceholder')}
							/>
						</div>

						<div className="flex flex-wrap items-center gap-1.5">
							{HTTP_METHODS.map((method) => {
								const isActive = methodFilter === method;
								return (
									<button
										key={method}
										type="button"
										onClick={() => setMethodFilter(method)}
										className={`px-3 py-1.5 rounded-2xl text-xs font-extrabold uppercase tracking-wider border transition-all cursor-pointer ${
											isActive
												? 'bg-(--accent) text-white border-(--accent) shadow-sm'
												: 'bg-(--background)/60 text-(--text-muted) border-(--border)/15 hover:text-(--text) hover:border-(--accent)/30'
										}`}
									>
										{method}
									</button>
								);
							})}

							{isFiltering && (
								<button
									type="button"
									onClick={() => {
										setSearchQuery('');
										setMethodFilter('ALL');
									}}
									className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-2xl text-xs font-bold bg-(--accent-red)/15 text-(--accent-red) border border-(--accent-red)/30 hover:bg-(--accent-red)/25 transition-colors cursor-pointer"
								>
									<X size={13} />
									<span>{t('docs.api.common.clearFilters')}</span>
								</button>
							)}
						</div>
					</div>
				</div>
			)}

			<div className="space-y-8">
				{isFiltering ? (
					<div className="space-y-6">
						<div className="flex items-center justify-between">
							<span className="text-xs font-bold uppercase tracking-wider text-(--text-muted)">{t('docs.api.common.filteringEndpoints')}</span>
						</div>
						<TranslateEndpoints searchQuery={searchQuery} methodFilter={methodFilter} activeGroup="all" />
					</div>
				) : activeView === 'overview' ? (
					<TranslateOverviewAndAuth onSelectView={(nextView) => setView(nextView)} />
				) : (
					<TranslateEndpoints searchQuery={searchQuery} methodFilter={methodFilter} activeGroup={activeView} />
				)}
			</div>
		</div>
	);
}
