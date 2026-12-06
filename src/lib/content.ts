import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;
export type Topic = CollectionEntry<'topics'>;

// Drafts show in `npm run dev`, or in a build run with SHOW_DRAFTS=1.
const showDrafts = import.meta.env.DEV || process.env.SHOW_DRAFTS === '1';

export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', ({ data }) => showDrafts || !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getTopics(): Promise<Topic[]> {
  const topics = await getCollection('topics');
  return topics.sort((a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title));
}

export function formatDate(date: Date): string {
  // Dates are written as plain YYYY-MM-DD in front matter, so read them in UTC.
  return date.toISOString().slice(0, 10).replaceAll('-', '.');
}
