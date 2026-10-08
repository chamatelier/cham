import { getLocaleUrl } from '@/i18n';
import { PRODUCTS_PATH } from '@/content.config';
import { getContentLocale } from './contentLocale';
import { slugifyStr } from './slugify';

function getProductPathSegments(filePath: string | undefined): string[] {
	return (
		filePath
			?.replace(PRODUCTS_PATH, '')
			.split('/')
			.filter((path) => path !== '')
			.filter((path) => !path.startsWith('_'))
			.slice(0, -1)
			.map((segment) => slugifyStr(segment)) ?? []
	);
}

function cleanLocaleSegments(segments: string[]): string[] {
	if (segments.length > 0 && (segments[0] === 'en' || segments[0] === 'vi')) {
		return segments.slice(1);
	}
	return segments;
}

function getIdSlug(id: string): string {
	const productId = id.split('/');
	const rawSlug =
		productId.length > 0 ? String(productId[productId.length - 1]) : id;
	return rawSlug.replace(/\.(en|vi)$/, '');
}

function getProductSlugPath(id: string, filePath: string | undefined): string {
	const pathSegments = cleanLocaleSegments(getProductPathSegments(filePath));
	const slug = getIdSlug(id);
	return pathSegments.length > 0
		? [...pathSegments, slug].join('/')
		: String(slug);
}

/**
 * Returns the slug-only path for use as a route param in `getStaticPaths`.
 */
export function getProductSlug(
	id: string,
	filePath: string | undefined,
): string {
	return `/${getProductSlugPath(id, filePath)}`;
}

/**
 * Returns a fully navigable URL for use in `<a href>` links.
 */
export function getProductUrl(
	id: string,
	filePath: string | undefined,
	locale?: string,
): string {
	const targetLocale = locale ?? getContentLocale({ id, filePath });
	return getLocaleUrl(
		`products/${getProductSlugPath(id, filePath)}`,
		targetLocale,
	);
}
