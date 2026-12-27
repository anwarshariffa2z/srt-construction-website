import { CallToAction, PageTop } from "@/components/ui";
import { asLocale } from "@/content/company";
import { pageMeta } from "@/content/meta";
import { getDictionary } from "@/i18n/dictionaries";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props) {
  const locale = asLocale((await params).locale);
  const { faq } = getDictionary(locale);
  return pageMeta(locale, "/faq", faq.title, faq.items.map((i) => i.q).join(" "));
}

export default async function Faq({ params }: Props) {
  const locale = asLocale((await params).locale);
  const t = getDictionary(locale);
  return (
    <>
      <PageTop title={t.heads.faq} lead={t.faq.lead} />
      <dl className="wrap py-20 md:py-28">
        {t.faq.items.map((i) => (
          <div key={i.q} className="border-t border-stone py-8 md:grid grid-cols-2 gap-12"><dt className="font-serif text-2xl">{i.q}</dt><dd className="mt-3 md:mt-0 text-foreground-soft">{i.a}</dd></div>
        ))}
      </dl>
      <CallToAction t={t} locale={locale} />
    </>
  );
}
