import { AlertTriangle, RefreshCw, BookOpen, LifeBuoy } from "lucide-react";

/** Skeleton matching the ArticleCard layout. */
export function ArticleCardSkeleton() {
  return (
    <div className="flex animate-pulse flex-col overflow-hidden rounded-2xl border border-ink/10 bg-paper">
      <div className="aspect-[4/3] w-full bg-ink/8" />
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 h-3 w-24 rounded bg-ink/8" />
        <div className="h-6 w-4/5 rounded bg-ink/10" />
        <div className="mt-3 h-4 w-full rounded bg-ink/6" />
        <div className="mt-2 h-4 w-2/3 rounded bg-ink/6" />
        <div className="mt-5 h-px w-full bg-ink/6" />
        <div className="mt-4 h-3 w-20 rounded bg-ink/8" />
      </div>
    </div>
  );
}

/** Skeleton matching the ResourceCard layout. */
export function ResourceCardSkeleton() {
  return (
    <div className="flex animate-pulse flex-col rounded-2xl border border-ink/10 bg-paper p-6">
      <div className="mb-4 flex items-center justify-between">
        <div className="h-5 w-24 rounded-full bg-ink/8" />
        <div className="h-9 w-9 rounded-full bg-ink/8" />
      </div>
      <div className="h-6 w-3/4 rounded bg-ink/10" />
      <div className="mt-3 h-4 w-full rounded bg-ink/6" />
      <div className="mt-2 h-4 w-5/6 rounded bg-ink/6" />
      <div className="mt-5 h-16 w-full rounded-xl bg-ink/6" />
    </div>
  );
}

export function EmptyState({
  icon = "book",
  title,
  message,
  action,
}: {
  icon?: "book" | "lifebuoy";
  title: string;
  message: string;
  action?: React.ReactNode;
}) {
  const Icon = icon === "lifebuoy" ? LifeBuoy : BookOpen;
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-ink/15 bg-paper-100/40 px-6 py-16 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald/10 text-emerald">
        <Icon className="h-6 w-6" strokeWidth={1.8} />
      </span>
      <h3 className="mt-5 font-display text-xl font-semibold text-ink">
        {title}
      </h3>
      <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-muted">
        {message}
      </p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

export function ErrorState({
  message,
  onRetry,
}: {
  message?: string;
  onRetry?: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-clay/25 bg-clay/5 px-6 py-14 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-clay/15 text-clay">
        <AlertTriangle className="h-6 w-6" strokeWidth={1.8} />
      </span>
      <h3 className="mt-5 font-display text-xl font-semibold text-ink">
        Une erreur est survenue
      </h3>
      <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-muted">
        {message ??
          "Impossible de charger le contenu pour le moment. Veuillez réessayer."}
      </p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[14px] font-semibold text-paper transition-colors hover:bg-ink-700"
        >
          <RefreshCw className="h-4 w-4" />
          Réessayer
        </button>
      )}
    </div>
  );
}
