-- HentaiBan — initial schema (app_8445b0a0)
-- All tables are prefixed with app_8445b0a0_ as required.
-- Idempotent: safe to re-run.

CREATE TABLE IF NOT EXISTS public.app_8445b0a0_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  body text,
  image_url text,
  author_id text,
  status text,
  category text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.app_8445b0a0_resources (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text,
  contact_info text NOT NULL,
  url text,
  category text,
  status text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Grants
GRANT SELECT, INSERT, UPDATE, DELETE ON public.app_8445b0a0_posts TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.app_8445b0a0_resources TO anon, authenticated;

-- Row Level Security
ALTER TABLE public.app_8445b0a0_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.app_8445b0a0_resources ENABLE ROW LEVEL SECURITY;

-- Permissive policies (public read/write via anon/authenticated)
DROP POLICY IF EXISTS "posts_public_access" ON public.app_8445b0a0_posts;
CREATE POLICY "posts_public_access" ON public.app_8445b0a0_posts
  FOR ALL TO anon, authenticated
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "resources_public_access" ON public.app_8445b0a0_resources;
CREATE POLICY "resources_public_access" ON public.app_8445b0a0_resources
  FOR ALL TO anon, authenticated
  USING (true)
  WITH CHECK (true);
