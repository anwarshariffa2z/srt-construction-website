import { ContactForm } from "@/components/ContactForm";
import { PageTop } from "@/components/ui";
import { asLocale, company } from "@/content/company";
import { pageMeta } from "@/content/meta";
import { getDictionary } from "@/i18n/dictionaries";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props) {
  const locale = asLocale((await params).locale);
  const { contact, nav } = getDictionary(locale);
  return pageMeta(locale, "/contact", nav.contact, `${company.phone}, ${contact.addressText.replace(/\n/g, " ")}`);
}

export default async function Contact({ params }: Props) {
  const locale = asLocale((await params).locale);
  const { contact: t, heads } = getDictionary(locale);
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("119/A Karunanidhi Beach Road, Palkalai Nagar, Palavakkam, Chennai 600041")}`;
  const link = "text-xl underline underline-offset-4 hover:text-blue break-words";
  return (
    <>
      <PageTop title={heads.contact} lead={t.lead} />
      <section className="wrap py-20 md:py-28 grid md:grid-cols-2 gap-14">
        <div className="grid gap-8 content-start">
          <div><p className="text-sm text-foreground-soft mb-1">{t.phone}</p><a className={link} href={company.phoneHref}>{company.phone}</a></div>
          <div><p className="text-sm text-foreground-soft mb-1">{t.email}</p><a className={link} href={`mailto:${company.email}`}>{company.email}</a></div>
          <div><p className="text-sm text-foreground-soft mb-1">{t.address}</p><p className="text-xl whitespace-pre-line">{t.addressText}</p><a className="inline-block py-3 underline underline-offset-4 text-blue" href={map} target="_blank" rel="noopener noreferrer">{t.map}</a></div>
        </div>
        <ContactForm t={t} />
      </section>
    </>
  );
}
