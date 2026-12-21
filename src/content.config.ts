import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const proyectos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/proyectos' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    tipo: z.enum(['violin', 'restauracion']),
    fecha: z.coerce.date(),
    resumen: z.string(),
    madera: z.string().optional(),
    barniz: z.string().optional(),
    tiempo: z.string().optional(),
    portada: image().optional(),
    fotos: z.array(image()).default([]),
    traduccion: z.string(),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    fecha: z.coerce.date(),
    resumen: z.string(),
    portada: image().optional(),
    traduccion: z.string(),
  }),
});

export const collections = { proyectos, blog };
