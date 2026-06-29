"use server";

import { supabase } from "@/lib/supabase/client";
import { TABLES, type Post } from "@/lib/supabase/tables";
import { postInsertSchema } from "@/lib/schemas/post";

export type CreatePostResult =
  | { post: Post; error: null }
  | { post: null; error: string };

export async function createPost(input: unknown): Promise<CreatePostResult> {
  const parsed = postInsertSchema.safeParse(input);
  if (!parsed.success) {
    return { post: null, error: parsed.error.issues.map((i) => i.message).join(", ") };
  }

  const { data, error } = await supabase
    .from(TABLES.posts)
    .insert(parsed.data)
    .select()
    .single();

  if (error) return { post: null, error: error.message };
  return { post: data as Post, error: null };
}
