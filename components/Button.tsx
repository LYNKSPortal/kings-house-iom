import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "gold" | "outline" | "outline-light" | "ghost";

const base =
  "inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-[0.8125rem] font-medium uppercase tracking-[0.18em] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-3";

const variants: Record<Variant, string> = {
  primary:
    "bg-ink text-cream hover:bg-ink-soft focus-visible:outline-gold-deep",
  gold:
    "bg-gold text-ink hover:bg-gold-soft focus-visible:outline-ink",
  outline:
    "border border-ink/30 text-ink hover:border-ink hover:bg-ink hover:text-cream focus-visible:outline-ink",
  "outline-light":
    "border border-cream/50 text-cream hover:border-cream hover:bg-cream hover:text-ink focus-visible:outline-gold",
  ghost:
    "text-ink underline decoration-gold-deep decoration-2 underline-offset-8 hover:decoration-ink px-0 py-0 tracking-[0.14em]",
};

interface CommonProps {
  variant?: Variant;
  children: ReactNode;
  className?: string;
}

export function ButtonLink({
  href,
  variant = "primary",
  children,
  className = "",
  ...rest
}: CommonProps & { href: string } & Omit<ComponentProps<typeof Link>, "href">) {
  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {children}
    </Link>
  );
}

export function ButtonExternal({
  href,
  variant = "primary",
  children,
  className = "",
}: CommonProps & { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${variants[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
