/** @format */
'use client';

export function PanelSkeleton() {
	return (
		<div
			className="flex flex-col flex-1 w-full max-w-(--page-width) mx-auto min-h-[calc(100dvh-50px-env(safe-area-inset-top,0px)-env(safe-area-inset-bottom,0px))]"
			style={{ padding: 'var(--ui-gap)', gap: 'var(--ui-gap)' }}
		>
			<div className="flex flex-wrap items-center justify-between rounded-3xl border border-(--border)/10 bg-(--foreground)/30 backdrop-blur-md animate-pulse px-5 py-4 gap-3 shrink-0">
				<div className="flex items-center gap-3">
					<div className="h-10 w-10 rounded-2xl bg-(--background)/60" />
					<div className="flex flex-col gap-1.5">
						<div className="h-5 w-44 rounded-xl bg-(--background)/60" />
						<div className="h-3.5 w-64 rounded-xl bg-(--background)/40" />
					</div>
				</div>
				<div className="flex items-center gap-2">
					<div className="h-10 w-32 rounded-2xl bg-(--background)/50" />
					<div className="h-10 w-28 rounded-2xl bg-(--background)/50" />
				</div>
			</div>

			<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
				{[0, 1, 2].map((idx) => (
					<div key={idx} className="h-52 rounded-3xl border border-(--border)/10 bg-(--foreground)/30 backdrop-blur-md animate-pulse p-5 flex flex-col justify-between">
						<div className="flex items-center justify-between">
							<div className="h-6 w-32 rounded-xl bg-(--background)/60" />
							<div className="h-5 w-16 rounded-full bg-(--background)/50" />
						</div>
						<div className="flex flex-col gap-2">
							<div className="h-3 w-full rounded-full bg-(--background)/50" />
							<div className="h-3 w-4/5 rounded-full bg-(--background)/50" />
							<div className="h-3 w-3/5 rounded-full bg-(--background)/50" />
						</div>
					</div>
				))}
			</div>
		</div>
	);
}
