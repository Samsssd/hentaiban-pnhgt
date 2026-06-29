import Link from "next/link";
import { cn } from "@/lib/utils";

const LOGO_URL =
  "https://d2w5g74r7hbhjx.cloudfront.net/app_8445b0a0/branding/logo/c2eecf4041c67353mqza32kg.png";

export function Logo({
  className,
  showWordmark = true,
}: {
  className?: string;
  showWordmark?: boolean;
}) {
  return (
    <Link
      href="/"
      className={cn("group flex items-center gap-2.5", className)}
      aria-label="HentaiBan — accueil"
    >
      <span className="relative inline-flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-ink ring-1 ring-ink/10 transition-transform duration-300 group-hover:scale-105">
        <img
          src={LOGO_URL}
          alt=""
          width={26}
          height={26}
          className="h-[26px] w-[26px] object-contain"
        />
      </span>
      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-lg font-semibold tracking-tight text-ink">
            HentaiBan
          </span>
          <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-muted">
            Prévention &amp; info
          </span>
        </span>
      )}
    </Link>
  );
}
