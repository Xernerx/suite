/** @format */
'use client';

import { useRouter } from 'next/navigation';
import { usePanel } from '@/components/PanelContext';
import { PanelNodesView } from '@/components/PanelNodesView';

export default function PanelServersPage() {
	const router = useRouter();
	const { nodes, dataLoading, fetchAllData, setSelectedNodeFilter } = usePanel();

	return (
		<PanelNodesView
			nodes={nodes}
			loading={dataLoading}
			onRefresh={fetchAllData}
			onOpenAppsForNode={(nodeId) => {
				setSelectedNodeFilter(nodeId);
				router.push('/projects');
			}}
		/>
	);
}
