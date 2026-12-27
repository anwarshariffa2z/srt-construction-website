import Link from "next/link";
import { BuildFilm } from "@/components/BuildFilm";
import { CallToAction, Picture, ProjectCard, TwoTone } from "@/components/ui";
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
  const [intelizign, infomatic, , group] = projects;
  return (
    <>
      <BuildFilm steps={t.hero.steps} note={t.hero.note} tagline={t.hero.headline}>
        <h1 className="film-title">SRT <span className="block">Constructions</span></h1>
        <p className="mt-6 text-lg md:text-xl max-w-[44ch] text-white">{t.hero.text}</p>
        <div className="mt-9 flex flex-wrap justify-center gap-x-8 gap-y-3 items-center">
          <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-sky">{t.hero.call}</a>
          <Link href={`/${locale}/portfolio`} className="py-3 underline underline-offset-8">{t.hero.see}</Link>
        </div>
      </BuildFilm>

      <section className="wrap py-24 md:py-36">
        <h2 className="h2 max-w-[20ch]">{t.home.aboutTitle}</h2>
        <p className="mt-8 text-lg md:text-xl text-foreground-soft max-w-[58ch]">{t.home.aboutText}</p>
      </section>

      <section className="bg-ink text-white">
        <div className="wrap py-20 md:py-32">
          <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
            <Picture name="blueprint" alt="" className="aspect-[4/3]" />
            <div>
              <h2 className="bold-2"><TwoTone parts={t.heads.bridge} /></h2>
              <p className="mt-6 text-lg text-white/85 max-w-[50ch]">{t.home.bridgeText}</p>
            </div>
          </div>
          <h2 className="mt-20 md:mt-28 text-2xl md:text-3xl font-bold">{t.home.servicesTitle}</h2>
          <ul className="mt-8 grid md:grid-cols-2 gap-5">
            {t.services.items.map((s) => (
              <li key={s.title} className="border border-line p-7 md:p-9">
                <h3 className="text-xl md:text-2xl font-bold text-sky">{s.title}</h3>
                <p className="mt-3 text-white/85">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap py-24 md:py-36">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
          <h2 className="h2">{t.home.projectsTitle}</h2>
          <Link href={`/${locale}/portfolio`} className="py-2 underline underline-offset-8 text-blue">{t.home.allProjects}</Link>
        </div>
        <Link href={`/${locale}/portfolio/${intelizign.slug}`} className="group block">
          <Picture name={intelizign.images[0]} alt={`${intelizign.name}: ${intelizign.work[locale]}`} tag={t.portfolio.photo} className="aspect-[3/2] md:aspect-[2/1]" />
          <h3 className="mt-5 font-serif text-3xl md:text-4xl group-hover:text-blue transition-colors">{intelizign.name}</h3>
          <p className="mt-1 text-foreground-soft">{intelizign.work[locale]}, {intelizign.place[locale]}</p>
        </Link>
        <div className="mt-14 grid md:grid-cols-2 gap-x-10 gap-y-14">
          {[infomatic, group].map((p) => <ProjectCard key={p.slug} p={p} t={t} locale={locale} />)}
        </div>
      </section>

      <CallToAction t={t} locale={locale} />
    </>
  );
}
