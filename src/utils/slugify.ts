// biome-ignore lint/suspicious/noControlCharactersInRegex: valid regex
const hasNonLatin = (str: string): boolean => /[^\x00-\x7F]/.test(str);

export const kebabcase = (str: string): string =>
	str
		.replace(/([a-z])([A-Z])/g, '$1-$2')
		.replace(/[\s_]+/g, '-')
		.toLowerCase();

export const slugify = (text: string): string =>
	text
		.toString()
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.toLowerCase()
		.trim()
		.replace(/\s+/g, '-')
		.replace(/[^a-z0-9-]/g, '')
		.replace(/-+/g, '-');

/**
 * Slugify a string using a hybrid approach:
 * - Latin strings: slugify (normalizes accents, strips non-alphanumeric)
 * - Strings with non-Latin chars: kebabcase (preserves non-Latin chars)
 */
export const slugifyStr = (str: string): string => {
	if (hasNonLatin(str)) {
		return kebabcase(str);
	}
	return slugify(str);
};

export const slugifyAll = (arr: string[]) => arr.map((str) => slugifyStr(str));
