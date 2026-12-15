/** @format */

import { TIER_LIMITS, type TranslateTier } from './access';
import { buildUnifiedLanguageCatalog, enrichLanguageMeta, FALLBACK_LANGUAGES, resolveLanguageEntry, type TranslateEngineId, type TranslateLanguage } from './languages';
import { checkNllbHealth, detectNllbLanguage, executeNllbBatchOrSingle } from './nllb';

const DEFAULT_LIBRETRANSLATE_URL = 'https://translate-libretranslate.8tlqeq.easypanel.host';

export function getLibreTranslateBaseUrl(): string {
	const raw = process.env.LIBRETRANSLATE_URL || process.env.TRANSLATE_ENGINE_URL || DEFAULT_LIBRETRANSLATE_URL;
	return raw.trim().replace(/\/+$/, '');
}

function getLibreTranslateApiKey(): string | undefined {
	const key = (process.env.LIBRETRANSLATE_API_KEY || '').trim();
	return key.length > 0 ? key : undefined;
}

export class TranslateEngineError extends Error {
	status: number;
	code: string;

	constructor(message: string, status = 500, code = 'ENGINE_ERROR') {
		super(message);
		this.name = 'TranslateEngineError';
		this.status = status;
		this.code = code;
	}
}

interface CachedLanguagesEntry {
	languages: TranslateLanguage[];
	engineReady: boolean;
	warmingUp: boolean;
	nllbReady: boolean;
	expiresAt: number;
}

let cachedLanguages: CachedLanguagesEntry | null = null;

export async function fetchEngineLanguages(forceRefresh = false): Promise<{
	languages: TranslateLanguage[];
	engineReady: boolean;
	warmingUp: boolean;
	nllbReady: boolean;
}> {
	const now = Date.now();
	if (!forceRefresh && cachedLanguages && now < cachedLanguages.expiresAt) {
		return {
			languages: cachedLanguages.languages,
			engineReady: cachedLanguages.engineReady,
			warmingUp: cachedLanguages.warmingUp,
			nllbReady: cachedLanguages.nllbReady,
		};
	}

	const baseUrl = getLibreTranslateBaseUrl();
	const [libreOutcome, nllbHealthy] = await Promise.all([
		fetch(`${baseUrl}/languages`, {
			method: 'GET',
			headers: { Accept: 'application/json' },
			cache: 'no-store',
			signal: AbortSignal.timeout(6000),
		})
			.then(async (res) => {
				if (!res.ok) throw new Error(`HTTP ${res.status}`);
				const data = await res.json();
				if (!Array.isArray(data) || data.length === 0) throw new Error('Empty languages list');
				return data
					.filter((item: any) => item && typeof item.code === 'string')
					.map((item: any) => enrichLanguageMeta(item.code, item.name, Array.isArray(item.targets) ? item.targets : undefined));
			})
			.catch(() => null),
		checkNllbHealth(forceRefresh),
	]);

	if (libreOutcome) {
		const unified = buildUnifiedLanguageCatalog(libreOutcome, true);
		cachedLanguages = {
			languages: unified,
			engineReady: true,
			warmingUp: false,
			nllbReady: nllbHealthy,
			expiresAt: now + 5 * 60 * 1000,
		};
		return { languages: unified, engineReady: true, warmingUp: false, nllbReady: nllbHealthy };
	}

	cachedLanguages = {
		languages: FALLBACK_LANGUAGES,
		engineReady: nllbHealthy,
		warmingUp: !nllbHealthy,
		nllbReady: nllbHealthy,
		expiresAt: now + 15 * 1000,
	};
	return { languages: FALLBACK_LANGUAGES, engineReady: nllbHealthy, warmingUp: !nllbHealthy, nllbReady: nllbHealthy };
}

export interface TranslateExecutionInput {
	text: string | string[];
	source?: string;
	target: string;
	format?: 'text' | 'html';
	alternatives?: number;
	tier: TranslateTier;
}

export interface TranslateExecutionResult {
	translatedText: string | string[];
	alternatives: string[];
	detectedLanguage: { code: string; confidence: number } | null;
	source: string;
	target: string;
	format: 'text' | 'html';
	characterCount: number;
	tier: TranslateTier;
	engine: TranslateEngineId;
	latencyMs: number;
}

