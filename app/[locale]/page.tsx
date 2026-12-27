import Image from "next/image";
import Link from "next/link";
import { CallToAction, ProjectCard } from "@/components/ui";
import { asLocale, company } from "@/content/company";
import { pageMeta } from "@/content/meta";
import { projects } from "@/content/projects";
import { getDictionary } from "@/i18n/dictionaries";

type Props = { params: Promise<{ locale: string }> };
export const generateMetadata = async ({ params }: Props) => pageMeta(asLocale((await params).locale), "");

export default async function Home({ params }: Props) {
  const locale = asLocale((await params).locale);
  const t = getDictionary(locale);
  const wa = `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(t.contact.greeting)}`;
  return (
    <>
      <section className="relative min-h-[88svh] flex items-end bg-stone-dark text-white">
        <Image src="/images/intelizign-reception.webp" alt={`Intelizign: ${projects[0].work[locale]}`} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-dark via-stone-dark/70 to-stone-dark/20" />
        <div className="wrap relative pt-40 pb-16 md:pb-24">
          <p className="text-white/90">{t.hero.eyebrow}</p>
          <h1 className="h1 mt-4 max-w-[16ch]">{t.hero.headline}</h1>
          <p className="mt-6 text-lg md:text-xl max-w-[44ch] text-white/90">{t.hero.text}</p>
          <div className="mt-9 flex flex-wrap gap-x-8 gap-y-3 items-center">
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn !bg-white !text-foreground hover:!bg-stone">{t.hero.call}</a>
            <Link href={`/${locale}/portfolio`} className="py-3 underline underline-offset-8">{t.hero.see}</Link>
          </div>
        </div>
      </section>

      <section className="wrap py-20 md:py-28 grid md:grid-cols-2 gap-8 md:gap-16">
        <h2 className="h2">{t.home.aboutTitle}</h2>
        <p className="text-lg text-foreground-soft md:pt-2">{t.home.aboutText}</p>
      </section>

      <section className="wrap pb-20 md:pb-28">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <h2 className="h2">{t.home.projectsTitle}</h2>
          <Link href={`/${locale}/portfolio`} className="py-2 underline underline-offset-8 text-bronze-deep">{t.home.allProjects}</Link>
        </div>
        <div className="grid md:grid-cols-3 gap-x-8 gap-y-12">
          {[projects[0], projects[1], projects[3]].map((p) => <ProjectCard key={p.slug} p={p.slug === "intelizign" ? { ...p, images: ["intelizign-boardroom"] } : p} t={t} locale={locale} />)}
        </div>
      </section>

      <section className="bg-stone-dark text-white">
        <div className="wrap py-20 md:py-28 grid md:grid-cols-[1fr_2fr] gap-10 md:gap-16">
          <h2 className="h2">{t.home.servicesTitle}</h2>
          <ul>
            {t.services.items.map((s) => (
              <li key={s.title} className="border-t border-white/25 py-6 md:grid grid-cols-2 gap-8">
                <h3 className="font-serif text-2xl">{s.title}</h3>
                <p className="mt-2 md:mt-1 text-white/85">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CallToAction t={t} locale={locale} />
    </>
  );
}
