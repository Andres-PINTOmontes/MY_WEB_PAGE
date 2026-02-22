import { defineCollection, z } from 'astro:content';

const projectTags = ['Data Engineering', 'ML', 'Geospatial', 'Statistics', 'Automation'] as const;

const projects = defineCollection({
  type: 'content',
  schema: ({ image }) =>
    z.object({
      locale: z.enum(['es', 'en']),
      translationKey: z.string().min(1),
      title: z.string().min(1),
      summary: z.string().min(1),
      date: z.coerce.date(),
      featured: z.boolean().default(false),
      tags: z.array(z.enum(projectTags)).min(1),
      stack: z.array(z.string()).min(1),
      cover: image().optional(),
      links: z
        .object({
          repo: z.string().url().optional(),
          external: z.string().url().optional(),
          demo: z.string().url().optional()
        })
        .optional(),
      results: z.array(z.string()).min(1),
      learnings: z.array(z.string()).min(1)
    })
});

const notes = defineCollection({
  type: 'content',
  schema: z.object({
    locale: z.enum(['es', 'en']),
    title: z.string().min(1),
    excerpt: z.string().min(1),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([])
  })
});

const experience = defineCollection({
  type: 'content',
  schema: z.object({
    locale: z.enum(['es', 'en']),
    translationKey: z.string().min(1),
    order: z.number().int().min(1),
    role: z.string().min(1),
    organization: z.string().min(1),
    timeframe: z.string().min(1),
    location: z.string().min(1),
    focus: z.string().min(1),
    bullets: z.array(z.string()).min(1)
  })
});

export const collections = {
  projects,
  notes,
  experience
};
