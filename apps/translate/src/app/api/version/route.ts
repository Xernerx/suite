/** @format */

import { NextResponse } from 'next/server';
import packageJson from '../../../../package.json';

const CORS_HEADERS = {
	'Access-Control-Allow-Origin': '*',
	'Access-Control-Allow-Methods': 'GET, OPTIONS',
	'Cache-Control': 'no-store, max-age=0',
};

export async function GET() {
	return NextResponse.json({ version: packageJson.version }, { headers: CORS_HEADERS });
}

export async function OPTIONS() {
	return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}