async function callPrimaryLibreTranslate(params: { text: string | string[]; sourceCode: string; targetCode: string; format: 'text' | 'html'; alternatives: number }): Promise<{
	translatedText: string | string[];
	alternatives: string[];
	detectedLanguage: { code: string; confidence: number } | null;
}> {
	const baseUrl = getLibreTranslateBaseUrl();
	const apiKey = getLibreTranslateApiKey();

	const res = await fetch(`${baseUrl}/translate`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
			Accept: 'application/json',
		},
		body: JSON.stringify({
			q: params.text,
			source: params.sourceCode,
			target: params.targetCode,
			format: params.format,
			...(params.alternatives > 0 ? { alternatives: params.alternatives } : {}),
			...(apiKey ? { api_key: apiKey } : {}),
		}),
		cache: 'no-store',
		signal: AbortSignal.timeout(25000),
	});

	if (!res.ok) {
		const errJson: any = await res.json().catch(() => null);
		const upstreamMsg = errJson?.error ? String(errJson.error) : `Primary translation engine returned HTTP ${res.status}`;
		throw new TranslateEngineError(upstreamMsg, res.status >= 400 && res.status < 500 ? 400 : 502, 'UPSTREAM_TRANSLATE_ERROR');
	}

	const data: any = await res.json();
	const rawDetected = Array.isArray(data?.detectedLanguage) ? data.detectedLanguage[0] : data?.detectedLanguage;
	const detectedLanguage =
		rawDetected && typeof rawDetected.language === 'string'
			? {
					code: String(rawDetected.language),
					confidence: typeof rawDetected.confidence === 'number' ? Math.round(rawDetected.confidence) : 100,
				}
			: params.sourceCode !== 'auto'
				? { code: params.sourceCode, confidence: 100 }
				: null;

	const alternatives: string[] = Array.isArray(data?.alternatives) ? data.alternatives.filter((item: unknown): item is string => typeof item === 'string' && item.trim().length > 0) : [];

	return {
		translatedText: data?.translatedText ?? (Array.isArray(params.text) ? [] : ''),
		alternatives,
		detectedLanguage,
	};
}

