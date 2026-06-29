"use client";

import { create } from "zustand";
import { z } from "zod";
import { supabase } from "@/lib/supabase/client";
import { TABLES, type Resource } from "@/lib/supabase/tables";

const resourceRowSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string().nullable(),
  contact_info: z.string(),
  url: z.string().nullable(),
  category: z.string().nullable(),
  status: z.string(),
  created_at: z.string(),
});

type ResourcesState = {
  items: Resource[];
  loading: boolean;
  error: string | null;
  fetchResources: () => Promise<void>;
};

export const useResourcesStore = create<ResourcesState>((set) => ({
  items: [],
  loading: false,
  error: null,
  fetchResources: async () => {
    set({ loading: true, error: null });
    try {
      const { data, error } = await supabase
        .from(TABLES.resources)
        .select("*")
        .eq("status", "published")
        .order("created_at", { ascending: false });
      if (error) throw error;
      const parsed = z.array(resourceRowSchema).safeParse(data ?? []);
      if (!parsed.success) throw new Error("Format de données invalide");
      set({ items: parsed.data as Resource[], loading: false });
    } catch (e) {
      set({
        error: e instanceof Error ? e.message : "Une erreur est survenue",
        loading: false,
      });
    }
  },
}));
