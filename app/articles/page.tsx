"use client";

import { useEffect, useMemo, useState } from "react";
import { Newspaper, Search, SlidersHorizontal } from "lucide-react";
import { usePostsStore } from "@/lib/stores/usePostsStore";
import { ArticleCard } from "@/components/ArticleCard";
import {
  ArticleCardSkeleton,
  EmptyState,
  ErrorState,
} from "@/components/States";
import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";

export default function ArticlesPage() {
  const { items, loading, error, fetchPosts } = usePostsStore();
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [query, setQuery] = useState("");

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  const categories = useMemo(() => {
    const set = new Set<string>();
    items.forEach((p) => p.category && set.add(p.category));
    return ["all", ...Array.from(set).sort()];
  }, [items]);

  const filtered = useMemo(() => {
    return items.filter((p) => {
      const matchCat =
        activeCategory === "all" || p.category === activeCategory;
      const q = query.trim().toLowerCase();
      const matchQuery =
        q.length === 0 ||
        p.title.toLowerCase().includes(q) ||
        (p.body ?? "").toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [items, activeCategory, query]);

  return (
    <>
      {/* Page header */}
      <section className="relative overflow-hidden bg-ink px-6 pt-32 pb-20 text-paper">
        <div className="bg-grain absolute inset-0 opacity-40" />
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full opacity-20 blur-3xl"
          style={{ background: "radial-gradient(circle, #2f5d4a, transparent 70%)" }}
        />
        <div className="relative mx-auto max-w-7xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-paper/20 px-4 py-1.5 text-[12px] font-semibold uppercase tracking-[0.2em] text-sage-light">
            <Newspaper className="h-3.5 w-3.5" />
            Articles
          </span>
          <h1 className="mt-6 max-w-3xl font-display text-4xl font-semibold leading-[1.05] lg:text-6xl">
            Comprendre les risques, sans tabou ni jugement
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-paper/70">
            Des articles approfondis sur l&apos;addiction, l&apos;impact
            psychologique, la normalisation des contenus extrêmes et les
            dynamiques relationnelles. Rédigés pour informer, pas pour
            culpabiliser.
          </p>
        </div>
      </section>

      {/* Controls + grid */}
      <section className="px-6 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl">
          {/* Filter bar */}
          <div className="sticky top-20 z-20 mb-10 flex flex-col gap-4 rounded-2xl border border-ink/10 bg-paper/90 p-4 backdrop-blur-md lg:flex-row lg:items-center lg:justify-between">
            <div className="no-scrollbar flex items-center gap-2 overflow-x-auto">
              <SlidersHorizontal className="mr-1 h-4 w-4 shrink-0 text-muted" />
              {categories.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`shrink-0 rounded-full px-4 py-2 text-[13px] font-semibold capitalize transition-all duration-300 ${
                      active
                        ? "bg-ink text-paper shadow-sm"
                        : "bg-ink/5 text-muted hover:bg-ink/10 hover:text-ink"
                    }`}
                  >
                    {cat === "all" ? "Toutes" : cat}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rechercher un article…"
                className="w-full rounded-full border border-ink/12 bg-paper-100/50 py-2.5 pl-10 pr-4 text-[14px] text-ink placeholder:text-muted focus:border-emerald/50 focus:outline-none focus:ring-2 focus:ring-emerald/15"
              />
            </div>
          </div>

          {/* States */}
          {error ? (
            <ErrorState message={error} onRetry={() => fetchPosts()} />
          ) : loading ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <ArticleCardSkeleton key={i} />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <EmptyState
              title={
                items.length === 0
                  ? "Aucun article publié"
                  : "Aucun résultat"
              }
              message={
                items.length === 0
                  ? "Notre équipe prépare actuellement une série d'articles. Revenez bientôt pour lire nos premiers contenus."
                  : "Essayez une autre catégorie ou un autre terme de recherche."
              }
            />
          ) : (
            <>
              <p className="mb-6 text-[13px] font-medium text-muted">
                {filtered.length} article{filtered.length > 1 ? "s" : ""}
              </p>
              <RevealGroup className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filtered.map((post) => (
                  <RevealItem key={post.id}>
                    <ArticleCard post={post} />
                  </RevealItem>
                ))}
              </RevealGroup>
            </>
          )}
        </div>
      </section>
    </>
  );
}
