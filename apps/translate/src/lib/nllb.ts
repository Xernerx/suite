/** @format */

import { resolveLanguageFromFlores, type TranslateLanguage } from './languages';

const DEFAULT_NLLB_URL = 'https://translate-nllb.8tlqeq.easypanel.host';
const MAX_NLLB_CHUNK_CHARS = 480;
const NLLB_CHUNK_CONCURRENCY = 3;

export function getNllbBaseUrl(): string {
	const raw = process.env.NLLB_URL || DEFAULT_NLLB_URL;
	return raw.trim().replace(/\/+$/, '');
}

let cachedNllbHealth: { healthy: boolean; expiresAt: number } | null = null;

export async function checkNllbHealth(forceRefresh = false): Promise<boolean> {
	const now = Date.now();
	if (!forceRefresh && cachedNllbHealth && now < cachedNllbHealth.expiresAt) {
		return cachedNllbHealth.healthy;
	}

	const baseUrl = getNllbBaseUrl();
	try {
		const res = await fetch(`${baseUrl}/api/health`, {
			method: 'GET',
			headers: { Accept: 'application/json' },
			cache: 'no-store',
			signal: AbortSignal.timeout(4000),
		});
		const healthy = res.ok;
		cachedNllbHealth = {
			healthy,
			expiresAt: now + (healthy ? 5 * 60 * 1000 : 20 * 1000),
		};
		return healthy;
	} catch {
		cachedNllbHealth = {
			healthy: false,
			expiresAt: now + 20 * 1000,
		};
		return false;
	}
}

export interface NllbDetectionResult {
	code: string;
	floresCode: string;
	confidence: number;
	entry: TranslateLanguage | null;
}

export async function detectNllbLanguage(sampleText: string, availableLanguages: TranslateLanguage[]): Promise<NllbDetectionResult | null> {
	const cleanSample = sampleText.replace(/\s+/g, ' ').trim().slice(0, 40);
	if (!cleanSample) return null;

	const baseUrl = getNllbBaseUrl();
	try {
		const url = `${baseUrl}/api/v4/language?text=${encodeURIComponent(cleanSample)}&fast-model-confidence-threshold=1.1`;
		const res = await fetch(url, {
			method: 'GET',
			headers: { Accept: 'application/json' },
			cache: 'no-store',
			signal: AbortSignal.timeout(4500),
		});
		if (!res.ok) return null;

		const data: any = await res.json();
		if (!data || typeof data.language !== 'string') return null;

		const floresCode = data.language.trim();
		const entry = resolveLanguageFromFlores(floresCode, availableLanguages);
		const rawConf = typeof data.confidence === 'number' ? data.confidence : 0.85;
		const confidence = Math.max(1, Math.min(100, Math.round(rawConf <= 1 ? rawConf * 100 : rawConf)));

		return {
			code: entry?.code || floresCode,
			floresCode,
			confidence,
			entry,
		};
	} catch {
		return null;
	}
}

function splitParagraphIntoChunks(paragraph: string, maxChars = MAX_NLLB_CHUNK_CHARS): string[] {
	if (paragraph.length <= maxChars) return [paragraph];

	// Split at sentence-ending punctuation while keeping punctuation attached
	const sentences = paragraph.split(/(?<=[.!?。！？؛;])\s+/);
	const chunks: string[] = [];
	let current = '';

	for (const sentence of sentences) {
		if (!sentence) continue;
		if (sentence.length > maxChars) {
			if (current) {
				chunks.push(current);
				current = '';
			}
			// Hard-wrap ultra-long unpunctuated runs along word boundaries
			const words = sentence.split(/(\s+)/);
			let wordBuf = '';
			for (const part of words) {
				if (wordBuf.length + part.length > maxChars && wordBuf.trim()) {
					chunks.push(wordBuf);
					wordBuf = part.trimStart();
				} else {
					wordBuf += part;
				}
			}
			if (wordBuf) {
				for (let idx = 0; idx < wordBuf.length; idx += maxChars) {
					chunks.push(wordBuf.slice(idx, idx + maxChars));
				}
			}
			continue;
		}

		const candidate = current ? `${current} ${sentence}` : sentence;
		if (candidate.length <= maxChars) {
			current = candidate;
		} else {
			if (current) chunks.push(current);
			current = sentence;
		}
	}

	if (current) chunks.push(current);
	return chunks;
}

async function translateSingleNllbChunk(chunk: string, sourceFlores: string, targetFlores: string): Promise<string> {
	const trimmed = chunk.trim();
	if (!trimmed) return chunk;

	const leadingSpace = chunk.match(/^\s*/)?.[0] || '';
	const trailingSpace = chunk.match(/\s*$/)?.[0] || '';
	const baseUrl = getNllbBaseUrl();

	const url = `${baseUrl}/api/v4/translator?text=${encodeURIComponent(trimmed)}&source=${encodeURIComponent(sourceFlores)}&target=${encodeURIComponent(targetFlores)}`;
	const res = await fetch(url, {
		method: 'GET',
		headers: { Accept: 'application/json' },
		cache: 'no-store',
		signal: AbortSignal.timeout(25000),
	});

	if (!res.ok) {
		const errJson: any = await res.json().catch(() => null);
		const detail = errJson?.detail || errJson?.error || `NLLB-200 engine returned HTTP ${res.status}`;
		throw new Error(String(detail));
	}

	const data: any = await res.json();
	const resultText = typeof data?.result === 'string' ? data.result : '';
	return `${leadingSpace}${resultText}${trailingSpace}`;
}

async function mapWithConcurrency<T, R>(items: T[], concurrency: number, worker: (item: T, index: number) => Promise<R>): Promise<R[]> {
	const results = new Array<R>(items.length);
	let cursor = 0;

	async function runLane() {
		while (cursor < items.length) {
			const idx = cursor++;
			results[idx] = await worker(items[idx], idx);
		}
	}

	const lanes = Array.from({ length: Math.min(concurrency, items.length) }, () => runLane());
	await Promise.all(lanes);
	return results;
}

export async function translateStringViaNllb(rawText: string, sourceFlores: string, targetFlores: string): Promise<string> {
	if (!rawText.trim()) return rawText;
	if (sourceFlores === targetFlores) return rawText;

	const lines = rawText.split('\n');
	const lineChunkCounts: number[] = [];
	const flatChunks: string[] = [];

	for (const line of lines) {
		if (!line.trim()) {
			lineChunkCounts.push(1);
			flatChunks.push(line);
			continue;
		}
		const chunks = splitParagraphIntoChunks(line, MAX_NLLB_CHUNK_CHARS);
		lineChunkCounts.push(chunks.length);
		flatChunks.push(...chunks);
	}

	const translatedFlat = await mapWithConcurrency(flatChunks, NLLB_CHUNK_CONCURRENCY, (chunk) => translateSingleNllbChunk(chunk, sourceFlores, targetFlores));

	const rebuiltLines: string[] = [];
	let offset = 0;
	for (const count of lineChunkCounts) {
		const slice = translatedFlat.slice(offset, offset + count);
		offset += count;
		rebuiltLines.push(count === 1 ? slice[0] : slice.map((s) => s.trim()).join(' '));
	}

	return rebuiltLines.join('\n');
}

export async function executeNllbBatchOrSingle(text: string | string[], sourceFlores: string, targetFlores: string): Promise<string | string[]> {
	if (Array.isArray(text)) {
		return mapWithConcurrency(text, NLLB_CHUNK_CONCURRENCY, (item) => translateStringViaNllb(item, sourceFlores, targetFlores));
	}
	return translateStringViaNllb(text, sourceFlores, targetFlores);
}