export async function executeLibreTranslate(input: TranslateExecutionInput): Promise<TranslateExecutionResult> {
	const startedAt = performance.now();
	const limits = TIER_LIMITS[input.tier];

	const isBatch = Array.isArray(input.text);
	if (Array.isArray(input.text)) {
		if (input.text.length === 0) {
			throw new TranslateEngineError('Batch "text" array cannot be empty.', 400, 'EMPTY_TEXT');
		}
		if (input.text.length > limits.maxBatchItems) {
			throw new TranslateEngineError(`Batch size (${input.text.length}) exceeds the ${input.tier} tier maximum of ${limits.maxBatchItems} strings per request.`, 413, 'BATCH_LIMIT_EXCEEDED');
		}
		if (input.text.some((entry: unknown) => typeof entry !== 'string')) {
			throw new TranslateEngineError('Every entry in batch "text" array must be a string.', 400, 'INVALID_BATCH_ITEM');
		}
	} else if (typeof input.text === 'string') {
		if (!input.text.trim()) {
			throw new TranslateEngineError('Field "text" cannot be empty.', 400, 'EMPTY_TEXT');
		}
	} else {
		throw new TranslateEngineError('Field "text" must be a string or an array of strings.', 400, 'INVALID_TEXT');
	}

	const characterCount = isBatch ? (input.text as string[]).reduce((sum, s) => sum + s.length, 0) : (input.text as string).length;
	if (characterCount > limits.maxCharacters) {
		throw new TranslateEngineError(
			`Character count (${characterCount.toLocaleString()}) exceeds the ${input.tier} tier maximum of ${limits.maxCharacters.toLocaleString()} characters per request.`,
			413,
			'CHARACTER_LIMIT_EXCEEDED'
		);
	}

	const { languages, nllbReady } = await fetchEngineLanguages();

	const rawSourceTrimmed = typeof input.source === 'string' ? input.source.trim().toLowerCase() : '';
	const isAutoSource = !rawSourceTrimmed || rawSourceTrimmed === 'auto' || rawSourceTrimmed === 'detect';
	const explicitSourceEntry = isAutoSource ? null : resolveLanguageEntry(input.source, languages);

	if (!isAutoSource && !explicitSourceEntry) {
		throw new TranslateEngineError(`Unsupported source language "${input.source}".`, 400, 'UNSUPPORTED_SOURCE_LANGUAGE');
	}

	const targetEntry = resolveLanguageEntry(input.target, languages);
	if (!targetEntry) {
		throw new TranslateEngineError(`Unsupported target language "${input.target}".`, 400, 'UNSUPPORTED_TARGET_LANGUAGE');
	}

	const resolvedFormat: 'text' | 'html' = limits.allowHtmlFormat && input.format === 'html' ? 'html' : 'text';
	const requestedAlternatives = typeof input.alternatives === 'number' && Number.isFinite(input.alternatives) ? Math.floor(input.alternatives) : 0;
	const resolvedAlternatives = !isBatch && limits.maxAlternatives > 0 ? Math.min(limits.maxAlternatives, Math.max(0, requestedAlternatives)) : 0;

	if (explicitSourceEntry && explicitSourceEntry.code === targetEntry.code) {
		return {
			translatedText: input.text,
			alternatives: [],
			detectedLanguage: { code: explicitSourceEntry.code, confidence: 100 },
			source: explicitSourceEntry.code,
			target: targetEntry.code,
			format: resolvedFormat,
			characterCount,
			tier: input.tier,
			engine: explicitSourceEntry.engine || 'libretranslate',
			latencyMs: Math.max(1, Math.round(performance.now() - startedAt)),
		};
	}

	const sampleString = isBatch ? (input.text as string[]).find((s) => s.trim().length > 0) || '' : (input.text as string);

	let nllbDetected = null;
	if (isAutoSource && (targetEntry.engine === 'nllb' || nllbReady)) {
		nllbDetected = await detectNllbLanguage(sampleString, languages);
	}

	const effectiveSourceEntry = explicitSourceEntry || nllbDetected?.entry || null;
	const requiresNllb = targetEntry.engine === 'nllb' || explicitSourceEntry?.engine === 'nllb' || (isAutoSource && Boolean(nllbDetected?.entry && nllbDetected.entry.engine === 'nllb'));

	// PATH A: Primary LibreTranslate (all 50 core languages, with automatic failover to NLLB-200)
	if (!requiresNllb) {
		try {
			const libreRes = await callPrimaryLibreTranslate({
				text: input.text,
				sourceCode: explicitSourceEntry ? explicitSourceEntry.code : 'auto',
				targetCode: targetEntry.code,
				format: resolvedFormat,
				alternatives: resolvedAlternatives,
			});

			return {
				translatedText: libreRes.translatedText,
				alternatives: libreRes.alternatives,
				detectedLanguage: libreRes.detectedLanguage,
				source: libreRes.detectedLanguage?.code || explicitSourceEntry?.code || 'auto',
				target: targetEntry.code,
				format: resolvedFormat,
				characterCount,
				tier: input.tier,
				engine: 'libretranslate',
				latencyMs: Math.max(1, Math.round(performance.now() - startedAt)),
			};
		} catch (primaryErr) {
			const fallbackSourceFlores = effectiveSourceEntry?.floresCode || nllbDetected?.floresCode || 'eng_Latn';
			if (!targetEntry.floresCode) {
				throw primaryErr;
			}
			try {
				const nllbTranslated = await executeNllbBatchOrSingle(input.text, fallbackSourceFlores, targetEntry.floresCode);
				return {
					translatedText: nllbTranslated,
					alternatives: [],
					detectedLanguage: nllbDetected
						? { code: nllbDetected.code, confidence: nllbDetected.confidence }
						: effectiveSourceEntry
							? { code: effectiveSourceEntry.code, confidence: 100 }
							: null,
					source: nllbDetected?.code || effectiveSourceEntry?.code || 'en',
					target: targetEntry.code,
					format: 'text',
					characterCount,
					tier: input.tier,
					engine: 'nllb',
					latencyMs: Math.max(1, Math.round(performance.now() - startedAt)),
				};
			} catch {
				throw primaryErr;
			}
		}
	}

	// PATH B: Secondary NLLB-200 (152 extended languages + cross-engine pairs)
	const sourceFlores = explicitSourceEntry?.floresCode || nllbDetected?.floresCode || 'eng_Latn';
	const targetFlores = targetEntry.floresCode;
	if (!targetFlores) {
		throw new TranslateEngineError(`Target language "${targetEntry.name}" is missing a FLORES-200 mapping.`, 400, 'UNSUPPORTED_TARGET_LANGUAGE');
	}

	if (sourceFlores === targetFlores) {
		const resolvedSourceCode = explicitSourceEntry?.code || nllbDetected?.code || targetEntry.code;
		return {
			translatedText: input.text,
			alternatives: [],
			detectedLanguage: { code: resolvedSourceCode, confidence: nllbDetected?.confidence ?? 100 },
			source: resolvedSourceCode,
			target: targetEntry.code,
			format: 'text',
			characterCount,
			tier: input.tier,
			engine: 'nllb',
			latencyMs: Math.max(1, Math.round(performance.now() - startedAt)),
		};
	}

	try {
		const translatedText = await executeNllbBatchOrSingle(input.text, sourceFlores, targetFlores);
		const detected = isAutoSource
			? {
					code: nllbDetected?.code || 'en',
					confidence: nllbDetected?.confidence ?? 85,
				}
			: {
					code: explicitSourceEntry!.code,
					confidence: 100,
				};

		return {
			translatedText,
			alternatives: [],
			detectedLanguage: detected,
			source: detected.code,
			target: targetEntry.code,
			format: 'text',
			characterCount,
			tier: input.tier,
			engine: 'nllb',
			latencyMs: Math.max(1, Math.round(performance.now() - startedAt)),
		};
	} catch (err) {
		throw new TranslateEngineError(`Secondary NLLB-200 translation failed: ${(err as Error)?.message || 'Engine unavailable'}`, 502, 'NLLB_UPSTREAM_ERROR');
	}
}
