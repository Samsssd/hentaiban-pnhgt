import { z } from "zod";

export const resourceInsertSchema = z.object({
  name: z.string().min(1, "Le nom est requis"),
  description: z.string().optional(),
  contact_info: z.string().min(1, "Les informations de contact sont requises"),
  url: z.string().optional(),
  category: z.string().optional(),
  status: z.string().min(1, "Le statut est requis"),
});

export type ResourceInsert = z.infer<typeof resourceInsertSchema>;
