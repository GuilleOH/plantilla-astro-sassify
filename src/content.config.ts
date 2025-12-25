import { defineCollection, z } from 'astro:content';

const blogCollection = defineCollection({
  type: 'content',
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.date(),
      description: z.string(),
      image: image(), // No se puede validar dimensiones en Astro 5

      // Relación
      author: z.string(),
      authorRole: z.string(),
      authorAvatar: z.string(),
      // author: reference('author'),

      // Array of strings
      tags: z.array(z.string()),
      // Boolean
      isDraft: z.boolean().default(false),
    }),
});

// const authorCollection = defineCollection({
//   type: 'data',
//   schema: ({ image }) =>
//     z.object({
//       name: z.string(),
//       avatar: image(),
//       twitter: z.string(),
//       linkedIn: z.string(),
//       github: z.string(),
//       bio: z.string(),
//       subtitle: z.string(),
//     }),
// });

export const collections = {
  blog: blogCollection,
  // author: authorCollection,
};
