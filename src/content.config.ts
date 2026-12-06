import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const post = z.object({
  title: z.string(),
  description: z.string(),
  date: z.coerce.date(),
  updated: z.coerce.date().optional(),
  tags: z.array(z.string()).default([]),
  // Drafts show while you run `npm run dev` but are left out of the published site.
  draft: z.boolean().default(false),
});

// Personal posts: notes, updates, opinions.
const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: post,
});

// Longer technical write-ups. Set `externalUrl` to list an article you
// published elsewhere (Medium, dev.to, a company blog) without copying it here.
const articles = defineCollection({
  loader: glob({ base: './src/content/articles', pattern: '**/*.{md,mdx}' }),
  schema: post.extend({
    externalUrl: z.string().url().optional(),
    publisher: z.string().optional(),
  }),
});

export const collections = { blog, articles };
