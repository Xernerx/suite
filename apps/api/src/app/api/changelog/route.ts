/** @format */

import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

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

export async function OPTIONS(request: Request) {
	return new NextResponse(null, { status: 200, headers: buildCorsHeaders(request) });
}

export async function GET(request: Request) {
	const corsHeaders = buildCorsHeaders(request);
	try {
		const url = new URL(request.url);
		const requestedVersion = url.searchParams.get('version');

		const filePath = path.join(process.cwd(), 'CHANGELOG.md');
		const content = fs.readFileSync(filePath, 'utf8');

		// Split file by version headers (e.g., # 0.2.27 or ## 0.2.27)
		const versionRegex = /^#{1,3}\s+(?:\[?v?([\d.-]+\w*)\]?|([\d.-]+\w*))/gm;
		const matches = [...content.matchAll(versionRegex)];

		const versions: string[] = [];
		const parsedSections: { version: string; content: string }[] = [];

		for (let i = 0; i < matches.length; i++) {
			const currentMatch = matches[i];
			const version = currentMatch[1] || currentMatch[2];
			versions.push(version);

			const startIndex = currentMatch.index!;
			const endIndex = i < matches.length - 1 ? matches[i + 1].index! : content.length;
			const sectionContent = content.slice(startIndex, endIndex).trim();

			parsedSections.push({ version, content: sectionContent });
		}

		if (parsedSections.length === 0 || requestedVersion === 'all') {
			return NextResponse.json(
				{
					versions: versions.length > 0 ? versions : ['latest'],
					selectedVersion: requestedVersion === 'all' ? 'all' : 'latest',
					content: content.trim(),
					fullContent: content.trim(),
				},
				{ headers: corsHeaders }
			);
		}

		if (requestedVersion) {
			const found = parsedSections.find((s) => s.version === requestedVersion);
			if (found) {
				return NextResponse.json(
					{
						versions,
						selectedVersion: found.version,
						content: found.content,
						fullContent: content.trim(),
					},
					{ headers: corsHeaders }
				);
			}
		}

		// Default to the latest version
		return NextResponse.json(
			{
				versions,
				selectedVersion: parsedSections[0].version,
				content: parsedSections[0].content,
				fullContent: content.trim(),
			},
			{ headers: corsHeaders }
		);
	} catch {
		return NextResponse.json({ error: 'Changelog not found' }, { status: 404, headers: corsHeaders });
	}
}
