"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowRight, LifeBuoy, Sparkles } from "lucide-react";
import { usePostsStore } from "@/lib/stores/usePostsStore";
import { useResourcesStore } from "@/lib/stores/useResourcesStore";
import { Hero } from "@/components/home/Hero";
import { Pillars } from "@/components/home/Pillars";
import { Testimonials } from "@/components/home/Testimonials";
import { CtaBand } from "@/components/home/CtaBand";
import { ArticleCard } from "@/components/ArticleCard";
import { ResourceCard } from "@/components/ResourceCard";
import {
  ArticleCardSkeleton,
  ResourceCardSkeleton,
  EmptyState,
  ErrorState,
} from "@/components/States";
import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";

export default function Home() {
  const {
    items: posts,
    loading: postsLoading,
    error: postsError,
    fetchPosts,
  } = usePostsStore();
  const {
    items: resources,
    loading: resourcesLoading,
    error: resourcesError,
    fetchResources,
  } = useResourcesStore();

  useEffect(() => {
    fetchPosts();
    fetchResources();
  }, [fetchPosts, fetchResources]);

  const latestPosts = posts.slice(0, 3);
  const featuredPost = posts[0] ?? null;
  const keyResources = resources.slice(0, 3);

  return (
    <>
      <Hero />
      <Pillars />

      {/* ===== Latest articles ===== */}
      <section className="bg-paper px-6 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-[12px] font-semibold uppercase tracking-[0.22em] text-emerald">
                <Sparkles className="mr-1.5 inline h-3.5 w-3.5" />
                Derniers articles
              </span>
              <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-ink lg:text-5xl">
                S&apos;informer pour mieux comprendre
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                Des articles fondés sur des données vérifiées, rédigés par notre
                équipe pour éclairer sans culpabiliser.
              </p>
            </div>
            <Link
              href="/articles"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-ink/15 px-5 py-3 text-[14px] font-semibold text-ink transition-all duration-300 hover:border-emerald/40 hover:text-emerald"
            >
              Tous les articles
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <div className="mt-12">
            {/* Error */}
            {postsError ? (
              <ErrorState
                message={postsError}
                onRetry={() => fetchPosts()}
              />
            ) : postsLoading ? (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 3 }).map((_, i) => (
                  <ArticleCardSkeleton key={i} />
                ))}
              </div>
            ) : latestPosts.length === 0 ? (
              <EmptyState
                title="Aucun article pour l'instant"
                message="Notre équipe prépare des articles sur l'addiction, l'impact psychologique et les contenus illégaux. Revenez bientôt pour les découvrir."
                action={
                  <Link
                    href="/ressources"
                    className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[14px] font-semibold text-paper transition-colors hover:bg-emerald"
                  >
                    <LifeBuoy className="h-4 w-4" />
                    Voir les ressources d'aide
                  </Link>
                }
              />
            ) : (
              <RevealGroup className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {latestPosts.map((post) => (
                  <RevealItem key={post.id}>
                    <ArticleCard
                      post={post}
                      featured={featuredPost?.id === post.id}
                    />
                  </RevealItem>
                ))}
              </RevealGroup>
            )}
          </div>
        </div>
      </section>

      <Testimonials />

      {/* ===== Key resources ===== */}
      <section className="border-t border-ink/8 bg-paper-100/40 px-6 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-[12px] font-semibold uppercase tracking-[0.22em] text-clay">
                <LifeBuoy className="mr-1.5 inline h-3.5 w-3.5" />
                Ressources d&apos;aide
              </span>
              <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-ink lg:text-5xl">
                Des contacts pour ne pas rester seul·e
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                Lignes d&apos;écoute, associations et conseils : un premier pas
                vers l&apos;aide, gratuit et confidentiel.
              </p>
            </div>
            <Link
              href="/ressources"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-ink/15 px-5 py-3 text-[14px] font-semibold text-ink transition-all duration-300 hover:border-clay/40 hover:text-clay"
            >
              Toutes les ressources
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <div className="mt-12">
            {resourcesError ? (
              <ErrorState
                message={resourcesError}
                onRetry={() => fetchResources()}
              />
            ) : resourcesLoading ? (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 3 }).map((_, i) => (
                  <ResourceCardSkeleton key={i} />
                ))}
              </div>
            ) : keyResources.length === 0 ? (
              <EmptyState
                icon="lifebuoy"
                title="Les ressources arrivent bientôt"
                message="Nous référençons actuellement les lignes d'écoute et associations les plus adaptées. En attendant, en cas d'urgence appelez le 112."
              />
            ) : (
              <RevealGroup className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {keyResources.map((resource) => (
                  <RevealItem key={resource.id}>
                    <ResourceCard resource={resource} />
                  </RevealItem>
                ))}
              </RevealGroup>
            )}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
