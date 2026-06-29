"use client";

import Link from "next/link";
import { LifeBuoy, BookOpen, Info, ArrowUpRight, Shield } from "lucide-react";
import { Logo } from "@/components/Logo";

const FOOTER_LINKS = [
  {
    title: "Explorer",
    links: [
      { href: "/articles", label: "Articles" },
      { href: "/ressources", label: "Ressources d'aide" },
      { href: "/a-propos", label: "À propos" },
    ],
  },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-24 border-t border-ink/10 bg-ink text-paper">
      <div className="bg-grain opacity-[0.04]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
          <div className="grid gap-12 md:grid-cols-12">
            {/* Brand + mission */}
            <div className="md:col-span-5">
              <Link
                href="/"
                className="inline-flex items-center gap-2.5"
                aria-label="HentaiBan — accueil"
              >
                <span className="relative inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-paper/10 ring-1 ring-paper/15">
                  <img
                    src="https://d2w5g74r7hbhjx.cloudfront.net/app_8445b0a0/branding/logo/c2eecf4041c67353mqza32kg.png"
                    alt=""
                    width={26}
                    height={26}
                    className="h-[26px] w-[26px] object-contain"
                  />
                </span>
                <span className="flex flex-col leading-none">
                  <span className="font-display text-lg font-semibold tracking-tight">
                    HentaiBan
                  </span>
                  <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-paper/50">
                    Prévention &amp; info
                  </span>
                </span>
              </Link>
              <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-paper/60">
                Un espace d&apos;information indépendant pour comprendre les
                risques liés au hentai et trouver, sans jugement, des ressources
                d&apos;aide adaptées.
              </p>
              <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-emerald/20 px-3.5 py-1.5 text-[13px] font-medium text-sage-light ring-1 ring-emerald/30">
                <Shield className="h-3.5 w-3.5" strokeWidth={2.2} />
                Contenu à vocation préventive
              </div>
            </div>

            {/* Links */}
            <div className="md:col-span-3 md:col-start-7">
              <h3 className="text-[12px] font-semibold uppercase tracking-[0.18em] text-paper/40">
                Explorer
              </h3>
              <ul className="mt-4 space-y-3">
                {FOOTER_LINKS[0].links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-1.5 text-[15px] text-paper/70 transition-colors hover:text-paper"
                    >
                      {link.label}
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick help */}
            <div className="md:col-span-3 md:col-start-10">
              <h3 className="text-[12px] font-semibold uppercase tracking-[0.18em] text-paper/40">
                Besoin d&apos;aide
              </h3>
              <ul className="mt-4 space-y-3 text-[15px] text-paper/70">
                <li className="flex items-start gap-2.5">
                  <LifeBuoy className="mt-0.5 h-4 w-4 shrink-0 text-emerald-soft" />
                  <Link href="/ressources" className="hover:text-paper">
                    Numéros d&apos;écoute
                  </Link>
                </li>
                <li className="flex items-start gap-2.5">
                  <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <Link href="/articles" className="hover:text-paper">
                    Comprendre les risques
                  </Link>
                </li>
                <li className="flex items-start gap-2.5">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-clay" />
                  <Link href="/a-propos" className="hover:text-paper">
                    Notre démarche
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Disclaimer + copyright */}
          <div className="mt-14 flex flex-col gap-4 border-t border-paper/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl text-[13px] leading-relaxed text-paper/45">
              HentaiBan est un site d&apos;information et de prévention. Il ne
              remplace pas une consultation médicale ou psychologique
              professionnelle. En cas de détresse, contactez une ligne
              d&apos;écoute ou le 112.
            </p>
            <p className="shrink-0 text-[13px] text-paper/45">
              © {year} HentaiBan. Tous droits réservés.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
