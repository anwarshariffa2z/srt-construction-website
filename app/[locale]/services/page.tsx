import { CallToAction, PageTop, Picture } from "@/components/ui";
import { asLocale } from "@/content/company";
import { pageMeta } from "@/content/meta";
import { getDictionary } from "@/i18n/dictionaries";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props) {
  const locale = asLocale((await params).locale);
  const { services } = getDictionary(locale);
  return pageMeta(locale, "/services", services.title, services.items.map((s) => s.title).join(", "));
}

export default async function Services({ params }: Props) {
  const locale = asLocale((await params).locale);
  const t = getDictionary(locale);
  return (
    <>
      <PageTop title={t.heads.services} image="blueprint" lead={t.services.lead} />
      <section className="wrap py-20 md:py-28 grid gap-16 md:gap-24">
        {t.services.items.map((s, i) => (
          <div key={s.title} className="grid md:grid-cols-2 gap-6 md:gap-16 items-center">
            <Picture name={s.image} alt={s.title} tag={s.image === "drawing-joinery" ? undefined : t.portfolio[s.design ? "design" : "photo"]} priority={i === 0} fit={s.image === "drawing-joinery" ? "object-contain bg-white p-6" : "object-cover"} className={`aspect-[3/2] ${i % 2 ? "md:order-2" : ""}`} />
            <div><h2 className="h2">{s.title}</h2><p className="mt-4 text-lg text-foreground-soft">{s.text}</p></div>
          </div>
        ))}
      </section>
      <CallToAction t={t} locale={locale} />
    </>
  );
}
