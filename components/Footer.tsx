import type { Dictionary } from "@/i18n/dictionaries";
import { company } from "@/content/company";

export function Footer({ t }: { t: Dictionary }) {
  return (
    <footer className="bg-stone-dark text-white/85">
      <div className="wrap py-16 grid md:grid-cols-3 gap-10">
        <div>
          <p className="font-serif text-2xl text-white">{company.name}</p>
          <p className="mt-2">{t.footer.text}</p>
        </div>
        <div className="flex flex-col gap-1 items-start">
          <a className="py-1 hover:text-white underline underline-offset-4" href={company.phoneHref}>{company.phone}</a>
          <a className="py-1 hover:text-white underline underline-offset-4 break-all" href={`mailto:${company.email}`}>{company.email}</a>
        </div>
        <p className="whitespace-pre-line">{t.contact.addressText}</p>
      </div>
      <p className="wrap pb-10 text-sm text-white/65">© {new Date().getFullYear()} {company.name}. {t.footer.rights}</p>
    </footer>
  );
}
