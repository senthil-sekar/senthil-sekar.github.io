import { getCollection, type CollectionEntry } from 'astro:content';

export type Kind = 'blog' | 'articles';
export type Entry = CollectionEntry<'blog'> | CollectionEntry<'articles'>;

const visible = (e: { data: { draft: boolean } }) => !import.meta.env.PROD || !e.data.draft;
const newestFirst = (a: Entry, b: Entry) => b.data.date.valueOf() - a.data.date.valueOf();

export async function getPosts(kind: Kind): Promise<Entry[]> {
  const entries = (await getCollection(kind, visible)) as Entry[];
  return entries.sort(newestFirst);
}

export async function getAllWriting() {
  const [blog, articles] = await Promise.all([getPosts('blog'), getPosts('articles')]);
  return [...blog, ...articles].sort(newestFirst);
}

export function postHref(entry: Entry): string {
  if (entry.collection === 'articles' && entry.data.externalUrl) return entry.data.externalUrl;
  return `/${entry.collection}/${entry.id}/`;
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
}
