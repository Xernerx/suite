/** @format */

import './globals.css';

import { Locale, database, dictionary, getThemeLayoutProps } from '@xernerx/lib/server';

import { AppLayout } from '@xernerx/components';
import type { Metadata, Viewport } from 'next';
import { PanelProvider } from '@/components/PanelContext';
import ReturnPage from '@/components/ReturnPage';
import { SessionProvider } from '@xernerx/providers';
import { auth, resolveSuiteEnvironment } from '@xernerx/lib';
import { cookies, headers } from 'next/headers';
import { getServerSession } from 'next-auth';

export const viewport: Viewport = {
	width: 'device-width',
	initialScale: 1,
	viewportFit: 'cover',
};

export const metadata: Metadata = {
	title: {
		default: 'Xernerx Panel | Multi-Server Docker Control Plane',
		template: 'Xernerx Panel | %s',
	},
	description: 'Official Xernerx Studios always-on multi-server Docker hosting panel for orchestrating VPS nodes, bot deployments, code workspaces, and terminals.',

	metadataBase: new URL('https://panel.xernerx.com'),

	openGraph: {
		title: {
			default: 'Xernerx Panel | Multi-Server Docker Control Plane',
			template: 'Xernerx Panel | %s',
		},
		description: 'Official Xernerx Studios always-on multi-server Docker hosting panel for orchestrating VPS nodes, bot deployments, code workspaces, and terminals.',
		url: 'https://panel.xernerx.com',
		siteName: 'Xernerx Panel',
		images: [
			{
				url: '/opengraph-image',
				width: 1200,
				height: 630,
				alt: 'Xernerx Panel — Multi-Server Docker Control Plane',
			},
		],
		type: 'website',
	},

	twitter: {
		card: 'summary_large_image',
		title: {
			default: 'Xernerx Panel | Multi-Server Docker Control Plane',
			template: 'Xernerx Panel | %s',
		},
		description: 'Official Xernerx Studios always-on multi-server Docker hosting panel for orchestrating VPS nodes, bot deployments, code workspaces, and terminals.',
		images: ['/opengraph-image'],
	},

	icons: {
		icon: '/logo.png',
		apple: '/logo.png',
	},

	alternates: {
		canonical: './',
	},
};

export default async function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	const session = await getServerSession(auth);

	const headersList = await headers();
	const host = headersList.get('x-forwarded-host') || headersList.get('host') || '';
	const initialEnv = resolveSuiteEnvironment(host);

	const cookieStore = await cookies();
	const locale = cookieStore.get('NEXT_LOCALE')?.value || 'en';
	const dict = await dictionary(locale as Locale);

	const themeProps = await getThemeLayoutProps();

	let isAuthorized = false;
	let dbError: string | null = null;

	if (session?.user) {
		try {
			const db = await database('xernerx');
			const userDoc = await (db.models.users as any).User.findOne({ id: (session.user as any)?.id });

			const userRoles = Array.isArray(userDoc?.roles) ? userDoc.roles : [];

			if (userRoles.length > 0) {
				const roleDocs = await (db.models.core as any).Role.find({ id: { $in: userRoles } }).lean();

				if (roleDocs.some((roleDoc: any) => roleDoc.permissions?.hosting === true || roleDoc.permissions?.access === true)) {
					isAuthorized = true;
				}
			}
		} catch (err: any) {
			dbError = `${err?.name || 'DatabaseError'}: ${err?.message || 'Failed to connect to database'}`;
		}
	}

	return (
		<html lang={locale} suppressHydrationWarning className={themeProps.className} style={themeProps.style}>
			<body style={themeProps.style} suppressHydrationWarning>
				<SessionProvider session={session}>
					<AppLayout dictionary={dict} initialEnvironment={initialEnv}>
						{session && (isAuthorized || dbError) ? <PanelProvider initialDbError={dbError}>{children}</PanelProvider> : <ReturnPage session={session} dbError={dbError} />}
					</AppLayout>
				</SessionProvider>
			</body>
		</html>
	);
}
