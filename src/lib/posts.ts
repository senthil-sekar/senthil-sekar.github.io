import { getCollection, type CollectionEntry } from 'astro:content';

export type Entry = CollectionEntry<'blog'>;

const visible = (e: { data: { draft: boolean } }) => !import.meta.env.PROD || !e.data.draft;

export async function getPosts(): Promise<Entry[]> {
  const entries = await getCollection('blog', visible);
  return entries.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function postHref(entry: Entry): string {
  return `/blog/${entry.id}/`;
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
}
