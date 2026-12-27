import Image from "next/image";
import Link from "next/link";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/content/company";
import type { Project } from "@/content/projects";

export function Picture({ name, alt, tag, priority, className = "aspect-[3/2]", fit = "object-cover" }: { name: string; alt: string; tag?: string; priority?: boolean; className?: string; fit?: string }) {
  return (
    <div className={`relative overflow-hidden bg-stone ${className}`}>
      <Image src={`/images/${name}.webp`} alt={alt} fill sizes="(max-width: 768px) 100vw, 50vw" priority={priority} className={fit} />
      {tag && <span className="absolute left-0 bottom-0 bg-stone-dark/85 text-white text-xs px-3 py-1.5">{tag}</span>}
    </div>
  );
}

export function PageTop({ title, lead }: { title: string; lead: string }) {
  return (
    <section className="wrap pt-36 md:pt-44 pb-14 md:pb-20">
      <h1 className="h1">{title}</h1>
      <p className="mt-6 text-lg md:text-xl text-foreground-soft max-w-[60ch]">{lead}</p>
    </section>
  );
}

export function ProjectCard({ p, t, locale }: { p: Project; t: Dictionary; locale: Locale }) {
  return (
    <Link href={`/${locale}/portfolio/${p.slug}`} className="group block">
      <Picture name={p.images[0]} alt={`${p.name}: ${p.work[locale]}`} tag={t.portfolio[p.kind]} />
      <h3 className="mt-5 font-serif text-2xl group-hover:text-bronze transition-colors">{p.name}</h3>
      <p className="mt-1 text-foreground-soft">{p.work[locale]}, {p.place[locale]}</p>
      <p className="mt-1 text-sm text-bronze-deep">{t.portfolio[p.status]}</p>
    </Link>
  );
}

export function CallToAction({ t, locale }: { t: Dictionary; locale: Locale }) {
  return (
    <section className="bg-stone">
      <div className="wrap py-20 md:py-28 md:flex items-end justify-between gap-12">
        <div>
          <h2 className="h2">{t.home.ctaTitle}</h2>
          <p className="mt-4 text-foreground-soft max-w-[50ch]">{t.home.ctaText}</p>
        </div>
        <Link href={`/${locale}/contact`} className="btn mt-8 md:mt-0 shrink-0">{t.home.ctaButton}</Link>
      </div>
    </section>
  );
}
