// Central table-name constants. Always reference table names through TABLES —
// never type a raw app_8445b0a0_* string elsewhere.

export const TABLES = {
  posts: "app_8445b0a0_posts",
  resources: "app_8445b0a0_resources",
} as const;

export type Post = {
  id: string;
  title: string;
  body: string | null;
  image_url: string | null;
  author_id: string | null;
  status: string | null;
  category: string | null;
  created_at: string;
};

export type Resource = {
  id: string;
  name: string;
  description: string | null;
  contact_info: string;
  url: string | null;
  category: string | null;
  status: string;
  created_at: string;
};
