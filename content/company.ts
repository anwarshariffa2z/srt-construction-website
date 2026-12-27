// Every fact here comes from the company profile deck. Do not add numbers, awards, reviews,
// registrations or warranties unless the owner has shown proof.
export const SITE_URL = "https://srtconstructions.in";
export const company = {
  name: "SRT Constructions",
  phone: "+91 80568 80272",
  phoneHref: "tel:+918056880272",
  whatsapp: "918056880272",
  email: "tbasha.srtconstructions@gmail.com",
};
export const LOCALES = ["en", "ta"] as const;
export type Locale = (typeof LOCALES)[number];
export const asLocale = (l: string): Locale => (l === "ta" ? "ta" : "en");
