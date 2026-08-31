import { dictionaries, defaultLang, type SupportedLocale, supportedLocales } from './dictionaries';
import type { UIStrings } from './types';

export { tplStr } from './format';
export * from './types';
export * from './dictionaries';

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

/**
 * Safely parse a locale string or fallback to defaultLang ('vi').
 */
export function getLocale(locale?: string): SupportedLocale {
	if (locale && (supportedLocales as readonly string[]).includes(locale)) {
		return locale as SupportedLocale;
	}
	return defaultLang;
}
