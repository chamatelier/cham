export type ContentLocale = 'vi' | 'en';

export interface HasLocaleInfo {
	id: string;
	filePath?: string;
	data?: {
		lang?: string;
		locale?: string;
	};
}

/**
 * Determines whether a content entry is Vietnamese ('vi') or English ('en').
 *
 * Rules:
 * 1. Explicit frontmatter `lang: 'en'` or `locale: 'en'` -> 'en'
 * 2. Explicit frontmatter `lang: 'vi'` or `locale: 'vi'` -> 'vi'
 * 3. File in an `en/` folder or named `*.en.md` -> 'en'
 * 4. File in a `vi/` folder or named `*.vi.md` -> 'vi'
 * 5. Default -> 'vi'
 */
export function getContentLocale(entry: HasLocaleInfo): ContentLocale {
	const dataLang = entry.data?.lang || entry.data?.locale;
	if (dataLang === 'en') return 'en';
	if (dataLang === 'vi') return 'vi';

	const id = entry.id.toLowerCase();
	if (id.startsWith('en/') || id.endsWith('.en')) return 'en';
	if (id.startsWith('vi/') || id.endsWith('.vi')) return 'vi';

	const filePath = entry.filePath?.toLowerCase() ?? '';
	if (filePath.includes('/en/') || filePath.endsWith('.en.md')) return 'en';
	if (filePath.includes('/vi/') || filePath.endsWith('.vi.md')) return 'vi';

	return 'vi';
}
