import {
	defineConfig,
	envField,
	fontProviders,
	svgoOptimizer,
} from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import config from './astro-paper.config';

export default defineConfig({
	site: config.site.url,
	integrations: [
		mdx(),
		sitemap({
			filter: (page) =>
				config.features?.showArchives !== false || !page.endsWith('/archives/'),
		}),
	],
	i18n: {
		locales: ['vi', 'en'],
		defaultLocale: 'vi',
		routing: {
			prefixDefaultLocale: false,
		},
	},
	vite: {
		plugins: [tailwindcss()],
	},
	fonts: [
		{
			name: 'Inter',
			cssVariable: '--font-inter',
			provider: fontProviders.google(),
			subsets: ['latin', 'latin-ext', 'vietnamese'],
			fallbacks: ['Segoe UI', 'system-ui', 'sans-serif'],
			weights: [300, 400, 500, 600, 700, 800],
			styles: ['normal'],
			formats: ['woff2', 'woff', 'ttf'],
		},
		{
			name: 'Playfair Display',
			cssVariable: '--font-serif-heading',
			provider: fontProviders.google(),
			subsets: ['latin', 'latin-ext', 'vietnamese'],
			fallbacks: ['Georgia', 'serif'],
			weights: [400, 500, 600, 700, 800, 900],
			styles: ['normal', 'italic'],
			formats: ['woff2', 'woff', 'ttf'],
		},
	],
	env: {
		schema: {
			PUBLIC_GOOGLE_SITE_VERIFICATION: envField.string({
				access: 'public',
				context: 'client',
				optional: true,
			}),
		},
	},
	experimental: {
		svgOptimizer: svgoOptimizer(),
	},
});
