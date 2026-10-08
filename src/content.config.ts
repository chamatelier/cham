import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';
import config from '@/config';

export const BLOG_PATH = 'src/content/posts';
export const PRODUCTS_PATH = 'src/content/products';
export const PROJECTS_PATH = 'src/content/projects';

const posts = defineCollection({
	loader: glob({ pattern: '**/[^_]*.md', base: `./${BLOG_PATH}` }),
	schema: ({ image }) =>
		z.object({
			author: z.string().default(config.site.author),
			pubDatetime: z.date(),
			modDatetime: z.date().optional().nullable(),
			title: z.string(),
			featured: z.boolean().optional(),
			draft: z.boolean().optional(),
			tags: z.array(z.string()).default(['others']),
			ogImage: image().or(z.string()).optional(),
			image: z.string().optional(),
			description: z.string(),
			canonicalURL: z.string().optional(),
			hideEditPost: z.boolean().optional(),
			timezone: z.string().optional(),
			lang: z.enum(['vi', 'en']).optional(),
			locale: z.enum(['vi', 'en']).optional(),
		}),
});

const products = defineCollection({
	loader: glob({ pattern: '**/[^_]*.md', base: `./${PRODUCTS_PATH}` }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			pubDatetime: z.date().default(() => new Date()),
			modDatetime: z.date().optional().nullable(),
			price: z.string().optional(),
			originalPrice: z.string().optional(),
			category: z.string().default('Tất cả'),
			badge: z.string().optional(),
			featured: z.boolean().optional().default(false),
			draft: z.boolean().optional().default(false),
			tags: z.array(z.string()).default([]),
			image: z.string().optional(),
			gallery: z.array(z.string()).optional().default([]),
			material: z.string().optional(),
			origin: z.string().optional(),
			dimensions: z.string().optional(),
			sku: z.string().optional(),
			buyUrl: z.string().url().or(z.string()).optional(),
			ogImage: image().or(z.string()).optional(),
			lang: z.enum(['vi', 'en']).optional(),
			locale: z.enum(['vi', 'en']).optional(),
		}),
});

const projects = defineCollection({
	loader: glob({ pattern: '**/[^_]*.md', base: `./${PROJECTS_PATH}` }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			pubDatetime: z.date().default(() => new Date()),
			modDatetime: z.date().optional().nullable(),
			author: z.string().default(config.site.author),
			status: z.string().optional(),
			badge: z.string().optional(),
			origin: z.string().optional(),
			draft: z.boolean().optional().default(false),
			tags: z.array(z.string()).default(['Dự án']),
			image: z.string().optional(),
			ogImage: image().or(z.string()).optional(),
			canonicalURL: z.string().optional(),
			hideEditPost: z.boolean().optional(),
			timezone: z.string().optional(),
			lang: z.enum(['vi', 'en']).optional(),
			locale: z.enum(['vi', 'en']).optional(),
		}),
});

export const collections = { posts, products, projects };
