import { defineCollection } from "astro:content";
import { z } from "astro/zod"; // <--- Esta es la forma recomendada ahora
import { glob } from "astro/loaders"; // <--- OBLIGATORIO para Content Layer

// 1. Definimos el esquema de tus archivos Markdown
const blogCollection = defineCollection({
  // En Astro 6, esto reemplaza a 'type: content'
  loader: glob({
    pattern: "**/[^_]*.md",
    base: "./src/content/posts",
  }),
  schema: z.object({
    title: z.string(),
    // Cambiamos string por coerce.date() para que acepte formatos como 2024-05-07
    pubDate: z.coerce.date(), // Convierte automáticamente a Date, incluso si viene como string
    description: z.string(),
    // Permitimos que sea opcional o que venga como string nulo/vacío
    image: z.string().nullable().optional(),
    tags: z.array(z.string()),
  }),
});

// Agregamos un nuevo esquema para la colección de tips
const tipsCollection = defineCollection({
  loader: glob({
    pattern: "**/[^_]*.md",
    base: "./src/content/tips",
  }),
  schema: z.object({
    title: z.string(),
    pubDate: z.coerce.date(),
    description: z.string(),
    image: z.string().nullable().optional(),
    tags: z.array(z.string()),
  }),
});

// 2. Registramos la colección
// El nombre de la clave ('posts') DEBE coincidir con el nombre de tu carpeta
export const collections = {
  // El nombre 'posts' es el que usaremos para referenciar esta colección en el código
  posts: blogCollection,
  // Registramos la nueva colección de tips
  tips: tipsCollection,
};
