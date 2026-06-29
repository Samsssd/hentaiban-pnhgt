import { Quote } from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";

const TESTIMONIALS = [
  {
    quote:
      "J'ai commencé au lycée, c'est vite devenu quotidien. HentaiBan m'a aidé à comprendre que ce n'était pas un échec personnel, mais une dépendance reconnue. J'ai osé en parler à un professionnel.",
    name: "Lucas",
    meta: "22 ans · étudiant",
    accent: "emerald",
  },
  {
    quote:
      "En tant que parent, j'étais perdu. Les articles m'ont donné les mots pour aborder le sujet avec mon fils sans le juger. Le dialogue s'est ouvert.",
    name: "Sophie",
    meta: "maman de deux adolescents",
    accent: "clay",
  },
  {
    quote:
      "Je suis éducateur spécialisé. Je recommande souvent les ressources de HentaiBan aux familles : claires, bienveillantes et sans culpabilisation.",
    name: "Karim",
    meta: "éducateur · 38 ans",
    accent: "gold",
  },
] as const;

const ACCENTS: Record<string, string> = {
  emerald: "text-emerald",
  clay: "text-clay",
  gold: "text-gold",
};

export function Testimonials() {
  return (
    <section id="temoignages" className="relative scroll-mt-24 bg-ink py-20 text-paper lg:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-grain opacity-40"
      />
      <div className="relative mx-auto max-w-7xl px-6">
        <Reveal className="max-w-2xl">
          <span className="text-[12px] font-semibold uppercase tracking-[0.22em] text-emerald-soft">
            Témoignages
          </span>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-tight lg:text-5xl">
            Des voix, des parcours, de l&apos;espoir
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-paper/65">
            Des personnes concernées — jeunes, parents, professionnels —
            partagent comment l&apos;information et l&apos;aide ont changé leur
            trajectoire. Prénoms modifiés, recueillis avec accord.
          </p>
        </Reveal>

        <RevealGroup className="mt-14 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <RevealItem key={i}>
              <figure className="flex h-full flex-col rounded-[1.5rem] border border-paper/12 bg-paper/5 p-7 backdrop-blur-sm transition-colors duration-400 hover:border-paper/25">
                <Quote
                  className={`h-8 w-8 ${ACCENTS[t.accent]}`}
                  fill="currentColor"
                  strokeWidth={0}
                />
                <blockquote className="mt-5 flex-1 text-[16px] leading-relaxed text-paper/85">
                  « {t.quote} »
                </blockquote>
                <figcaption className="mt-6 border-t border-paper/12 pt-5">
                  <p className="font-display text-lg font-semibold text-paper">
                    {t.name}
                  </p>
                  <p className="mt-0.5 text-[13px] text-paper/55">{t.meta}</p>
                </figcaption>
              </figure>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
