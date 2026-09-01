import { getRelativeLocaleUrl } from 'astro:i18n';
import { PRODUCTS_PATH } from '@/content.config';
import { slugifyStr } from './slugify';
import config from '@/config';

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

function getIdSlug(id: string): string {
	const productId = id.split('/');
	return productId.length > 0 ? String(productId[productId.length - 1]) : id;
}

function getProductSlugPath(id: string, filePath: string | undefined): string {
	const pathSegments = getProductPathSegments(filePath);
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
	locale: string | undefined = config.site.lang,
): string {
	return getRelativeLocaleUrl(
		locale,
		`products/${getProductSlugPath(id, filePath)}`,
	);
}
