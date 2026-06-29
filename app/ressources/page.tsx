"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { LifeBuoy, Phone, ShieldCheck, Heart, ArrowRight } from "lucide-react";
import { useResourcesStore } from "@/lib/stores/useResourcesStore";
import { ResourceCard } from "@/components/ResourceCard";
import {
  ResourceCardSkeleton,
  EmptyState,
  ErrorState,
} from "@/components/States";
import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";

export default function RessourcesPage() {
  const { items, loading, error, fetchResources } = useResourcesStore();
  const [activeCategory, setActiveCategory] = useState<string>("all");

  useEffect(() => {
    fetchResources();
  }, [fetchResources]);

  const categories = useMemo(() => {
    const set = new Set<string>();
    items.forEach((r) => r.category && set.add(r.category));
    return ["all", ...Array.from(set).sort()];
  }, [items]);

  const filtered = useMemo(() => {
    if (activeCategory === "all") return items;
    return items.filter((r) => r.category === activeCategory);
  }, [items, activeCategory]);

  return (
    <>
      {/* Header — calm, reassuring */}
      <section className="relative overflow-hidden bg-ink px-6 pt-32 pb-24 text-paper">
        <div className="bg-grain absolute inset-0 opacity-40" />
        <div
          className="pointer-events-none absolute -left-32 bottom-0 h-[28rem] w-[28rem] rounded-full opacity-20 blur-3xl"
          style={{ background: "radial-gradient(circle, #2f5d4a, transparent 70%)" }}
        />
        <div className="relative mx-auto max-w-7xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-paper/20 px-4 py-1.5 text-[12px] font-semibold uppercase tracking-[0.2em] text-sage-light">
            <LifeBuoy className="h-3.5 w-3.5" />
            Ressources d&apos;aide
          </span>
          <h1 className="mt-6 max-w-3xl font-display text-4xl font-semibold leading-[1.05] lg:text-6xl">
            Vous n&apos;êtes pas seul·e.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-paper/70">
            Des lignes d&apos;écoute gratuites, des associations et des
            conseils existent pour vous accompagner, vous ou un proche. Chaque
            contact ci-dessous est gratuit et confidentiel.
          </p>

          {/* Reassurance row */}
          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            {[
              {
                icon: ShieldCheck,
                label: "Confidentiel",
                text: "Vos échanges restent privés.",
              },
              {
                icon: Heart,
                label: "Sans jugement",
                text: "Une écoute bienveillante et neutre.",
              },
              {
                icon: Phone,
                label: "Gratuit",
                text: "Aucun frais, aucun engagement.",
              },
            ].map(({ icon: Icon, label, text }) => (
              <div
                key={label}
                className="flex items-center gap-3 rounded-xl border border-paper/12 bg-paper/5 px-4 py-3"
              >
                <Icon className="h-5 w-5 shrink-0 text-sage-light" strokeWidth={1.8} />
                <div className="leading-tight">
                  <p className="text-[14px] font-semibold text-paper">{label}</p>
                  <p className="text-[12px] text-paper/60">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency note */}
      <div className="border-b border-clay/15 bg-clay/5 px-6 py-4">
        <div className="mx-auto flex max-w-7xl items-start gap-3">
          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-clay/15 text-clay">
            <Phone className="h-3.5 w-3.5" strokeWidth={2.2} />
          </span>
          <p className="text-[13.5px] leading-relaxed text-ink-700">
            <span className="font-semibold text-clay">En urgence vitale,</span>{" "}
            composez le <span className="font-semibold">112</span> (urgence
            européenne) ou le <span className="font-semibold">15</span> (SAMU).
            Si vous ou un proche êtes en danger immédiat, ne prenez pas de
            risque&nbsp;: appelez les secours.
          </p>
        </div>
      </div>

      {/* Controls + grid */}
      <section className="px-6 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl">
          {/* Filter bar */}
          <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="font-display text-2xl font-semibold text-ink">
                Annuaire d&apos;aide
              </h2>
              <p className="mt-1 text-[14px] text-muted">
                Filtrez par type de ressource pour trouver le bon interlocuteur.
              </p>
            </div>
            <div className="no-scrollbar flex items-center gap-2 overflow-x-auto">
              {categories.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`shrink-0 rounded-full px-4 py-2 text-[13px] font-semibold capitalize transition-all duration-300 ${
                      active
                        ? "bg-emerald text-paper shadow-sm"
                        : "bg-ink/5 text-muted hover:bg-emerald/10 hover:text-emerald"
                    }`}
                  >
                    {cat === "all" ? "Toutes" : cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* States */}
          {error ? (
            <ErrorState message={error} onRetry={() => fetchResources()} />
          ) : loading ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <ResourceCardSkeleton key={i} />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <EmptyState
              icon="lifebuoy"
              title={
                items.length === 0
                  ? "Aucune ressource disponible"
                  : "Aucune ressource dans cette catégorie"
              }
              message={
                items.length === 0
                  ? "Notre équipe référence actuellement des lignes d'écoute et des associations. Revenez bientôt pour consulter l'annuaire complet."
                  : "Essayez une autre catégorie pour voir plus de ressources."
              }
              action={
                activeCategory !== "all" ? (
                  <button
                    type="button"
                    onClick={() => setActiveCategory("all")}
                    className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[14px] font-semibold text-paper transition-colors hover:bg-ink-700"
                  >
                    Voir toutes les ressources
                  </button>
                ) : undefined
              }
            />
          ) : (
            <>
              <p className="mb-6 text-[13px] font-medium text-muted">
                {filtered.length} ressource{filtered.length > 1 ? "s" : ""}{" "}
                d&apos;aide
              </p>
              <RevealGroup className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filtered.map((resource) => (
                  <RevealItem key={resource.id}>
                    <ResourceCard resource={resource} />
                  </RevealItem>
                ))}
              </RevealGroup>
            </>
          )}
        </div>
      </section>

      {/* Closing band — gentle nudge toward articles */}
      <section className="px-6 pb-20">
        <Reveal className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-3xl border border-ink/10 bg-paper-100/60 p-10 sm:p-14">
            <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <h2 className="font-display text-3xl font-semibold leading-tight text-ink">
                  Mieux comprendre pour mieux agir
                </h2>
                <p className="mt-3 text-[16px] leading-relaxed text-muted">
                  Au-delà de l&apos;aide immédiate, nos articles vous aident à
                  comprendre les mécanismes de l&apos;addiction et à retrouver
                  un équilibre, à votre rythme.
                </p>
              </div>
              <Link
                href="/articles"
                className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-ink px-6 py-3 text-[14px] font-semibold text-paper transition-transform hover:scale-105"
              >
                Lire les articles
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
