/** @format */
'use client';

import { useParams, useRouter } from 'next/navigation';
import { PanelAppWorkspace } from '@/components/PanelAppWorkspace';
import { usePanel } from '@/components/PanelContext';

export default function PanelProjectDetailPage() {
	const router = useRouter();
	const params = useParams<{ slug: string; tab?: string[] }>();
	const { nodes, fetchAllData, setActiveAppId } = usePanel();

	const rawSlug = typeof params?.slug === 'string' ? decodeURIComponent(params.slug) : '';
	const subTab = Array.isArray(params?.tab) ? params.tab[0] : undefined;
	const resolvedTab: 'console' | 'files' | 'settings' = subTab === 'files' ? 'files' : subTab === 'settings' ? 'settings' : 'console';

	return (
		<PanelAppWorkspace
			appId={rawSlug}
			nodes={nodes}
			initialTab={resolvedTab}
			onTabChange={(nextTab) => {
				const suffix = nextTab === 'console' ? '' : `/${nextTab}`;
				router.replace(`/projects/${encodeURIComponent(rawSlug)}${suffix}`);
			}}
			onBack={() => router.push('/projects')}
			onChanged={() => void fetchAllData()}
			onDeleted={() => {
				setActiveAppId('');
				void fetchAllData();
				router.push('/projects');
			}}
		/>
	);
}
