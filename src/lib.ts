import { readFileSync } from 'node:fs';
import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import { parse } from 'yaml';

type Section =
	| { type: 'text'; hidden?: boolean; heading?: string; text?: string; image?: string }
	| { type: 'posts'; hidden?: boolean; heading?: string; count?: number };

/** content/pages/home.yml: the site's name, its introduction and the home page's sections. */
export function home(): { title: string; intro?: string; sections?: Section[] } {
	return parse(readFileSync('content/pages/home.yml', 'utf8')) ?? { title: '' };
}

/** The posts on the site, newest first. Drafts stay off. */
export async function posts() {
	const all = await getCollection('posts', (post) => !post.data.draft);
	return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export async function authorOf(post: CollectionEntry<'posts'>) {
	return post.data.author ? getEntry(post.data.author) : undefined;
}

export const date = (d: Date) =>
	d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
