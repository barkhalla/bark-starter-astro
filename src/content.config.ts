// The collections Bark edits, read from content/. Their forms are in content/bark.config.yml.
import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
	loader: glob({ pattern: '*.md', base: './content/posts' }),
	schema: z.object({
		title: z.string(),
		date: z.coerce.date(),
		author: reference('authors').optional(),
		cover: z.string().optional(),
		summary: z.string().optional(),
		draft: z.boolean().optional()
	})
});

const authors = defineCollection({
	loader: glob({ pattern: '*.md', base: './content/authors' }),
	schema: z.object({ title: z.string(), bio: z.string().optional() })
});

export const collections = { posts, authors };
