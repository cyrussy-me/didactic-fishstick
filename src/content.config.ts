import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// A post is one markdown file in src/content/posts/.
// The file name becomes the URL: my-post.md -> /posts/my-post/
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    // Topic ids, matching file names in src/content/topics/ (e.g. "running").
    topics: z.array(z.string()).default([]),
    // Optional. If set, the feed shows this plus a "Read" link instead of the full post.
    summary: z.string().optional(),
    // Drafts are hidden from the live site.
    draft: z.boolean().default(false),
  }),
});

// A topic is one markdown file in src/content/topics/.
// The file name is the topic id and URL: running.md -> /topics/running/
const topics = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/topics' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    // Lower numbers appear first in the header nav.
    order: z.number().default(100),
    // Set false to keep a topic page but leave it out of the header.
    nav: z.boolean().default(true),
  }),
});

export const collections = { posts, topics };
