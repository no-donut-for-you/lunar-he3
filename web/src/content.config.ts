import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const src = z.array(z.string()).optional();
const kind = z.enum(['measured', 'modelled', 'claimed']);
/** Story key figure: kind, a short line for the rail, and a range (inline, or ref: inventory | site:<validation name>). */
const key = z.object({
  short: z.string().optional(), note: z.string().optional(), kind, ref: z.string().optional(), format: z.string().optional(), unit: z.string().optional(),
  rangeCaption: z.string().optional(), measured: z.string().optional(),
  range: z.object({ low: z.number(), central: z.number(), high: z.number(), min: z.number().optional(), max: z.number().optional() }).optional(),
  marks: z.array(z.object({ value: z.number(), kind: z.enum(['measured', 'published', 'mean']), label: z.string().optional() })).optional(),
});
/** Atlas deep link for "See it on the map": a place id from sites.json, or at: "lat,lon" with a label. */
const map = z.object({ site: z.string().optional(), at: z.string().optional(), layer: z.string().optional(), label: z.string().optional() });

/** Content lives in ../content/<locale>/<doc>.md so translators work on whole files. */
const docs = defineCollection({
  loader: glob({ pattern: '*/*.md', base: '../content', generateId: ({ entry }) => entry.replace(/\.md$/, '') }),
  schema: z.object({
    id: z.string(),
    title: z.string(),
    lang: z.string(),
    status: z.string().optional(),
    // YAML reads 2026-12-19 as a Date; keep it as the ISO day, never Date.toString().
    updated: z.union([z.date(), z.string()]).transform((v) => (v instanceof Date ? v.toISOString().slice(0, 10) : v)).optional(),
    chapters: z.array(z.object({
      id: z.string(), title: z.string(), body: z.string(), claim: z.string(), lead: z.string(), keyLabel: z.string(),
      view: z.object({ layer: z.string(), lat: z.number(), lon: z.number(), zoom: z.number() }).partial().optional(),
      figure: z.object({ value: z.string(), label: z.string(), sources: src }).optional(),
      key: key.optional(), map: map.optional(),
    })).optional(),
    terms: z.array(z.object({ term: z.string(), plain: z.string(), science: z.string().optional() })).optional(),
    questions: z.array(z.object({ id: z.string(), q: z.string(), a: z.string(), sources: src })).optional(),
    sources: z.array(z.object({ id: z.string() }).loose()).optional(),
  }).loose(),
});

export const collections = { docs };
