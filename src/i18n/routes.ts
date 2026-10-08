import { getRelativeLocaleUrl } from 'astro:i18n';
import config from '@/config';

/**
 * Common site routes pre-calculated for the given locale.
 */
export function getRoutes(locale: string = config.site.lang) {
	return {
		home: getRelativeLocaleUrl(locale, ''),
		about: getRelativeLocaleUrl(locale, 'about'),
		products: getRelativeLocaleUrl(locale, 'products'),
		projects: getRelativeLocaleUrl(locale, 'projects'),
		news: getRelativeLocaleUrl(locale, 'news'),
		policy: getRelativeLocaleUrl(locale, 'policy'),
		contact: getRelativeLocaleUrl(locale, 'contact'),
		search: getRelativeLocaleUrl(locale, 'search'),
		archives: getRelativeLocaleUrl(locale, 'archives'),
	};
}

export type Routes = ReturnType<typeof getRoutes>;

/**
 * Returns a locale-aware relative URL for any path.
 */
export function getLocaleUrl(
	path: string = '',
	locale: string = config.site.lang
): string {
	return getRelativeLocaleUrl(locale, path);
}
