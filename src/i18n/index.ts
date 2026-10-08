import {
	dictionaries,
	defaultLang,
	type SupportedLocale,
} from './dictionaries';
import type { UIStrings } from './types';

export { tplStr } from './format';
export * from './types';
export * from './dictionaries';
export * from './routes';

/**
 * Returns the UI translation strings for the given locale.
 * Defaults to Vietnamese ('vi') if an unsupported locale is passed.
 */
export function useTranslations(locale?: string): UIStrings {
	if (locale && locale in dictionaries) {
		return dictionaries[locale as SupportedLocale];
	}
	return dictionaries[defaultLang];
}
