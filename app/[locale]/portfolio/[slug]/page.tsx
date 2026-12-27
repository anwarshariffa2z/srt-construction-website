import Link from "next/link";
import { notFound } from "next/navigation";
import { PageTop, Picture } from "@/components/ui";
import { asLocale } from "@/content/company";
import { pageMeta } from "@/content/meta";
import { projects } from "@/content/projects";
import { getDictionary } from "@/i18n/dictionaries";

type Props = { params: Promise<{ locale: string; slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const { locale: l, slug } = await params;
  const locale = asLocale(l);
  const p = projects.find((x) => x.slug === slug);
  return p ? pageMeta(locale, `/portfolio/${slug}`, `${p.name}, ${p.work[locale]}`, p.summary[locale]) : {};
}

export default async function ProjectPage({ params }: Props) {
  const { locale: l, slug } = await params;
  const locale = asLocale(l);
  const t = getDictionary(locale);
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  const facts = [[t.portfolio.place, p.place[locale]], [t.portfolio.work, p.work[locale]], [t.portfolio.status, t.portfolio[p.status]]];
  const single = p.images.length === 1;
  return (
    <>
      <PageTop title={p.name} lead={p.summary[locale]} />
      <section className="wrap pb-20 md:pb-28">
        <dl className="grid sm:grid-cols-3 gap-6 border-y border-stone py-6 mb-12">
          {facts.map(([k, v]) => <div key={k}><dt className="text-sm text-foreground-soft">{k}</dt><dd className="mt-1 text-lg">{v}</dd></div>)}
        </dl>
        <div className={single ? "max-w-[760px]" : "grid md:grid-cols-2 gap-6"}>
          {p.images.map((n, i) => <Picture key={n} name={n} alt={`${p.name}, ${i + 1}`} tag={t.portfolio[p.kind]} priority={i === 0} className={!single && i === 0 ? "aspect-[3/2] md:col-span-2" : "aspect-[3/2]"} />)}
        </div>
        <div className="mt-14 flex flex-wrap items-center gap-8">
          <Link href={`/${locale}/contact`} className="btn">{t.portfolio.ask}</Link>
          <Link href={`/${locale}/portfolio`} className="py-3 underline underline-offset-8 text-bronze-deep">{t.portfolio.back}</Link>
        </div>
      </section>
    </>
  );
}
