import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const post = ({ image }: { image: () => z.ZodType }) =>
  z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    cover: image(),
    coverAlt: z.string(),
    draft: z.boolean().default(false),
  });

const journal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/journal' }),
  schema: post,
});

const learn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/learn' }),
  schema: post,
});

// The nursery catalog: one section per kind of plant, each lot with the fields its spec card shows.
const plants = defineCollection({
  loader: file('src/content/plants.json'),
  schema: z.object({
    order: z.number(),
    name: z.string(),
    note: z.string(),
    lots: z.array(
      z.object({
        lot: z.string(),
        name: z.string(),
        botanical: z.string(),
        status: z.string(),
        pot: z.string(),
        price: z.string(),
        light: z.string(),
        water: z.string(),
        size: z.string(),
        grown: z.string(),
        // The home page hero card shows the lot marked featured.
        featured: z.boolean().default(false),
      }),
    ),
  }),
});

// The dispensary's lots, set like a lab sheet. `coa` is the link to each lot's certificate of analysis: a PDF in
// public/coa/ (for example /coa/lot-1126.pdf) or the link your lab gives you. See the README.
const lots = defineCollection({
  loader: file('src/content/lots.json'),
  schema: z.object({
    order: z.number(),
    lot: z.string(),
    name: z.string(),
    type: z.enum(['Indica', 'Sativa', 'Hybrid']),
    thc: z.string(),
    cbd: z.string(),
    terpenes: z.array(z.object({ name: z.string(), value: z.string() })),
    harvested: z.string(),
    grown: z.string(),
    weight: z.string(),
    price: z.string(),
    coa: z.string(),
    // The home page hero card shows the lot marked featured.
    featured: z.boolean().default(false),
  }),
});

const locations = defineCollection({
  loader: file('src/content/locations.json'),
  schema: z.object({
    // Shops are listed in this order. The first one is the main shop in site.config.ts.
    order: z.number(),
    name: z.string(),
    street: z.string(),
    city: z.string(),
    region: z.string(),
    postalCode: z.string(),
    phone: z.string(),
    lat: z.number(),
    lng: z.number(),
    image: z.string(),
    imageAlt: z.string(),
    note: z.string(),
    hours: z.array(
      z.object({
        days: z.string(),
        dayOfWeek: z.array(z.enum(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'])),
        opens: z.string(),
        closes: z.string(),
        label: z.string(),
      }),
    ),
  }),
});

const deals = defineCollection({
  loader: file('src/content/deals.json'),
  schema: z.object({
    order: z.number(),
    day: z.string(),
    title: z.string(),
    details: z.string(),
  }),
});

export const collections = { journal, learn, plants, lots, locations, deals };
