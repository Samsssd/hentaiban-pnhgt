import { Phone, ExternalLink, MapPin } from "lucide-react";
import type { Resource } from "@/lib/supabase/tables";

const CATEGORY_STYLES: Record<string, string> = {
  "Numéro d'écoute": "bg-emerald/12 text-emerald",
  Écoute: "bg-emerald/12 text-emerald",
  Association: "bg-clay/12 text-clay",
  Conseil: "bg-gold/15 text-gold",
  default: "bg-ink/8 text-ink-700",
};

function chipClass(category?: string | null) {
  if (!category) return CATEGORY_STYLES.default;
  return (
    CATEGORY_STYLES[category] ??
    (category.toLowerCase().includes("écoute") ||
    category.toLowerCase().includes("numero")
      ? CATEGORY_STYLES["Numéro d'écoute"]
      : CATEGORY_STYLES.default)
  );
}

/**
 * Resource card for help contacts: hotlines, associations, advice.
 * Emphasises the contact_info so it is scannable in a crisis.
 */
export function ResourceCard({ resource }: { resource: Resource }) {
  const hasUrl = resource.url && resource.url.trim().length > 0;

  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-ink/10 bg-paper p-6 transition-all duration-400 hover:-translate-y-1 hover:border-emerald/30 hover:shadow-xl hover:shadow-emerald/5">
      {/* Accent rail */}
      <span className="absolute left-0 top-6 h-12 w-1 rounded-r-full bg-emerald transition-all duration-400 group-hover:h-16" />

      <div className="mb-4 flex items-center justify-between">
        {resource.category ? (
          <span
            className={`rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${chipClass(
              resource.category,
            )}`}
          >
            {resource.category}
          </span>
        ) : (
          <span />
        )}
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald/10 text-emerald transition-colors group-hover:bg-emerald group-hover:text-paper">
          <Phone className="h-4 w-4" strokeWidth={2.2} />
        </span>
      </div>

      <h3 className="font-display text-xl font-semibold leading-tight text-ink">
        {resource.name}
      </h3>

      {resource.description && (
        <p className="mt-2 text-[14px] leading-relaxed text-muted">
          {resource.description}
        </p>
      )}

      <div className="mt-5 rounded-xl bg-paper-100/70 p-3.5">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
          Contact
        </p>
        <p className="mt-0.5 font-display text-lg font-semibold text-emerald">
          {resource.contact_info}
        </p>
      </div>

      <div className="mt-auto flex items-center justify-between pt-5">
        <span className="flex items-center gap-1.5 text-[12px] text-muted">
          <MapPin className="h-3.5 w-3.5" />
          Aide &amp; écoute
        </span>
        {hasUrl && (
          <a
            href={resource.url!}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[13px] font-semibold text-emerald transition-colors hover:text-emerald-soft"
          >
            Visiter le site
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
    </div>
  );
}
