/** @format */

import { NextResponse } from 'next/server';
import packageJson from '../../../../package.json';

function buildCorsHeaders(req?: Request): Record<string, string> {
	const origin = req?.headers.get('origin') || '';
	const requestedHeaders = req?.headers.get('access-control-request-headers') || 'Content-Type, Authorization, Accept';
	let reflectOrigin = false;
	if (origin) {
		try {
			const host = new URL(origin).hostname.toLowerCase();
			if (host === 'xernerx.com' || host.endsWith('.xernerx.com') || host === 'localhost' || host === '127.0.0.1') {
				reflectOrigin = true;
			}
		} catch {}
	}

	if (reflectOrigin) {
		return {
			'Access-Control-Allow-Origin': origin,
			'Access-Control-Allow-Credentials': 'true',
			'Access-Control-Allow-Methods': 'GET, OPTIONS',
			'Access-Control-Allow-Headers': requestedHeaders,
			Vary: 'Origin',
			'Cache-Control': 'no-store, max-age=0',
		};
	}

	return {
		'Access-Control-Allow-Origin': '*',
		'Access-Control-Allow-Methods': 'GET, OPTIONS',
		'Access-Control-Allow-Headers': requestedHeaders,
		'Cache-Control': 'no-store, max-age=0',
	};
}

export async function OPTIONS(req: Request) {
	return new NextResponse(null, { status: 200, headers: buildCorsHeaders(req) });
}

export async function GET(req: Request) {
	return NextResponse.json({ version: packageJson.version }, { headers: buildCorsHeaders(req) });
}
