/** @format */

import { LIBRE_TO_FLORES_MAP, NLLB_EXTENDED_LANGUAGES } from './nllbCatalog';

export type TranslateEngineId = 'libretranslate' | 'nllb';

export interface TranslateLanguage {
	code: string;
	name: string;
	nativeName: string;
	flagCode: string;
	engine?: TranslateEngineId;
	floresCode?: string;
	targets?: string[];
}

interface StaticLanguageMeta {
	canonicalCode?: string;
	name: string;
	nativeName: string;
	flagCode: string;
}

const LANGUAGE_META_MAP: Record<string, StaticLanguageMeta> = {
	ar: { name: 'Arabic', nativeName: 'العربية', flagCode: 'sa' },
	az: { name: 'Azerbaijani', nativeName: 'Azərbaycan', flagCode: 'az' },
	bg: { name: 'Bulgarian', nativeName: 'Български', flagCode: 'bg' },
	bn: { name: 'Bengali', nativeName: 'বাংলা', flagCode: 'bd' },
	ca: { name: 'Catalan', nativeName: 'Català', flagCode: 'es' },
	cs: { name: 'Czech', nativeName: 'Čeština', flagCode: 'cz' },
	da: { name: 'Danish', nativeName: 'Dansk', flagCode: 'dk' },
	de: { name: 'German', nativeName: 'Deutsch', flagCode: 'de' },
	el: { name: 'Greek', nativeName: 'Ελληνικά', flagCode: 'gr' },
	en: { name: 'English', nativeName: 'English', flagCode: 'gb' },
	eo: { name: 'Esperanto', nativeName: 'Esperanto', flagCode: 'eu' },
	es: { name: 'Spanish', nativeName: 'Español', flagCode: 'es' },
	et: { name: 'Estonian', nativeName: 'Eesti', flagCode: 'ee' },
	eu: { name: 'Basque', nativeName: 'Euskara', flagCode: 'es' },
	fa: { name: 'Persian', nativeName: 'فارسی', flagCode: 'ir' },
	fi: { name: 'Finnish', nativeName: 'Suomi', flagCode: 'fi' },
	fr: { name: 'French', nativeName: 'Français', flagCode: 'fr' },
	ga: { name: 'Irish', nativeName: 'Gaeilge', flagCode: 'ie' },
	gl: { name: 'Galician', nativeName: 'Galego', flagCode: 'es' },
	he: { name: 'Hebrew', nativeName: 'עברית', flagCode: 'il' },
	hi: { name: 'Hindi', nativeName: 'हिन्दी', flagCode: 'in' },
	hu: { name: 'Hungarian', nativeName: 'Magyar', flagCode: 'hu' },
	id: { name: 'Indonesian', nativeName: 'Bahasa Indonesia', flagCode: 'id' },
	it: { name: 'Italian', nativeName: 'Italiano', flagCode: 'it' },
	ja: { name: 'Japanese', nativeName: '日本語', flagCode: 'jp' },
	ko: { name: 'Korean', nativeName: '한국어', flagCode: 'kr' },
	ky: { name: 'Kyrgyz', nativeName: 'Кыргызча', flagCode: 'kg' },
	lt: { name: 'Lithuanian', nativeName: 'Lietuvių', flagCode: 'lt' },
	lv: { name: 'Latvian', nativeName: 'Latviešu', flagCode: 'lv' },
	ms: { name: 'Malay', nativeName: 'Bahasa Melayu', flagCode: 'my' },
	nb: { name: 'Norwegian (Bokmål)', nativeName: 'Norsk Bokmål', flagCode: 'no' },
	nl: { name: 'Dutch', nativeName: 'Nederlands', flagCode: 'nl' },
	pl: { name: 'Polish', nativeName: 'Polski', flagCode: 'pl' },
	pt: { name: 'Portuguese', nativeName: 'Português', flagCode: 'pt' },
	'pt-br': { canonicalCode: 'pt-BR', name: 'Portuguese (Brazil)', nativeName: 'Português (Brasil)', flagCode: 'br' },
	ro: { name: 'Romanian', nativeName: 'Română', flagCode: 'ro' },
	ru: { name: 'Russian', nativeName: 'Русский', flagCode: 'ru' },
	sk: { name: 'Slovak', nativeName: 'Slovenčina', flagCode: 'sk' },
	sl: { name: 'Slovenian', nativeName: 'Slovenščina', flagCode: 'si' },
	sq: { name: 'Albanian', nativeName: 'Shqip', flagCode: 'al' },
	sv: { name: 'Swedish', nativeName: 'Svenska', flagCode: 'se' },
	sw: { name: 'Swahili', nativeName: 'Kiswahili', flagCode: 'ke' },
	th: { name: 'Thai', nativeName: 'ไทย', flagCode: 'th' },
	tl: { name: 'Tagalog', nativeName: 'Tagalog', flagCode: 'ph' },
	tr: { name: 'Turkish', nativeName: 'Türkçe', flagCode: 'tr' },
	uk: { name: 'Ukrainian', nativeName: 'Українська', flagCode: 'ua' },
	ur: { name: 'Urdu', nativeName: 'اردو', flagCode: 'pk' },
	vi: { name: 'Vietnamese', nativeName: 'Tiếng Việt', flagCode: 'vn' },
	'zh-hans': { canonicalCode: 'zh-Hans', name: 'Chinese (Simplified)', nativeName: '简体中文', flagCode: 'cn' },
	'zh-hant': { canonicalCode: 'zh-Hant', name: 'Chinese (Traditional)', nativeName: '繁體中文', flagCode: 'tw' },
};

