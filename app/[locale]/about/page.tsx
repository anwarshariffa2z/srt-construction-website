import { CallToAction, PageTop, Picture } from "@/components/ui";
import { asLocale } from "@/content/company";
import { pageMeta } from "@/content/meta";
import { getDictionary } from "@/i18n/dictionaries";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props) {
  const locale = asLocale((await params).locale);
  const { about, nav } = getDictionary(locale);
  return pageMeta(locale, "/about", nav.about, about.lead);
}

export default async function About({ params }: Props) {
  const locale = asLocale((await params).locale);
  const t = getDictionary(locale);
  return (
    <>
      <PageTop title={t.heads.about} image="site-night" lead={t.about.lead} />
      <div className="wrap pt-20 md:pt-28"><Picture name="intelizign-workstations" alt="Intelizign, Chennai" tag={`Intelizign, ${t.portfolio.photo}`} className="aspect-[3/2] md:aspect-[21/9]" priority /></div>
      <section className="wrap py-20 md:py-28 grid md:grid-cols-2 gap-12 md:gap-16">
        <div><h2 className="h2">{t.about.visionTitle}</h2><p className="mt-5 text-lg text-foreground-soft">{t.about.vision}</p></div>
        <div><h2 className="h2">{t.about.missionTitle}</h2><p className="mt-5 text-lg text-foreground-soft">{t.about.mission}</p></div>
      </section>
      <section className="wrap pb-20 md:pb-28">
        <h2 className="h2 mb-10">{t.about.valuesTitle}</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {t.about.values.map((v) => (
            <div key={v.title} className="border-t border-blue pt-5"><h3 className="font-serif text-2xl">{v.title}</h3><p className="mt-3 text-foreground-soft">{v.text}</p></div>
          ))}
        </div>
      </section>
      <CallToAction t={t} locale={locale} />
    </>
  );
}
