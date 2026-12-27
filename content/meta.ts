import type { Metadata } from "next";
import type { Locale } from "./company";

/** Title, description and the matching page in the other language. */
export const pageMeta = (locale: Locale, path: string, title?: string, description?: string): Metadata => ({
  ...(title ? { title } : {}),
  ...(description ? { description } : {}),
  alternates: { canonical: `/${locale}${path}`, languages: { en: `/en${path}`, ta: `/ta${path}`, "x-default": `/en${path}` } },
});
