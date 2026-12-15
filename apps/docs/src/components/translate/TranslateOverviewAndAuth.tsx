/** @format */
'use client';

import { ArrowRight, Check, Copy, Crown, Globe, Key, Languages, Layers, ShieldCheck, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { useDictionary, useEnvironment } from '@xernerx/providers';

interface TranslateOverviewAndAuthProps {
	onSelectView?: (view: string) => void;
}

export function TranslateOverviewAndAuth({ onSelectView }: TranslateOverviewAndAuthProps) {
	const { t } = useDictionary();
	const { getEnvUrl } = useEnvironment();
	const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

	const baseUrls = [
		{
			id: 'prod',
			label: t('docs.translate.overview.productionEndpoint'),
			url: 'https://translate.xernerx.com',
			badge: t('docs.api.common.badgeRelease'),
			badgeClass: 'bg-(--accent-green)/15 text-(--accent-green) border-(--accent-green)/30',
		},
		{
			id: 'canary',
			label: t('docs.translate.overview.canaryEndpoint'),
			url: 'https://translate.canary.xernerx.com',
			badge: t('docs.api.common.badgeCanary'),
			badgeClass: 'bg-(--accent-orange)/15 text-(--accent-orange) border-(--accent-orange)/30',
		},
		{
			id: 'dev',
			label: t('docs.translate.overview.developmentEndpoint'),
			url: 'https://translate.dev.xernerx.com',
			badge: t('docs.api.common.badgeInternal'),
			badgeClass: 'bg-(--accent)/15 text-(--accent) border-(--accent)/30',
		},
	];

	const routeCards = [
		{
			id: 'languages',
			icon: Globe,
			method: 'GET',
			path: '/api',
			title: t('docs.translate.languages.title'),
			desc: t('docs.translate.languages.description'),
		},
		{
			id: 'translate',
			icon: Languages,
			method: 'POST',
			path: '/api',
			title: t('docs.translate.execute.title'),
			desc: t('docs.translate.execute.description'),
		},
	];

	const handleCopy = (url: string) => {
		navigator.clipboard.writeText(url);
		setCopiedUrl(url);
		setTimeout(() => setCopiedUrl(null), 1800);
	};

	return (
		<div className="flex flex-col" style={{ gap: 'calc(var(--ui-gap) * 1.5)' }}>
			{/* 1. Base URLs */}
			<section id="overview" className="rounded-3xl border border-(--border)/10 bg-(--foreground)/30 backdrop-blur-md shadow-sm scroll-mt-28" style={{ padding: 'var(--ui-gap)' }}>
				<div className="flex items-center gap-3 mb-4 pb-3 border-b border-(--border)/10">
					<div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-(--accent)/15 text-(--accent) border border-(--accent)/30">
						<Globe size={20} />
					</div>
					<div>
						<h2 className="text-xl font-bold text-(--text)" style={{ fontFamily: 'var(--font-fredoka)' }}>
							{t('docs.translate.overview.title')}
						</h2>
						<p className="text-xs text-(--text-muted)">{t('docs.api.common.rateLimitSummary')}</p>
					</div>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-3 gap-3">
					{baseUrls.map((env) => {
						const isCopied = copiedUrl === env.url;
						return (
							<div
								key={env.id}
								className="flex flex-col justify-between gap-3 p-4 rounded-2xl bg-(--background)/60 border border-(--border)/10 hover:border-(--accent)/30 transition-colors"
							>
								<div className="flex items-center justify-between gap-2">
									<span className="text-xs font-bold uppercase tracking-wider text-(--text-muted)">{env.label}</span>
									<span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${env.badgeClass}`}>{env.badge}</span>
								</div>
								<div className="flex items-center justify-between gap-2 pt-1">
									<code className="text-xs sm:text-sm font-mono font-bold text-(--text) truncate">{env.url}</code>
									<button
										type="button"
										onClick={() => handleCopy(env.url)}
										className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-medium bg-(--foreground)/60 hover:bg-(--accent)/15 text-(--text-muted) hover:text-(--accent) border border-(--border)/10 transition-colors cursor-pointer shrink-0"
									>
										{isCopied ? <Check size={12} className="text-(--accent-green)" /> : <Copy size={12} />}
										<span>{isCopied ? t('docs.api.common.copied') : t('docs.api.common.copyUrl')}</span>
									</button>
								</div>
							</div>
						);
					})}
				</div>
			</section>

			{/* 2. Authentication & Free vs Premium Tier Model */}
			<section id="authentication" className="rounded-3xl border border-(--border)/10 bg-(--foreground)/30 backdrop-blur-md shadow-sm scroll-mt-28" style={{ padding: 'var(--ui-gap)' }}>
				<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-(--border)/10">
					<div className="flex items-center gap-3">
						<div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-(--accent)/15 text-(--accent) border border-(--accent)/30">
							<Key size={20} />
						</div>
						<div>
							<h2 className="text-xl font-bold text-(--text)" style={{ fontFamily: 'var(--font-fredoka)' }}>
								{t('docs.api.common.auth')}
							</h2>
							<p className="text-xs text-(--text-muted)">
								{t('docs.translate.overview.authDesc1')}
								<code className="px-1.5 py-0.5 rounded-lg bg-(--background)/80 text-(--accent) font-mono font-semibold">Authorization: Bearer &lt;token&gt;</code>
								{t('docs.translate.overview.authDesc2')}
								<code className="px-1.5 py-0.5 rounded-lg bg-(--background)/80 text-(--accent) font-mono font-semibold">translate: true</code>
								{t('docs.translate.overview.authDesc3')}
							</p>
						</div>
					</div>
					<a
						href={getEnvUrl('https://account.xernerx.com/?tab=tokens')}
						target="_blank"
						rel="noopener noreferrer"
						className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold bg-(--accent)/15 hover:bg-(--accent) text-(--accent) hover:text-white border border-(--accent)/30 transition-colors shrink-0 self-start sm:self-auto"
					>
						<span>{t('docs.translate.overview.manageTokensButton')}</span>
						<ArrowRight size={13} />
					</a>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-3 gap-3">
					<div className="p-4 rounded-2xl bg-(--background)/50 border border-(--border)/10 flex flex-col gap-1.5">
						<div className="flex items-center gap-2 text-(--text)">
							<Sparkles size={15} className="text-(--accent)" />
							<span className="text-sm font-bold">{t('docs.translate.overview.freeTierTitle')}</span>
						</div>
						<p className="text-xs text-(--text-muted) leading-relaxed">{t('docs.translate.overview.freeTierDesc')}</p>
					</div>

					<div className="p-4 rounded-2xl bg-(--background)/50 border border-(--accent)/25 flex flex-col gap-1.5">
						<div className="flex items-center gap-2 text-(--text)">
							<Crown size={15} className="text-(--accent)" />
							<span className="text-sm font-bold">{t('docs.translate.overview.premiumTierTitle')}</span>
						</div>
						<p className="text-xs text-(--text-muted) leading-relaxed">{t('docs.translate.overview.premiumTierDesc')}</p>
					</div>

					<div className="p-4 rounded-2xl bg-(--background)/50 border border-(--border)/10 flex flex-col gap-1.5">
						<div className="flex items-center gap-2 text-(--text)">
							<ShieldCheck size={15} className="text-(--accent)" />
							<span className="text-sm font-bold">{t('docs.translate.overview.permissionCardTitle')}</span>
						</div>
						<p className="text-xs text-(--text-muted) leading-relaxed">{t('docs.translate.overview.permissionCardDesc')}</p>
					</div>
				</div>
			</section>

			{/* 3. Endpoint Quick Cards */}
			<section className="rounded-3xl border border-(--border)/10 bg-(--foreground)/30 backdrop-blur-md shadow-sm" style={{ padding: 'var(--ui-gap)' }}>
				<div className="flex items-center gap-3 mb-4 pb-3 border-b border-(--border)/10">
					<div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-(--accent)/15 text-(--accent) border border-(--accent)/30">
						<Layers size={20} />
					</div>
					<h2 className="text-xl font-bold text-(--text)" style={{ fontFamily: 'var(--font-fredoka)' }}>
						{t('docs.translate.overview.routesHeading')}
					</h2>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-2 gap-3">
					{routeCards.map((card) => {
						const Icon = card.icon;
						return (
							<button
								key={card.id}
								type="button"
								onClick={() => onSelectView?.(card.id)}
								className="group text-left p-4 rounded-2xl bg-(--background)/60 hover:bg-(--accent)/10 border border-(--border)/10 hover:border-(--accent)/35 transition-all cursor-pointer flex flex-col gap-2"
							>
								<div className="flex items-center justify-between gap-2">
									<div className="flex items-center gap-2">
										<Icon size={16} className="text-(--accent)" />
										<span className="text-sm font-bold text-(--text)">{card.title}</span>
									</div>
									<div className="flex items-center gap-1.5">
										<span className="px-2 py-0.5 rounded-lg text-[10px] font-mono font-bold bg-(--accent)/15 text-(--accent)">{card.method}</span>
										<code className="text-xs font-mono text-(--text-muted)">{card.path}</code>
										<ArrowRight size={13} className="text-(--text-muted) group-hover:text-(--accent) group-hover:translate-x-0.5 transition-all" />
									</div>
								</div>
								<p className="text-xs text-(--text-muted) leading-relaxed">{card.desc}</p>
							</button>
						);
					})}
				</div>
			</section>
		</div>
	);
}
