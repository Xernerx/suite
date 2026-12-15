/** @format */
'use client';

import { usePanel } from '@/components/PanelContext';
import { PanelSshKeysView } from '@/components/PanelSshKeysView';

export default function PanelSshKeysPage() {
	const { sshKeys, dataLoading, fetchAllData } = usePanel();

	return <PanelSshKeysView keys={sshKeys} loading={dataLoading} onRefresh={fetchAllData} />;
}
