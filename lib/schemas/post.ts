import { z } from "zod";

export const postInsertSchema = z.object({
  title: z.string().min(1, "Le titre est requis"),
  body: z.string().optional(),
  image_url: z.string().optional(),
  author_id: z.string().optional(),
  status: z.string().optional(),
  category: z.string().optional(),
});

export type PostInsert = z.infer<typeof postInsertSchema>;
