/**
 * Internal resolved configuration used throughout the codebase.
 *
 * Prefer editing `astro-paper.config.ts` instead of this file. This module exists to
 * apply defaults and expose a fully-resolved config shape (`ResolvedAstroPaperConfig`).
 */

import { PUBLIC_GOOGLE_SITE_VERIFICATION } from "astro:env/client";
import userConfig from "@/astro-paper.config";
import type { ResolvedAstroPaperConfig } from "./types/config";

const DEFAULT_OG_IMAGE = "logo.png";

export const COMPANY_NAME = "CÔNG TY TNHH TƯ VẤN CẢI TIẾN CHẤT LƯỢNG VIỆT NAM";

const config: ResolvedAstroPaperConfig = {
	site: {
		...userConfig.site,
		ogImage: userConfig.site.ogImage ?? DEFAULT_OG_IMAGE,
		lang: userConfig.site.lang ?? "vi",
		timezone: userConfig.site.timezone ?? "UTC+7",
		dir: userConfig.site.dir ?? "ltr",
		googleVerification:
			userConfig.site.googleVerification || PUBLIC_GOOGLE_SITE_VERIFICATION,
	},
	posts: {
		perPage: userConfig.posts?.perPage ?? 4,
		perIndex: userConfig.posts?.perIndex ?? 4,
		scheduledPostMargin:
			// 15 minutes = 15 * 60 * 1000 = 900_000ms
			userConfig.posts?.scheduledPostMargin ?? 900_000,
	},
	features: {
		lightAndDarkMode: userConfig.features?.lightAndDarkMode ?? true,
		dynamicOgImage: userConfig.features?.dynamicOgImage ?? true,
		showArchives: userConfig.features?.showArchives ?? true,
		showBackButton: userConfig.features?.showBackButton ?? true,
		editPost: userConfig.features?.editPost ?? { enabled: false },
		search: userConfig.features?.search ?? "pagefind",
	},
	socials: userConfig.socials ?? [],
	shareLinks: userConfig.shareLinks ?? [],
};

export default config;
