/** @format */
'use client';

import { useRouter } from 'next/navigation';
import { usePanel } from '@/components/PanelContext';
import { PanelGithubView } from '@/components/PanelGithubView';

export default function PanelRepositoriesPage() {
	const router = useRouter();
	const { githubState, dataLoading, fetchAllData, setPendingInitialRepo } = usePanel();

	return (
		<PanelGithubView
			github={githubState}
			loading={dataLoading}
			onRefresh={fetchAllData}
			onCreateAppFromRepo={(repo) => {
				setPendingInitialRepo(repo);
				router.push('/projects');
			}}
		/>
	);
}
