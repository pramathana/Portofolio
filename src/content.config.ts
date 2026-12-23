import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const teks = z.string().nullish().transform((v) => v ?? '');

export const collections = {
  proyek: defineCollection({
    loader: glob({ base: './proyek', pattern: '*/proyek.md', generateId: ({ entry }) => entry.split('/')[0] }),
    schema: z.object({
      nomor: z.number().int().min(1).max(100),
      status: z.enum(['planned', 'done']),
      selesai: z.union([z.date(), z.string()]).nullish().transform((v) => (v instanceof Date ? v.toISOString().slice(0, 10) : v || '')),
      linkedin: teks,
      judul_en: z.string().min(1), judul_id: z.string().min(1),
      ringkasan_en: teks, ringkasan_id: teks,
      industri_en: z.string().min(1), industri_id: z.string().min(1),
      kategori_en: z.string().min(1), kategori_id: z.string().min(1),
      hasil_en: z.string().min(1), hasil_id: z.string().min(1),
      tingkat: z.enum(['basic', 'intermediate', 'advanced']),
      framework_en: z.array(z.string()).min(1), framework_id: z.array(z.string()).min(1),
    }),
  }),
};
