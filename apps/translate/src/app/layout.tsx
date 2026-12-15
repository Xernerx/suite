/** @format */

import './globals.css';

import { Locale, dictionary, getThemeLayoutProps } from '@xernerx/lib/server';

import { AppLayout } from '@xernerx/components';
import type { Metadata, Viewport } from 'next';
import { PermissionProvider, SessionProvider } from '@xernerx/providers';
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
		default: 'Xernerx Translate | Localization & Translation Workspace',
		template: 'Xernerx Translate | %s',
	},
	description: 'Official Xernerx Studios translation and localization workspace.',

	metadataBase: new URL('https://translate.xernerx.com'),

	openGraph: {
		title: {
			default: 'Xernerx Translate | Localization & Translation Workspace',
			template: 'Xernerx Translate | %s',
		},
		description: 'Official Xernerx Studios translation and localization workspace.',
		url: 'https://translate.xernerx.com',
		siteName: 'Xernerx Translate',
		images: [
			{
				url: '/banner.png',
				width: 1200,
				height: 630,
				alt: 'Xernerx Translate',
			},
		],
		type: 'website',
	},

	twitter: {
		card: 'summary_large_image',
		site: '@XernerxStudios',
		creator: '@XernerxStudios',
		title: {
			default: 'Xernerx Translate | Localization & Translation Workspace',
			template: 'Xernerx Translate | %s',
		},
		description: 'Official Xernerx Studios translation and localization workspace.',
		images: ['/banner.png'],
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

	const [cookieStore, headersList] = await Promise.all([cookies(), headers()]);
	const initialEnv = resolveSuiteEnvironment(headersList.get('x-forwarded-host') || headersList.get('host'));
	const locale = cookieStore.get('NEXT_LOCALE')?.value || headersList.get('x-locale') || 'en';
	const dict = await dictionary(locale as Locale);

	const themeProps = await getThemeLayoutProps();

	return (
		<html lang={locale} suppressHydrationWarning className={themeProps.className} style={themeProps.style}>
			<body style={themeProps.style} suppressHydrationWarning>
				<SessionProvider session={session}>
					<AppLayout dictionary={dict} initialEnvironment={initialEnv}>
						<PermissionProvider>{children}</PermissionProvider>
					</AppLayout>
				</SessionProvider>
			</body>
		</html>
	);
}
