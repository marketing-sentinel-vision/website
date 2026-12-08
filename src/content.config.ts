import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Solution detail pages (/project/<slug>/). One JSON file per page in
 * src/content/solutions/. The file name is the URL slug.
 */
const solutions = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/solutions' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      category: z.enum(['products', 'applications', 'technology', 'equipments', 'cognex', 'humanoids']),
      /** Sort order inside its category. */
      order: z.number(),
      /** Optional sub-group (used for Cognex: 2D Vision, 3D Vision, Readers…). */
      group: z.string().optional(),
      seo: z.object({ title: z.string(), description: z.string().nullable() }),
      intro: z.array(z.string()),
      heroImage: image(),
      /** True when the hero image is a transparent product cut-out (shown on a light stage). */
      heroCutout: z.boolean(),
      highlightsTitle: z.string().nullable(),
      highlights: z.array(z.object({ title: z.string(), text: z.string() })),
      blocks: z.array(
        z.object({
          title: z.string(),
          bullets: z.array(z.string()),
          image: image().nullable(),
          imageFirst: z.boolean(),
        }),
      ),
      specsTitle: z.string().nullable(),
      specs: z.array(z.object({ icon: image().nullable(), title: z.string(), text: z.string() })),
      /** Path to a PDF in /public, gated behind an email field. */
      datasheet: z.string().nullable(),
      /** YouTube video id. */
      video: z.string().nullable(),
      /** Slugs of related solution pages. */
      related: z.array(z.string()),
    }),
});

export const collections = { solutions };
