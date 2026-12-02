import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const guides = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
	schema: z.object({
		title: z.string(),
		seoTitle: z.string().optional(),
		description: z.string(),
		tldr: z.array(z.string()).optional(),
		date: z.coerce.date(),
		updated: z.coerce.date().optional(),
		order: z.number(),
	}),
});

export const collections = { guides };
