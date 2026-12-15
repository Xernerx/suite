/** @format */

import NextAuth from 'next-auth/next';
import { AuthOptions } from 'next-auth';

import { authRouteOptions } from '@xernerx/lib';

const handler = NextAuth(authRouteOptions as AuthOptions);

export { handler as GET, handler as POST };
