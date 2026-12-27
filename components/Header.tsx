"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/content/company";

export function Header({ nav, locale }: { nav: Dictionary["nav"]; locale: Locale }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const other = locale === "en" ? "ta" : "en";
  const links = (["about", "services", "portfolio", "faq", "contact"] as const).map((k) => ({ href: `/${locale}/${k}`, label: nav[k] }));
  const swap = pathname.replace(/^\/(en|ta)/, `/${other}`);
  const item = (href: string) => (pathname.startsWith(href) ? "text-sky underline underline-offset-8" : "hover:text-sky");

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-ink text-white border-b border-line">
      <div className="wrap h-20 flex items-center justify-between gap-2 lg:gap-6">
        <Link href={`/${locale}`} onClick={() => setOpen(false)} className="shrink-0 flex items-center gap-2 md:gap-3">
          <Image src="/images/srt-mark.png" alt="" width={360} height={222} priority className="h-9 md:h-11 w-auto" />
          <span className="font-bold leading-tight text-sm md:text-base">SRT<span className="block font-normal text-white/85">Constructions</span></span>
        </Link>
        <nav className="hidden lg:flex items-center gap-8 text-[0.95rem]">
          {links.map((l) => <Link key={l.href} href={l.href} className={item(l.href)}>{l.label}</Link>)}
          <Link href={swap} lang={other} className="border border-sky text-sky rounded-full px-4 py-1.5 hover:bg-sky hover:text-ink transition-colors">{nav.other}</Link>
        </nav>
        <div className="lg:hidden flex items-center gap-1">
          <Link href={swap} lang={other} className="px-2 py-3 text-sky">{nav.other}</Link>
          <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="border border-white/50 px-3 py-2.5">{nav.menu}</button>
        </div>
      </div>
      {open && (
        <nav className="lg:hidden bg-ink border-t border-line wrap py-4 flex flex-col">
          {links.map((l) => <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-3 text-lg border-b border-line last:border-0">{l.label}</Link>)}
        </nav>
      )}
    </header>
  );
}
