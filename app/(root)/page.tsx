import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "SRT Constructions", robots: { index: false } };

// Fallback only: public/_redirects sends "/" to "/en" before this page is served.
export default function RootPage() {
  return (
    <>
      <meta httpEquiv="refresh" content="0; url=/en" />
      <Link href="/en">SRT Constructions</Link>
    </>
  );
}
