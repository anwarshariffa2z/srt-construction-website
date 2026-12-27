import type { Metadata } from "next";
import { Cormorant_Garamond, Noto_Sans_Tamil, Space_Grotesk } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { asLocale, company, LOCALES, SITE_URL } from "@/content/company";
import { getDictionary } from "@/i18n/dictionaries";
import "../globals.css";

const grotesk = Space_Grotesk({ variable: "--font-grotesk", subsets: ["latin"], display: "swap" });
const cormorant = Cormorant_Garamond({ variable: "--font-cormorant", subsets: ["latin"], weight: ["400", "500"], display: "swap" });
const tamil = Noto_Sans_Tamil({ variable: "--font-tamil", subsets: ["tamil"], weight: ["400", "500", "600"], display: "swap", preload: false });

export const dynamicParams = false;
export const generateStaticParams = () => LOCALES.map((locale) => ({ locale }));

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  const { meta } = getDictionary(locale);
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: meta.title, template: `%s | ${company.name}` },
    description: meta.description,
    openGraph: { title: meta.title, description: meta.description, siteName: company.name, type: "website", locale: locale === "ta" ? "ta_IN" : "en_IN", images: [{ url: "/images/share.jpg", width: 1200, height: 630 }] },
  };
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  name: company.name,
  url: SITE_URL,
  image: `${SITE_URL}/images/share.jpg`,
  logo: `${SITE_URL}/images/srt-logo.png`,
  telephone: "+918056880272",
  email: company.email,
  address: { "@type": "PostalAddress", streetAddress: "No. 119/A, Karunanidhi Beach Road, Palkalai Nagar, Palavakkam", addressLocality: "Chennai", addressRegion: "Tamil Nadu", postalCode: "600041", addressCountry: "IN" },
};

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const locale = asLocale((await params).locale);
  const t = getDictionary(locale);
  return (
    <html lang={locale} className={`${grotesk.variable} ${cormorant.variable} ${tamil.variable} antialiased`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Header nav={t.nav} locale={locale} />
        <main>{children}</main>
        <Footer t={t} />
      </body>
    </html>
  );
}