const ALIAS_CODE_MAP: Record<string, string> = {
	'en-gb': 'en',
	'en-us': 'en',
	no: 'nb',
	'nb-no': 'nb',
	pb: 'pt-br',
	'pt-pt': 'pt',
	zh: 'zh-hans',
	'zh-cn': 'zh-hans',
	zt: 'zh-hant',
	'zh-tw': 'zh-hant',
	fil: 'tl',
	iw: 'he',
	in: 'id',
	ji: 'yi',
};

export function enrichLanguageMeta(code: string, fallbackName?: string, targets?: string[]): TranslateLanguage {
	const preservedCode = code.trim();
	const lookupKey = preservedCode.toLowerCase();
	const meta = LANGUAGE_META_MAP[lookupKey];
	const floresCode = LIBRE_TO_FLORES_MAP[lookupKey];
	return {
		code: preservedCode,
		name: meta?.name || fallbackName?.trim() || preservedCode.toUpperCase(),
		nativeName: meta?.nativeName || fallbackName?.trim() || preservedCode.toUpperCase(),
		flagCode: meta?.flagCode || lookupKey.slice(0, 2),
		engine: 'libretranslate',
		...(floresCode ? { floresCode } : {}),
		...(Array.isArray(targets) ? { targets } : {}),
	};
}

export function buildUnifiedLanguageCatalog(libreLanguages: TranslateLanguage[], includeNllb = true): TranslateLanguage[] {
	const byCode = new Map<string, TranslateLanguage>();
	const coveredFlores = new Set<string>();

	for (const lang of libreLanguages) {
		byCode.set(lang.code.toLowerCase(), lang);
		if (lang.floresCode) {
			coveredFlores.add(lang.floresCode.toLowerCase());
		}
	}

	if (includeNllb) {
		for (const ext of NLLB_EXTENDED_LANGUAGES) {
			if (byCode.has(ext.code.toLowerCase()) || coveredFlores.has(ext.floresCode.toLowerCase())) {
				continue;
			}
			byCode.set(ext.code.toLowerCase(), {
				code: ext.code,
				name: ext.name,
				nativeName: ext.nativeName,
				flagCode: ext.flagCode,
				engine: 'nllb',
				floresCode: ext.floresCode,
			});
		}
	}

	return Array.from(byCode.values()).toSorted((a, b) => a.name.localeCompare(b.name));
}

const STATIC_LIBRE_LANGUAGES: TranslateLanguage[] = Object.entries(LANGUAGE_META_MAP).map(([key, meta]) => enrichLanguageMeta(meta.canonicalCode || key, meta.name));

export const FALLBACK_LANGUAGES: TranslateLanguage[] = buildUnifiedLanguageCatalog(STATIC_LIBRE_LANGUAGES, true);

export function resolveLanguageEntry(raw: string | undefined | null, availableLanguages: TranslateLanguage[]): TranslateLanguage | null {
	if (!raw || typeof raw !== 'string') return null;
	const trimmed = raw.trim().toLowerCase();
	if (!trimmed || trimmed === 'auto' || trimmed === 'detect') return null;

	const aliased = ALIAS_CODE_MAP[trimmed] || trimmed;
	const exactCode = availableLanguages.find((l) => l.code.toLowerCase() === aliased);
	if (exactCode) return exactCode;

	const byFlores = availableLanguages.find((l) => l.floresCode?.toLowerCase() === trimmed);
	if (byFlores) return byFlores;

	const basePrefix = aliased.split('-')[0];
	const baseMatch = availableLanguages.find((l) => l.code.toLowerCase() === basePrefix);
	if (baseMatch) return baseMatch;

	const byName = availableLanguages.find((l) => l.name.toLowerCase() === trimmed || l.nativeName.toLowerCase() === trimmed);
	if (byName) return byName;

	return null;
}

export function resolveLanguageFromFlores(floresCode: string | undefined | null, availableLanguages: TranslateLanguage[]): TranslateLanguage | null {
	if (!floresCode) return null;
	const clean = floresCode.trim().toLowerCase();
	if (!clean) return null;
	// Prefer 'en' over regional variants and 'pt' over 'pt-BR' when FLORES code matches
	const preferred = availableLanguages.find((l) => l.code === 'pt' && l.floresCode?.toLowerCase() === clean);
	if (preferred) return preferred;
	return availableLanguages.find((l) => l.floresCode?.toLowerCase() === clean) || null;
}

export function normalizeLanguageIdentifier(raw: string | undefined | null, availableLanguages: TranslateLanguage[], allowAuto = false): string | null {
	if (!raw || typeof raw !== 'string' || !raw.trim()) {
		return allowAuto ? 'auto' : null;
	}
	const trimmed = raw.trim().toLowerCase();
	if (allowAuto && (trimmed === 'auto' || trimmed === 'detect')) {
		return 'auto';
	}
	const entry = resolveLanguageEntry(raw, availableLanguages);
	return entry ? entry.code : null;
}
