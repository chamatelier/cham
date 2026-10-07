import type { CollectionEntry } from 'astro:content';
import { projectFilter } from './projectFilter';

/**
 * Returns projects that are eligible to be shown to users, sorted by “last updated”
 * descending (uses `modDatetime` when present, otherwise `pubDatetime`).
 *
 * Note: filtering respects drafts and scheduled projects via `projectFilter()`.
 */
export function getSortedProjects(projects: CollectionEntry<'projects'>[]) {
	return projects
		.filter(projectFilter)
		.sort(
			(a, b) =>
				Math.floor(
					new Date(b.data.modDatetime ?? b.data.pubDatetime).getTime() / 1000,
				) -
				Math.floor(
					new Date(a.data.modDatetime ?? a.data.pubDatetime).getTime() / 1000,
				),
		);
}
