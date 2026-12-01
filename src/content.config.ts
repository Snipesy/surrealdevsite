import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { SITE } from './site';

const posts = defineCollection({
  // Posts live in year folders (posts/2026/my-post.md); the URL is the file name only: /my-post/
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/posts',
    generateId: ({ entry }) => entry.split('/').pop()!.replace(/\.md$/, ''),
  }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    // Shown in the byline, feeds and structured data; defaults to the site author
    author: z.string().default(SITE.author),
    // Category slugs; names and URLs live in src/data/categories.json
    categories: z.array(z.string()).default([]),
    excerpt: z.string().optional(),
    cover: z.string().optional(),
    // Description of the cover, when it shows more than the title does (e.g. a comic)
    coverAlt: z.string().default(''),
    draft: z.boolean().default(false),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date().optional(),
    updated: z.coerce.date().optional(),
    excerpt: z.string().optional(),
    // Hide from search/sitemap-style listings if needed
    hidden: z.boolean().default(false),
  }),
});

export const collections = { posts, pages };
