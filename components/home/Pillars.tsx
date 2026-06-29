import { Activity, Brain, ShieldAlert } from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";

const PILLARS = [
  {
    icon: Activity,
    n: "01",
    title: "Addiction & dépendance",
    text: "La consommation compulsive de hentai peut créer une dépendance progressive, modifier la dopamine et enfermer dans un cycle difficile à briser seul.",
    accent: "emerald",
  },
  {
    icon: Brain,
    n: "02",
    title: "Impact psychologique",
    text: "Attentes déformées sur la intimacy, baisse de l'estime de soi, anxiété et troubles du sommeil : les effets sur la santé mentale sont réels et documentés.",
    accent: "clay",
  },
  {
    icon: ShieldAlert,
    n: "03",
    title: "Contenu illégal & mineurs",
    text: "Une partie du contenu relève de l'illégalité. Savoir reconnaître, dénoncer et se protéger est essentiel — pour soi comme pour les plus jeunes.",
    accent: "gold",
  },
] as const;

const ACCENTS: Record<string, { ring: string; bg: string; text: string; dot: string }> = {
  emerald: { ring: "group-hover:border-emerald/40", bg: "bg-emerald/12", text: "text-emerald", dot: "bg-emerald" },
  clay: { ring: "group-hover:border-clay/40", bg: "bg-clay/12", text: "text-clay", dot: "bg-clay" },
  gold: { ring: "group-hover:border-gold/50", bg: "bg-gold/15", text: "text-gold", dot: "bg-gold" },
};

export function Pillars() {
  return (
    <section className="relative border-t border-ink/8 bg-paper-100/40 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="max-w-2xl">
          <span className="text-[12px] font-semibold uppercase tracking-[0.22em] text-emerald">
            Pourquoi HentaiBan
          </span>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-ink lg:text-5xl">
            Trois familles de risques à comprendre
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Notre démarche n&apos;est pas moralisatrice : elle vise à donner les
            clés pour comprendre, repérer et agir face aux conséquences
            concrètes du hentai.
          </p>
        </Reveal>

        <RevealGroup className="mt-14 grid gap-6 md:grid-cols-3">
          {PILLARS.map((p) => {
            const a = ACCENTS[p.accent];
            const Icon = p.icon;
            return (
              <RevealItem key={p.n}>
                <article
                  className={`group relative flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-ink/10 bg-paper p-7 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-ink/5 ${a.ring}`}
                >
                  <span
                    aria-hidden
                    className="absolute right-5 top-5 font-display text-5xl font-semibold text-ink/6 transition-colors duration-500 group-hover:text-ink/10"
                  >
                    {p.n}
                  </span>
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${a.bg} ${a.text}`}
                  >
                    <Icon className="h-6 w-6" strokeWidth={1.8} />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-semibold text-ink">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">
                    {p.text}
                  </p>
                  <span
                    className={`mt-6 h-1 w-12 rounded-full ${a.dot} transition-all duration-500 group-hover:w-20`}
                  />
                </article>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
