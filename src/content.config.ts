import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const httpsUrl = z.url({
  protocol: /^https$/,
  message: 'External URLs must use https://',
});

const safePublicImagePath = z
  .string()
  .regex(
    /^\/images\/[a-zA-Z0-9/_-]+(\.[a-zA-Z0-9]+)$/,
    'Image path must be a safe root-relative path under /images/',
  );

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string().optional(),
    description: z.string().optional(),
    tags: z.array(z.string()),
    stats: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    coverImage: safePublicImagePath.optional(),
    thumbnail: safePublicImagePath.optional(),
    repoUrl: httpsUrl.optional(),
    websiteUrl: httpsUrl.optional(),
    order: z.number().default(99),
    year: z.number().default(2026),
    status: z.enum(['live', 'wip', 'archived']).default('live'),
  }),
});

export const collections = { projects };
