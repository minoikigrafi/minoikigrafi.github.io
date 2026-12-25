import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      lang: z.enum(['el', 'en']),
      date: z.coerce.date(),
      // The day the event took place, when it differs from the day of posting.
      eventDate: z.coerce.date().optional(),
      section: z.enum(['news', 'seminars', 'scripts', 'voyages', 'videos', 'photos', 'about', 'contact']),
      kind: z.enum(['news', 'seminar', 'workshop', 'talk', 'excursion', 'exhibition', 'video', 'article', 'page']),
      script: z.enum(['phaistos', 'linear-a', 'linear-b', 'cypro-minoan']).optional(),
      images: z.array(image()).default([]),
      videos: z.array(z.object({ id: z.string(), start: z.number().optional() })).default([]),
      videoGone: z.boolean().default(false),
      pdfs: z.array(z.object({ file: z.string(), lang: z.enum(['el', 'en']) })).default([]),
      // Ids and aliases from the old Joomla site, used to redirect old links.
      oldIds: z.array(z.number()).default([]),
      oldAliases: z.array(z.string()).default([]),
    }),
});

export const collections = { articles };
