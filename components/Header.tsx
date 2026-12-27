"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import { company, type Locale } from "@/content/company";

export function Header({ nav, locale }: { nav: Dictionary["nav"]; locale: Locale }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const other = locale === "en" ? "ta" : "en";
  const links = (["about", "services", "portfolio", "faq", "contact"] as const).map((k) => ({ href: `/${locale}/${k}`, label: nav[k] }));
  const swap = pathname.replace(/^\/(en|ta)/, `/${other}`);
  const item = (href: string) => (pathname.startsWith(href) ? "text-bronze-deep underline underline-offset-8" : "hover:text-bronze-deep");

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-background/95 border-b border-stone">
      <div className="wrap h-20 flex items-center justify-between gap-6">
        <Link href={`/${locale}`} onClick={() => setOpen(false)} className="shrink-0">
          <Image src="/images/srt-logo.png" alt={company.name} width={360} height={278} priority className="h-14 w-auto" />
        </Link>
        <nav className="hidden lg:flex items-center gap-8 text-[0.95rem]">
          {links.map((l) => <Link key={l.href} href={l.href} className={item(l.href)}>{l.label}</Link>)}
          <Link href={swap} lang={other} className="border border-bronze text-bronze-deep px-4 py-2 hover:bg-bronze hover:text-white transition-colors">{nav.other}</Link>
        </nav>
        <div className="lg:hidden flex items-center gap-3">
          <Link href={swap} lang={other} className="px-2 py-3 text-bronze-deep">{nav.other}</Link>
          <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="border border-foreground/40 px-4 py-2.5">{nav.menu}</button>
        </div>
      </div>
      {open && (
        <nav className="lg:hidden bg-background border-t border-stone wrap py-4 flex flex-col">
          {links.map((l) => <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-3 text-lg border-b border-stone last:border-0">{l.label}</Link>)}
        </nav>
      )}
    </header>
  );
}
