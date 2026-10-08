import { getLocaleUrl } from '@/i18n';
import { BLOG_PATH } from '@/content.config';
import { getContentLocale } from './contentLocale';
import { slugifyStr } from './slugify';

function getPostPathSegments(filePath: string | undefined): string[] {
	return (
		filePath
			?.replace(BLOG_PATH, '')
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
	const postId = id.split('/');
	const rawSlug = postId.length > 0 ? String(postId[postId.length - 1]) : id;
	return rawSlug.replace(/\.(en|vi)$/, '');
}

function getPostSlugPath(id: string, filePath: string | undefined): string {
	const pathSegments = cleanLocaleSegments(getPostPathSegments(filePath));
	const slug = getIdSlug(id);
	return pathSegments.length > 0
		? [...pathSegments, slug].join('/')
		: String(slug);
}

/**
 * Returns the slug-only path for use as a route param in `getStaticPaths`.
 * No base prefix, no locale — Astro handles those at a higher level.
 * e.g. `/examples/my-post`
 */
export function getPostSlug(id: string, filePath: string | undefined): string {
	return `/${getPostSlugPath(id, filePath)}`;
}

/**
 * Returns a fully navigable URL for use in `<a href>` and RSS links.
 * Applies both locale routing and the configured Astro base via
 * `getRelativeLocaleUrl`.
 * e.g. `/news/my-post` or `/en/news/my-post`
 */
export function getPostUrl(
	id: string,
	filePath: string | undefined,
	locale?: string,
): string {
	const targetLocale = locale ?? getContentLocale({ id, filePath });
	return getLocaleUrl(`news/${getPostSlugPath(id, filePath)}`, targetLocale);
}
