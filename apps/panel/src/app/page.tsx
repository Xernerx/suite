/** @format */
'use client';

import { Suspense, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { PanelOverviewView } from '@/components/PanelOverviewView';

function OverviewEntry() {
	const router = useRouter();
	const searchParams = useSearchParams();

	useEffect(() => {
		const requestedApp = searchParams.get('app');
		const requestedView = searchParams.get('view');
		if (requestedApp) {
			router.replace(`/projects/${encodeURIComponent(requestedApp)}`);
			return;
		}
		if (requestedView === 'apps' || requestedView === 'projects') {
			router.replace('/projects');
		} else if (requestedView === 'nodes' || requestedView === 'servers') {
			router.replace('/servers');
		} else if (requestedView === 'github' || requestedView === 'repositories') {
			router.replace('/repositories');
		} else if (requestedView === 'ssh-keys') {
			router.replace('/ssh-keys');
		}
	}, [router, searchParams]);

	return <PanelOverviewView />;
}

export default function PanelHomePage() {
	return (
		<Suspense fallback={null}>
			<OverviewEntry />
		</Suspense>
	);
}
