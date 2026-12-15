/** @format */
'use client';

import { Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { PanelAppsView } from '@/components/PanelAppsView';
import { usePanel } from '@/components/PanelContext';

function ProjectsDirectoryEntry() {
	const router = useRouter();
	const searchParams = useSearchParams();
	const { apps, nodes, dataLoading, fetchAllData, selectedNodeFilter, setSelectedNodeFilter, pendingInitialRepo, setPendingInitialRepo, setActiveAppId } = usePanel();

	const autoOpenCreate = searchParams.get('create') === '1';

	return (
		<PanelAppsView
			apps={apps}
			nodes={nodes}
			selectedNodeFilter={selectedNodeFilter}
			onNodeFilterChange={setSelectedNodeFilter}
			pendingInitialRepo={pendingInitialRepo}
			onClearPendingRepo={() => setPendingInitialRepo(null)}
			autoOpenCreate={autoOpenCreate}
			onClearAutoOpenCreate={() => router.replace('/projects')}
			loading={dataLoading}
			onRefresh={fetchAllData}
			onOpenApp={(slugOrId) => {
				const matched = apps.find((a) => a.slug === slugOrId || a.id === slugOrId);
				if (matched) setActiveAppId(matched.id);
				router.push(`/projects/${encodeURIComponent(slugOrId)}`);
			}}
		/>
	);
}

export default function PanelProjectsPage() {
	return (
		<Suspense fallback={null}>
			<ProjectsDirectoryEntry />
		</Suspense>
	);
}
