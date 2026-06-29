import Link from "next/link";
import { ArrowUpRight, Clock, User } from "lucide-react";
import { formatDate, readingTime, initials } from "@/lib/utils";
import type { Post } from "@/lib/supabase/tables";

/**
 * Editorial article card. Renders a tasteful gradient placeholder
 * when no image is supplied. Supports a larger `featured` variant.
 */
export function ArticleCard({
  post,
  featured = false,
}: {
  post: Post;
  featured?: boolean;
}) {
  const href = `/articles/${post.id}`;
  const excerpt =
    post.body?.replace(/[#*>`_-]/g, "").replace(/\s+/g, " ").trim() ?? "";

  return (
    <Link
      href={href}
      className="group flex flex-col overflow-hidden rounded-2xl border border-ink/10 bg-paper transition-all duration-500 hover:-translate-y-1 hover:border-ink/20 hover:shadow-xl hover:shadow-ink/5"
    >
      {/* Visual */}
      <div
        className={`relative w-full overflow-hidden ${
          featured ? "aspect-[16/9]" : "aspect-[4/3]"
        }`}
      >
        {post.image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.image_url}
            alt={post.title}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-emerald/15 via-sage/20 to-clay/15">
            <span className="font-display text-5xl font-semibold text-emerald/40">
              {post.title?.charAt(0) ?? "H"}
            </span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-ink/30 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        {post.category && (
          <span className="absolute left-4 top-4 rounded-full bg-paper/90 px-3 py-1 text-[12px] font-semibold uppercase tracking-wider text-emerald backdrop-blur-sm">
            {post.category}
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-center gap-3 text-[12px] text-muted">
          {post.author_id && (
            <span className="flex items-center gap-1.5">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-ink/10 text-[9px] font-bold uppercase text-ink">
                {initials(post.author_id)}
              </span>
              <span className="font-medium">{post.author_id}</span>
            </span>
          )}
          {post.created_at && (
            <>
              <span className="h-1 w-1 rounded-full bg-muted/40" />
              <time dateTime={post.created_at}>{formatDate(post.created_at)}</time>
            </>
          )}
        </div>

        <h3
          className={`font-display font-semibold leading-tight text-ink transition-colors group-hover:text-emerald ${
            featured ? "text-2xl" : "text-xl"
          }`}
        >
          {post.title}
        </h3>

        {excerpt && (
          <p
            className={`mt-2 text-[15px] leading-relaxed text-muted ${
              featured ? "line-clamp-3" : "line-clamp-2"
            }`}
          >
            {excerpt}
          </p>
        )}

        <div className="mt-4 flex items-center justify-between border-t border-ink/5 pt-4">
          <span className="flex items-center gap-1.5 text-[13px] font-medium text-emerald">
            <User className="hidden h-3.5 w-3.5" />
            Lire l&apos;article
          </span>
          <span className="flex items-center gap-3 text-[12px] text-muted">
            {post.body && (
              <span className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {readingTime(post.body)}
              </span>
            )}
            <ArrowUpRight className="h-4 w-4 text-muted transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald" />
          </span>
        </div>
      </div>
    </Link>
  );
}
