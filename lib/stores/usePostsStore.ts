"use client";

import { create } from "zustand";
import { z } from "zod";
import { supabase } from "@/lib/supabase/client";
import { TABLES, type Post } from "@/lib/supabase/tables";

const postRowSchema = z.object({
  id: z.string(),
  title: z.string(),
  body: z.string().nullable(),
  image_url: z.string().nullable(),
  author_id: z.string().nullable(),
  status: z.string().nullable(),
  category: z.string().nullable(),
  created_at: z.string(),
});

type PostsState = {
  items: Post[];
  loading: boolean;
  error: string | null;
  fetchPosts: () => Promise<void>;
};

export const usePostsStore = create<PostsState>((set) => ({
  items: [],
  loading: false,
  error: null,
  fetchPosts: async () => {
    set({ loading: true, error: null });
    try {
      const { data, error } = await supabase
        .from(TABLES.posts)
        .select("*")
        .eq("status", "published")
        .order("created_at", { ascending: false });
      if (error) throw error;
      const parsed = z.array(postRowSchema).safeParse(data ?? []);
      if (!parsed.success) throw new Error("Format de données invalide");
      set({ items: parsed.data as Post[], loading: false });
    } catch (e) {
      set({
        error: e instanceof Error ? e.message : "Une erreur est survenue",
        loading: false,
      });
    }
  },
}));
