import type { CollectionEntry } from 'astro:content';
import config from '@/config';

/**
 * Determines whether a project is eligible to be listed/rendered.
 *
 * - Excludes drafts always
 * - In production, excludes scheduled projects until `pubDatetime` minus the configured margin
 * - In dev, always shows non-draft projects to make authoring easier
 */
export function projectFilter({ data }: CollectionEntry<'projects'>) {
	const isPublishTimePassed =
		Date.now() >
		new Date(data.pubDatetime).getTime() - config.posts.scheduledPostMargin;
	return !data.draft && (import.meta.env.DEV || isPublishTimePassed);
}
