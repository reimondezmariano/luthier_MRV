import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const proyectos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/proyectos' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    tipo: z.enum(['violin', 'restauracion']),
    fecha: z.coerce.date(),
    resumen: z.string(),
    nivel: z.string().nullish(),
    madera: z.string().optional(),
    barniz: z.string().optional(),
    estado: z.string().nullish(),
    reparaciones: z.string().nullish(),
    accesorios: z.string().nullish(),
    timbre: z.string().nullish(),
    estuche: z.string().nullish(),
    tiempo: z.string().optional(),
    portada: image().nullish(),
    fotos: z.array(image()).nullish().transform((v) => v ?? []),
    traduccion: z.string(),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    fecha: z.coerce.date(),
    resumen: z.string(),
    portada: image().nullish(),
    traduccion: z.string(),
  }),
});

export const collections = { proyectos, blog };
