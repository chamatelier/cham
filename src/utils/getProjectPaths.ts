import { getLocaleUrl } from '@/i18n';
import { PROJECTS_PATH } from '@/content.config';
import { getContentLocale } from './contentLocale';
import { slugifyStr } from './slugify';

function getProjectPathSegments(filePath: string | undefined): string[] {
	return (
		filePath
			?.replace(PROJECTS_PATH, '')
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
	const projectId = id.split('/');
	const rawSlug =
		projectId.length > 0 ? String(projectId[projectId.length - 1]) : id;
	return rawSlug.replace(/\.(en|vi)$/, '');
}

function getProjectSlugPath(id: string, filePath: string | undefined): string {
	const pathSegments = cleanLocaleSegments(getProjectPathSegments(filePath));
	const slug = getIdSlug(id);
	return pathSegments.length > 0
		? [...pathSegments, slug].join('/')
		: String(slug);
}

/**
 * Returns the slug-only path for use as a route param in `getStaticPaths`.
 * e.g. `/my-project`
 */
export function getProjectSlug(
	id: string,
	filePath: string | undefined,
): string {
	return `/${getProjectSlugPath(id, filePath)}`;
}

/**
 * Returns a fully navigable URL for use in `<a href>`.
 * e.g. `/projects/my-project` or `/en/projects/my-project`
 */
export function getProjectUrl(
	id: string,
	filePath: string | undefined,
	locale?: string,
): string {
	const targetLocale = locale ?? getContentLocale({ id, filePath });
	return getLocaleUrl(
		`projects/${getProjectSlugPath(id, filePath)}`,
		targetLocale,
	);
}
