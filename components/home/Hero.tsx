import Link from "next/link";
import { ArrowRight, LifeBuoy, BookOpen } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-paper bg-grain">
      {/* ambient gradient wash */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 -top-24 h-[28rem] w-[28rem] rounded-full bg-emerald/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 -left-24 h-[26rem] w-[26rem] rounded-full bg-clay/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl gap-14 px-6 pb-20 pt-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 lg:pb-28 lg:pt-24">
        {/* Left — statement */}
        <div className="flex flex-col justify-center">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald/25 bg-emerald/8 px-4 py-1.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-emerald">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald" />
            </span>
            Prévention · Information · Ressources
          </span>

          <h1 className="mt-6 font-display text-[2.6rem] font-semibold leading-[1.04] tracking-tight text-ink sm:text-6xl lg:text-[4.1rem]">
            Comprendre les risques du hentai,{" "}
            <span className="relative whitespace-nowrap text-emerald">
              en parler
              <svg
                aria-hidden
                viewBox="0 0 220 14"
                className="absolute -bottom-2 left-0 h-3 w-full text-emerald/40"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 9 C 60 2, 160 2, 218 8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>{" "}
            sans tabou.
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted">
            HentaiBan informe et prévient : des articles clairs, des
            témoignages et des ressources d&apos;aide pour les jeunes, les
            parents et les professionnels de santé.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              href="/articles"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[15px] font-semibold text-paper transition-all duration-300 hover:bg-emerald hover:shadow-lg hover:shadow-emerald/20"
            >
              <BookOpen className="h-4 w-4" />
              Lire les articles
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/ressources"
              className="group inline-flex items-center gap-2 rounded-full border border-ink/15 bg-paper px-6 py-3.5 text-[15px] font-semibold text-ink transition-all duration-300 hover:border-emerald/40 hover:text-emerald"
            >
              <LifeBuoy className="h-4 w-4" />
              Trouver de l&apos;aide
            </Link>
          </div>

          {/* trust row */}
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-[13px] text-muted">
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald" />
              Sources vérifiées
            </span>
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-clay" />
              Témoignages anonymisés
            </span>
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              Accès libre &amp; gratuit
            </span>
          </div>
        </div>

        {/* Right — quick-access panel */}
        <div className="relative flex items-center">
          <div className="animate-drift w-full rounded-[1.75rem] border border-ink/10 bg-gradient-to-br from-ink to-ink-700 p-7 text-paper shadow-2xl shadow-ink/20">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-sage-light">
                Vous cherchez de l&apos;aide&nbsp;?
              </span>
              <LifeBuoy className="h-5 w-5 text-emerald-soft" />
            </div>

            <p className="mt-4 font-display text-2xl font-semibold leading-snug">
              Vous n&apos;êtes pas seul·e.
            </p>
            <p className="mt-2 text-[14px] leading-relaxed text-paper/70">
              Des lignes d&apos;écoute gratuites et confidentielles sont
              disponibles, à toute heure.
            </p>

            <div className="mt-6 space-y-2.5">
              {[
                { label: "Articles & prévention", href: "/articles", tone: "emerald" },
                { label: "Témoignages", href: "/#temoignages", tone: "clay" },
                { label: "Ressources d'aide", href: "/ressources", tone: "gold" },
              ].map((l) => (
                <Link
                  key={l.label}
                  href={l.href}
                  className="group flex items-center justify-between rounded-xl bg-paper/5 px-4 py-3 text-[14px] font-medium transition-colors hover:bg-paper/12"
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`h-2 w-2 rounded-full ${
                        l.tone === "emerald"
                          ? "bg-emerald-soft"
                          : l.tone === "clay"
                            ? "bg-clay"
                            : "bg-gold"
                      }`}
                    />
                    {l.label}
                  </span>
                  <ArrowRight className="h-4 w-4 text-paper/50 transition-all duration-300 group-hover:translate-x-1 group-hover:text-paper" />
                </Link>
              ))}
            </div>

            <div className="mt-6 rounded-xl border border-emerald/30 bg-emerald/10 p-4">
              <p className="text-[12px] font-semibold uppercase tracking-wider text-sage-light">
                Urgence
              </p>
              <p className="mt-1 text-[13px] leading-relaxed text-paper/80">
                Situation de danger immédiat&nbsp;? Appelez le{" "}
                <span className="font-semibold text-paper">112</span> (urgence
                européenne) ou le{" "}
                <span className="font-semibold text-paper">119</span> (enfance en
                danger).
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
