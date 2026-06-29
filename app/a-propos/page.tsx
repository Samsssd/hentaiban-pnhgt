import Link from "next/link";
import {
  Target,
  Eye,
  Scale,
  ShieldCheck,
  BookOpen,
  HeartHandshake,
  Lock,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";

export const metadata = {
  title: "À propos",
  description:
    "La mission de HentaiBan : informer le grand public sur les risques liés au hentai, sans jugement ni culpabilisation, et orienter vers une aide réelle.",
};

const VALUES = [
  {
    icon: Scale,
    title: "Nuance, pas jugement",
    text: "Nous refusons la morale punitive. Notre propos s'appuie sur des faits, des études et le vécu, pour que chacun puisse se situer librement.",
  },
  {
    icon: ShieldCheck,
    title: "Rigueur scientifique",
    text: "Chaque article distingue ce qui est établi, débattu ou incertain. Nous actualisons nos contenus lorsque les connaissances évoluent.",
  },
  {
    icon: HeartHandshake,
    title: "Orientation vers l'aide",
    text: "Informer ne suffit pas. Nous connectons systématiquement nos lecteurs à des ressources d'écoute et d'accompagnement réelles.",
  },
  {
    icon: Lock,
    title: "Confidentialité",
    text: "Aucune inscription, aucun formulaire, aucune trace. Vous lisez, vous repartez — votre parcours reste privé.",
  },
];

const PRINCIPLES = [
  "Ne jamais culpabiliser ni stigmatiser les personnes concernées",
  "Citer des sources vérifiables et distinguer fait et opinion",
  "Ne jamais reproduire ni décrire explicitement de contenu",
  "Proposer une issue, jamais un diagnostic",
  "Maintenir un langage accessible à un public adolescent",
];

export default function AboutPage() {
  return (
    <>
      {/* Mission hero */}
      <section className="relative overflow-hidden bg-ink px-6 pt-32 pb-24 text-paper">
        <div className="bg-grain absolute inset-0 opacity-40" />
        <div
          className="pointer-events-none absolute -right-20 top-10 h-96 w-96 rounded-full opacity-20 blur-3xl"
          style={{ background: "radial-gradient(circle, #2f5d4a, transparent 70%)" }}
        />
        <div className="relative mx-auto max-w-4xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-paper/20 px-4 py-1.5 text-[12px] font-semibold uppercase tracking-[0.2em] text-sage-light">
            À propos
          </span>
          <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.05] sm:text-5xl lg:text-6xl">
            Informer sans stigmatiser,
            <br />
            prévenir sans culpabiliser.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper/70">
            HentaiBan est un projet d&apos;éducation et de prévention. Face au
            manque d&apos;information fiable sur les risques liés au hentai —
            addiction, impacts psychologiques, normalisation de contenus
            extrêmes — nous publions des articles clairs et orientons vers une
            aide concrète.
          </p>
        </div>
      </section>

      {/* The problem we address */}
      <section className="px-6 py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald/12 px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-wider text-emerald">
              <Target className="h-3.5 w-3.5" />
              Notre raison d&apos;être
            </span>
            <h2 className="mt-5 font-display text-3xl font-semibold leading-tight text-ink lg:text-4xl">
              Un sujet peu traité,
              <br />
              des conséquences bien réelles.
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="space-y-6 text-[17px] leading-relaxed text-ink-700">
            <p>
              Le hentai est aujourd&apos;hui largement accessible, y compris
              aux plus jeunes. Pourtant, le grand public dispose de peu de
              repères pour en comprendre les effets : mécanismes
              d&apos;addiction, déformation des représentations intimes,
              banalisation de scénarios extrêmes, voire exposition à des
              contenus illégaux.
            </p>
            <p>
              Le silence qui entoure ce sujet laisse les personnes concernées
              — adolescentes, adultes, parents — seules face à leurs questions,
              souvent dans la honte. HentaiBan brise ce silence avec des
              contenus sérieux, mesurés et utiles.
            </p>
            <div className="not-prose mt-8 grid gap-4 sm:grid-cols-3">
              {[
                { stat: "0", label: "inscription requise" },
                { stat: "100%", label: "contenu gratuit" },
                { stat: "24/7", label: "accès aux ressources" },
              ].map(({ stat, label }) => (
                <div
                  key={label}
                  className="rounded-2xl border border-ink/10 bg-paper-100/50 p-5 text-center"
                >
                  <p className="font-display text-3xl font-semibold text-emerald">
                    {stat}
                  </p>
                  <p className="mt-1 text-[13px] text-muted">{label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values grid */}
      <section className="border-y border-ink/8 bg-paper-100/40 px-6 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <Reveal className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-clay/12 px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-wider text-clay">
              <Eye className="h-3.5 w-3.5" />
              Nos valeurs
            </span>
            <h2 className="mt-5 font-display text-3xl font-semibold leading-tight text-ink lg:text-4xl">
              Quatre principes guident chaque ligne publiée.
            </h2>
          </Reveal>

          <RevealGroup className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(({ icon: Icon, title, text }) => (
              <RevealItem key={title}>
                <div className="group flex h-full flex-col rounded-2xl border border-ink/10 bg-paper p-6 transition-all duration-400 hover:-translate-y-1 hover:border-emerald/30 hover:shadow-lg hover:shadow-emerald/5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald/10 text-emerald transition-colors group-hover:bg-emerald group-hover:text-paper">
                    <Icon className="h-5 w-5" strokeWidth={1.8} />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold leading-snug text-ink">
                    {title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-muted">
                    {text}
                  </p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Editorial charter */}
      <section className="px-6 py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-gold/15 px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-wider text-gold">
              <BookOpen className="h-3.5 w-3.5" />
              Charte éditoriale
            </span>
            <h2 className="mt-5 font-display text-3xl font-semibold leading-tight text-ink lg:text-4xl">
              Ce que nous nous engageons à respecter.
            </h2>
            <p className="mt-5 text-[16px] leading-relaxed text-muted">
              Notre ligne éditoriale n&apos;est pas une option : c&apos;est ce
              qui rend le propos crédible et respectueux des personnes
              concernées. Chaque article est validé selon ces critères.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="space-y-3">
              {PRINCIPLES.map((principle) => (
                <li
                  key={principle}
                  className="flex items-start gap-3 rounded-xl border border-ink/8 bg-paper p-4"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-emerald"
                    strokeWidth={2}
                  />
                  <span className="text-[15px] leading-relaxed text-ink-700">
                    {principle}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Who we are */}
      <section className="border-t border-ink/8 bg-ink px-6 py-20 text-paper lg:py-28">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-paper/20 px-4 py-1.5 text-[12px] font-semibold uppercase tracking-[0.2em] text-sage-light">
              Qui sommes-nous
            </span>
            <h2 className="mt-6 font-display text-3xl font-semibold leading-tight lg:text-4xl">
              Une initiative citoyenne,
              <br className="hidden sm:block" /> indépendante et bénévole.
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-paper/70">
              HentaiBan réunit des rédacteur·ices, des professionnel·les de
              santé mentale et des personnes concernées engagées pour une
              information de qualité. Nous ne dépendons d&apos;aucun annonceur
              et n&apos;avons aucun parti pris commercial.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="mt-12">
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { role: "Rédaction", desc: "Des articles clairs, sourcés et accessibles." },
                { role: "Conseil santé", desc: "Une relecture par des professionnel·les." },
                { role: "Veille", desc: "Un annuaire de ressources tenu à jour." },
              ].map(({ role, desc }) => (
                <div
                  key={role}
                  className="rounded-2xl border border-paper/12 bg-paper/5 p-6 text-left"
                >
                  <p className="font-display text-lg font-semibold text-paper">
                    {role}
                  </p>
                  <p className="mt-2 text-[14px] leading-relaxed text-paper/60">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20 lg:py-24">
        <Reveal className="mx-auto max-w-7xl">
          <div className="flex flex-col items-center justify-between gap-6 rounded-3xl border border-emerald/20 bg-emerald/5 p-10 text-center sm:p-14 lg:flex-row lg:text-left">
            <div>
              <h2 className="font-display text-3xl font-semibold leading-tight text-ink lg:text-4xl">
                Une question, un doute, un besoin d&apos;aide&nbsp;?
              </h2>
              <p className="mt-3 max-w-xl text-[16px] leading-relaxed text-muted">
                Parcourez nos articles ou consultez l&apos;annuaire de
                ressources d&apos;aide. Tout est gratuit et confidentiel.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <Link
                href="/articles"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-[14px] font-semibold text-paper transition-transform hover:scale-105"
              >
                Lire les articles
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/ressources"
                className="inline-flex items-center justify-center rounded-full border border-ink/15 px-6 py-3 text-[14px] font-semibold text-ink transition-colors hover:border-emerald/40 hover:text-emerald"
              >
                Ressources d&apos;aide
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
