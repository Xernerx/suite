/** @format */
'use client';

import { Globe, Languages } from 'lucide-react';
import { CodeBlock } from '@xernerx/ui';
import { useDictionary, useEnvironment } from '@xernerx/providers';
import { EndpointSection } from '@/components/api/EndpointSection';

interface TranslateEndpointsProps {
	searchQuery?: string;
	methodFilter?: string;
	activeGroup?: string;
}

export function TranslateEndpoints({ searchQuery = '', methodFilter = 'ALL', activeGroup = 'all' }: TranslateEndpointsProps) {
	const { t } = useDictionary();
	const { getEnvUrl } = useEnvironment();

	const baseUrl = getEnvUrl('https://translate.xernerx.com').replace(/\/+$/, '');
	const apiEndpoint = `${baseUrl}/api`;

	const showLanguages = activeGroup === 'all' || activeGroup === 'languages';
	const showExecute = activeGroup === 'all' || activeGroup === 'translate';

	return (
		<div className="space-y-8">
			{showLanguages && (
				<EndpointSection
					id="languages"
					title={t('docs.translate.languages.title')}
					icon={Globe}
					description={t('docs.translate.languages.description')}
					baseUrl={baseUrl}
					searchQuery={searchQuery}
					methodFilter={methodFilter}
					routes={[{ method: 'GET', path: '/api', auth: 'token', summary: t('docs.translate.languages.summaryGet') }]}
					extra={
						<div className="p-6 border-t border-(--border)/10 space-y-6">
							<div className="rounded-2xl overflow-hidden border border-(--border)/10 text-sm">
								<CodeBlock
									tabs={[
										{
											label: 'cURL',
											language: 'bash',
											code: `curl -X GET "${apiEndpoint}" \\\n  -H "Authorization: Bearer YOUR_XERNERX_TOKEN"`,
										},
										{
											label: 'TypeScript (fetch)',
											language: 'typescript',
											code: `const response = await fetch('${apiEndpoint}', {\n\tmethod: 'GET',\n\theaders: {\n\t\tAuthorization: \`Bearer \${process.env.XERNERX_TRANSLATE_TOKEN}\`,\n\t},\n});\n\nconst { tier, limits, engineReady, languages } = await response.json();`,
										},
										{
											label: 'Response (200 OK)',
											language: 'json',
											code: `{\n  "status": "ok",\n  "tier": "premium",\n  "activePlan": "ultra",\n  "limits": {\n    "maxCharacters": 25000,\n    "maxBatchItems": 100,\n    "webRequestsPerMinute": 120,\n    "apiRequestsPerMinute": 300,\n    "allowHtmlFormat": true,\n    "maxAlternatives": 3\n  },\n  "engineReady": true,\n  "nllbReady": true,\n  "warmingUp": false,\n  "languages": [\n    { "code": "af", "name": "Afrikaans", "nativeName": "Afrikaans", "flagCode": "za", "engine": "nllb", "floresCode": "afr_Latn" },\n    { "code": "en", "name": "English", "nativeName": "English", "flagCode": "gb", "engine": "libretranslate", "floresCode": "eng_Latn" },\n    { "code": "nl", "name": "Dutch", "nativeName": "Nederlands", "flagCode": "nl", "engine": "libretranslate", "floresCode": "nld_Latn" }\n  ]\n}`,
										},
									]}
								/>
							</div>
						</div>
					}
				/>
			)}

			{showExecute && (
				<EndpointSection
					id="translate"
					title={t('docs.translate.execute.title')}
					icon={Languages}
					description={t('docs.translate.execute.description')}
					baseUrl={baseUrl}
					searchQuery={searchQuery}
					methodFilter={methodFilter}
					routes={[{ method: 'POST', path: '/api', auth: 'token', summary: t('docs.translate.execute.summaryPost') }]}
					extra={
						<div className="p-6 border-t border-(--border)/10 space-y-6">
							<div>
								<h4 className="text-sm font-semibold text-(--text) mb-3">{t('docs.translate.execute.fieldsHeading')} (application/json)</h4>
								<div className="overflow-x-auto rounded-2xl border border-(--border)/10 bg-(--background)/50 p-4">
									<table className="w-full text-left text-sm border-collapse">
										<thead>
											<tr className="border-b border-(--border)/10 text-(--text-muted)">
												<th className="pb-2 font-medium">{t('docs.cdn.table.field')}</th>
												<th className="pb-2 font-medium">{t('docs.cdn.table.type')}</th>
												<th className="pb-2 font-medium">{t('docs.cdn.table.required')}</th>
												<th className="pb-2 font-medium">{t('docs.cdn.table.description')}</th>
											</tr>
										</thead>
										<tbody className="text-(--text)">
											<tr className="border-b border-(--border)/5">
												<td className="py-3 font-mono text-(--accent)">text (or q)</td>
												<td className="py-3 font-mono">String | String[]</td>
												<td className="py-3 text-(--accent-red)">{t('docs.cdn.table.yes')}</td>
												<td className="py-3 text-(--text-muted)">{t('docs.translate.execute.fieldTextDesc')}</td>
											</tr>
											<tr className="border-b border-(--border)/5">
												<td className="py-3 font-mono text-(--accent)">target (or to)</td>
												<td className="py-3 font-mono">String</td>
												<td className="py-3 text-(--accent-red)">{t('docs.cdn.table.yes')}</td>
												<td className="py-3 text-(--text-muted)">{t('docs.translate.execute.fieldTargetDesc')}</td>
											</tr>
											<tr className="border-b border-(--border)/5">
												<td className="py-3 font-mono text-(--accent)">source (or from)</td>
												<td className="py-3 font-mono">String</td>
												<td className="py-3 text-(--text-muted)">{t('docs.cdn.table.no')}</td>
												<td className="py-3 text-(--text-muted)">{t('docs.translate.execute.fieldSourceDesc')}</td>
											</tr>
											<tr className="border-b border-(--border)/5">
												<td className="py-3 font-mono text-(--accent)">format</td>
												<td className="py-3 font-mono">&apos;text&apos; | &apos;html&apos;</td>
												<td className="py-3 text-(--text-muted)">{t('docs.cdn.table.no')}</td>
												<td className="py-3 text-(--text-muted)">{t('docs.translate.execute.fieldFormatDesc')}</td>
											</tr>
											<tr>
												<td className="py-3 font-mono text-(--accent)">alternatives</td>
												<td className="py-3 font-mono">Number (0–3)</td>
												<td className="py-3 text-(--text-muted)">{t('docs.cdn.table.no')}</td>
												<td className="py-3 text-(--text-muted)">{t('docs.translate.execute.fieldAlternativesDesc')}</td>
											</tr>
										</tbody>
									</table>
								</div>
							</div>

							<div className="rounded-2xl overflow-hidden border border-(--border)/10 text-sm">
								<CodeBlock
									tabs={[
										{
											label: 'cURL',
											language: 'bash',
											code: `curl -X POST "${apiEndpoint}" \\\n  -H "Authorization: Bearer YOUR_XERNERX_TOKEN" \\\n  -H "Content-Type: application/json" \\\n  -d '{\n    "text": "Welcome to the Xernerx Suite!",\n    "source": "auto",\n    "target": "nl"\n  }'`,
										},
										{
											label: 'TypeScript (fetch)',
											language: 'typescript',
											code: `const response = await fetch('${apiEndpoint}', {\n\tmethod: 'POST',\n\theaders: {\n\t\tAuthorization: \`Bearer \${process.env.XERNERX_TRANSLATE_TOKEN}\`,\n\t\t'Content-Type': 'application/json',\n\t},\n\tbody: JSON.stringify({\n\t\ttext: 'Welcome to the Xernerx Suite!',\n\t\tsource: 'auto',\n\t\ttarget: 'nl',\n\t}),\n});\n\nconst data = await response.json();`,
										},
										{
											label: 'Batch Array',
											language: 'json',
											code: `{\n  "text": [\n    "Server configuration saved",\n    "Premium Translate unlocked",\n    "All systems operational"\n  ],\n  "source": "en",\n  "target": "de"\n}`,
										},
										{
											label: 'Response (200 OK)',
											language: 'json',
											code: `{\n  "translatedText": "Welkom bij de Xernerx Suite!",\n  "alternatives": [\n    "Welkom in de Xernerx Suite!",\n    "Welkom bij Xernerx Suite!"\n  ],\n  "detectedLanguage": {\n    "code": "en",\n    "confidence": 100\n  },\n  "source": "en",\n  "target": "nl",\n  "format": "text",\n  "characterCount": 29,\n  "tier": "premium",\n  "engine": "libretranslate",\n  "latencyMs": 328\n}`,
										},
									]}
								/>
							</div>
						</div>
					}
				/>
			)}
		</div>
	);
}
