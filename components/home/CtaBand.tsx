import Link from "next/link";
import { ArrowRight, HeartHandshake } from "lucide-react";
import { Reveal } from "@/components/Reveal";

export function CtaBand() {
  return (
    <section className="bg-paper px-6 py-20 lg:py-28">
      <Reveal className="mx-auto max-w-5xl">
        <div className="relative overflow-hidden rounded-[2rem] border border-emerald/20 bg-gradient-to-br from-emerald to-emerald-soft px-8 py-14 text-center text-paper lg:px-16 lg:py-20">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-paper/10 blur-2xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-gold/20 blur-3xl"
          />
          <span className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-paper/15">
            <HeartHandshake className="h-7 w-7" strokeWidth={1.8} />
          </span>
          <h2 className="relative mt-6 font-display text-3xl font-semibold leading-tight lg:text-4xl">
            Vous n&apos;êtes pas seul·e — parler, c&apos;est déjà agir.
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-[16px] leading-relaxed text-paper/80">
            Si vous ou un proche êtes concerné·e, des lignes d&apos;écoute
            gratuites et confidentielles sont là, sans jugement, à toute heure.
          </p>
          <Link
            href="/ressources"
            className="group relative mt-8 inline-flex items-center gap-2 rounded-full bg-paper px-7 py-3.5 text-[15px] font-semibold text-emerald transition-all duration-300 hover:gap-3 hover:shadow-xl hover:shadow-ink/20"
          >
            Accéder aux ressources d&apos;aide
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
