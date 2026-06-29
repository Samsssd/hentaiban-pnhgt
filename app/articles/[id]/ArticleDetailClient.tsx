"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Clock,
  Calendar,
  User,
  Share2,
  LifeBuoy,
} from "lucide-react";
import { supabase } from "@/lib/supabase/client";
import { TABLES, type Post } from "@/lib/supabase/tables";
import { postInsertSchema } from "@/lib/schemas/post";
import { formatDate, readingTime, initials } from "@/lib/utils";
import { ErrorState } from "@/components/States";
import { Reveal } from "@/components/Reveal";

type FetchState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "empty" }
  | { status: "ok"; post: Post };

export function ArticleDetailClient({ id }: { id: string }) {
  const [state, setState] = useState<FetchState>({ status: "loading" });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let active = true;
    setState({ status: "loading" });

    (async () => {
      try {
        const { data, error } = await supabase
          .from(TABLES.posts)
          .select("*")
          .eq("id", id)
          .eq("status", "published")
          .maybeSingle();

        if (!active) return;
        if (error) {
          setState({
            status: "error",
            message:
              error.message ??
              "Impossible de charger cet article pour le moment.",
          });
          return;
        }
        if (!data) {
          setState({ status: "empty" });
          return;
        }
        // Validate the row shape before trusting it.
        const parsed = postInsertSchema.safeParse(data);
        if (!parsed.success) {
          setState({
            status: "error",
            message: "Le contenu de cet article est invalide.",
          });
          return;
        }
        setState({ status: "ok", post: data as Post });
      } catch (err) {
        if (!active) return;
        setState({
          status: "error",
          message:
            err instanceof Error
              ? err.message
              : "Une erreur inattendue est survenue.",
        });
      }
    })();

    return () => {
      active = false;
    };
  }, [id]);

  async function handleShare() {
    try {
      if (navigator.share) {
        await navigator.share({ title: window.document.title, url: window.location.href });
        return;
      }
    } catch {
      /* user cancelled — fall through to clipboard */
    }
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  }

  if (state.status === "loading") {
    return (
      <div className="px-6 pt-32 pb-24">
        <div className="mx-auto max-w-3xl">
          <div className="h-4 w-24 animate-pulse rounded bg-ink/10" />
          <div className="mt-6 h-10 w-3/4 animate-pulse rounded bg-ink/10" />
          <div className="mt-3 h-10 w-1/2 animate-pulse rounded bg-ink/10" />
          <div className="mt-8 aspect-[16/9] w-full animate-pulse rounded-2xl bg-ink/8" />
          <div className="mt-10 space-y-4">
            {Array.from({ length: 10 }).map((_, i) => (
              <div
                key={i}
                className="h-4 w-full animate-pulse rounded bg-ink/8"
                style={{ width: i === 3 ? "60%" : "100%" }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (state.status === "error") {
    return (
      <div className="px-6 pt-32 pb-24">
        <div className="mx-auto max-w-3xl">
          <ErrorState message={state.message} />
          <div className="mt-6 text-center">
            <Link
              href="/articles"
              className="inline-flex items-center gap-2 text-[14px] font-semibold text-emerald hover:text-emerald-soft"
            >
              <ArrowLeft className="h-4 w-4" />
              Retour aux articles
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (state.status === "empty") {
    return (
      <div className="px-6 pt-32 pb-24">
        <div className="mx-auto flex max-w-3xl flex-col items-center rounded-2xl border border-dashed border-ink/15 bg-paper-100/40 px-6 py-16 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ink/8 text-muted">
            <Calendar className="h-6 w-6" strokeWidth={1.8} />
          </span>
          <h2 className="mt-5 font-display text-2xl font-semibold text-ink">
            Article introuvable
          </h2>
          <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-muted">
            Cet article n&apos;existe plus, n&apos;a pas encore été publié, ou
            le lien est incorrect.
          </p>
          <Link
            href="/articles"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[14px] font-semibold text-paper transition-colors hover:bg-ink-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Voir tous les articles
          </Link>
        </div>
      </div>
    );
  }

  const { post } = state;
  const paragraphs = (post.body ?? "").split(/\n\n+/);

  return (
    <article className="pb-24">
      {/* Breadcrumb */}
      <div className="px-6 pt-28">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/articles"
            className="inline-flex items-center gap-2 text-[13px] font-semibold text-muted transition-colors hover:text-emerald"
          >
            <ArrowLeft className="h-4 w-4" />
            Tous les articles
          </Link>
        </div>
      </div>

      {/* Header */}
      <header className="px-6 pt-8">
        <Reveal className="mx-auto max-w-3xl">
          {post.category && (
            <span className="inline-flex items-center rounded-full bg-emerald/12 px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-wider text-emerald">
              {post.category}
            </span>
          )}
          <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.08] text-ink sm:text-5xl">
            {post.title}
          </h1>

          {/* Meta */}
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-ink/8 py-4 text-[13px] text-muted">
            {post.author_id && (
              <span className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink/10 text-[10px] font-bold uppercase text-ink">
                  {initials(post.author_id)}
                </span>
                <span className="font-medium text-ink">{post.author_id}</span>
              </span>
            )}
            {post.created_at && (
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4" />
                <time dateTime={post.created_at}>
                  {formatDate(post.created_at)}
                </time>
              </span>
            )}
            {post.body && (
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                {readingTime(post.body)}
              </span>
            )}
            <button
              type="button"
              onClick={handleShare}
              className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-ink/12 px-3.5 py-1.5 font-semibold text-ink transition-colors hover:border-emerald/40 hover:text-emerald"
            >
              <Share2 className="h-3.5 w-3.5" />
              {copied ? "Lien copié" : "Partager"}
            </button>
          </div>
        </Reveal>
      </header>

      {/* Cover image */}
      {post.image_url && (
        <Reveal className="px-6 pt-10" delay={0.1}>
          <div className="mx-auto max-w-4xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.image_url}
              alt={post.title}
              className="aspect-[16/9] w-full rounded-2xl object-cover shadow-lg shadow-ink/5"
            />
          </div>
        </Reveal>
      )}

      {/* Body */}
      <div className="px-6 pt-12">
        <Reveal className="mx-auto max-w-3xl" delay={0.15}>
          {paragraphs.length > 0 && paragraphs[0] ? (
            <p className="font-display text-xl leading-relaxed text-ink-700 first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-6xl first-letter:font-semibold first-letter:leading-[0.8] first-letter:text-emerald">
              {paragraphs[0]}
            </p>
          ) : null}

          <div className="article-body mt-8 text-[17px] leading-[1.8] text-ink-700">
            {paragraphs.slice(1).map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Footer of article: help CTA */}
      <div className="px-6 pt-16">
        <Reveal className="mx-auto max-w-3xl" delay={0.1}>
          <div className="relative overflow-hidden rounded-2xl bg-ink p-8 text-paper sm:p-10">
            <div className="bg-grain absolute inset-0 opacity-30" />
            <div className="relative flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald/20 text-sage-light">
                  <LifeBuoy className="h-5 w-5" strokeWidth={1.8} />
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold">
                    Besoin d&apos;en parler&nbsp;?
                  </h3>
                  <p className="mt-1 max-w-md text-[14px] text-paper/70">
                    Si cet article résonne avec votre situation, des
                    professionnels sont là pour vous écouter, sans jugement.
                  </p>
                </div>
              </div>
              <Link
                href="/ressources"
                className="shrink-0 rounded-full bg-paper px-5 py-2.5 text-[14px] font-semibold text-ink transition-transform hover:scale-105"
              >
                Voir les ressources d&apos;aide
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </article>
  );
}
