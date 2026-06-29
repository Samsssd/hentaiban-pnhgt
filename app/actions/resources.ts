"use server";

import { supabase } from "@/lib/supabase/client";
import { TABLES, type Resource } from "@/lib/supabase/tables";
import { resourceInsertSchema } from "@/lib/schemas/resource";

export type CreateResourceResult =
  | { resource: Resource; error: null }
  | { resource: null; error: string };

export async function createResource(input: unknown): Promise<CreateResourceResult> {
  const parsed = resourceInsertSchema.safeParse(input);
  if (!parsed.success) {
    return {
      resource: null,
      error: parsed.error.issues.map((i) => i.message).join(", "),
    };
  }

  const { data, error } = await supabase
    .from(TABLES.resources)
    .insert(parsed.data)
    .select()
    .single();

  if (error) return { resource: null, error: error.message };
  return { resource: data as Resource, error: null };
}
