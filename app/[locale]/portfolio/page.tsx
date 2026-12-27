import { CallToAction, PageTop, Picture, ProjectCard } from "@/components/ui";
import { asLocale } from "@/content/company";
import { pageMeta } from "@/content/meta";
import { designViews, projects } from "@/content/projects";
import { getDictionary } from "@/i18n/dictionaries";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props) {
  const locale = asLocale((await params).locale);
  const { portfolio } = getDictionary(locale);
  return pageMeta(locale, "/portfolio", portfolio.title, projects.map((p) => p.name).join(", "));
}

export default async function Portfolio({ params }: Props) {
  const locale = asLocale((await params).locale);
  const t = getDictionary(locale);
  return (
    <>
      <PageTop title={t.heads.portfolio} image="intelizign-open-office" lead={t.portfolio.lead} />
      <section className="wrap py-20 md:py-28 grid md:grid-cols-2 gap-x-10 gap-y-14">
        {projects.map((p) => <ProjectCard key={p.slug} p={p} t={t} locale={locale} />)}
      </section>
      <section className="wrap pb-20 md:pb-28">
        <h2 className="h2">{t.portfolio.designsTitle}</h2>
        <p className="mt-4 mb-10 text-foreground-soft">{t.portfolio.designsText}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {designViews.map((d) => <Picture key={d.image} name={d.image} alt={d.label[locale]} tag={d.label[locale]} />)}
        </div>
      </section>
      <CallToAction t={t} locale={locale} />
    </>
  );
}
