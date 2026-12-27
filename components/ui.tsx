import Image from "next/image";
import Link from "next/link";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/content/company";
import type { Project } from "@/content/projects";

/** Two-tone capitals: first part white, second part in the logo's light blue. */
export function TwoTone({ parts }: { parts: string[] }) {
  return (
    <>
      {parts[0]}
      {parts[1] && <> <span className="block text-sky">{parts[1]}</span></>}
    </>
  );
}

export function Picture({ name, alt, tag, priority, className = "aspect-[3/2]", fit = "object-cover" }: { name: string; alt: string; tag?: string; priority?: boolean; className?: string; fit?: string }) {
  return (
    <div className={`rise relative overflow-hidden bg-stone ${className}`}>
      <Image src={`/images/${name}.webp`} alt={alt} fill sizes="(max-width: 768px) 100vw, 50vw" priority={priority} className={fit} />
      {tag && <span className="absolute left-0 bottom-0 bg-ink/85 text-white text-xs px-3 py-1.5">{tag}</span>}
    </div>
  );
}

export function PageTop({ title, lead, image }: { title: string[]; lead: string; image?: string }) {
  return (
    <section className="relative bg-ink text-white overflow-hidden">
      {image && <Image src={`/images/${image}.webp`} alt="" fill priority sizes="100vw" className="object-cover opacity-55" />}
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/75 to-transparent" />
      <div className={`wrap relative ${image ? "pt-44 md:pt-56 pb-20 md:pb-28" : "pt-40 md:pt-48 pb-16 md:pb-20"}`}>
        <h1 className="bold"><TwoTone parts={title} /></h1>
        <p className="mt-8 border-l-2 border-sky pl-5 text-lg md:text-xl text-white/90 max-w-[52ch]">{lead}</p>
      </div>
    </section>
  );
}

export function ProjectCard({ p, t, locale }: { p: Project; t: Dictionary; locale: Locale }) {
  return (
    <Link href={`/${locale}/portfolio/${p.slug}`} className="group block">
      <Picture name={p.images[0]} alt={`${p.name}: ${p.work[locale]}`} tag={t.portfolio[p.kind]} />
      <h3 className="mt-5 font-serif text-3xl group-hover:text-blue transition-colors">{p.name}</h3>
      <p className="mt-1 text-foreground-soft">{p.work[locale]}, {p.place[locale]}</p>
      <p className="mt-1 text-sm font-medium text-blue">{t.portfolio[p.status]}</p>
    </Link>
  );
}

export function CallToAction({ t, locale }: { t: Dictionary; locale: Locale }) {
  return (
    <section className="relative bg-ink text-white overflow-hidden">
      <Image src="/images/site-night.webp" alt="" fill sizes="100vw" className="object-cover opacity-45" />
      <div className="wrap relative py-24 md:py-36 text-center">
        <h2 className="bold-2"><TwoTone parts={t.heads.cta} /></h2>
        <p className="mt-6 mx-auto text-lg text-white/90 max-w-[46ch]">{t.home.ctaText}</p>
        <Link href={`/${locale}/contact`} className="btn btn-sky mt-9">{t.home.ctaButton}</Link>
      </div>
    </section>
  );
}
