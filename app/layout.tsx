import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./reference.css";
import "./practice.css";
import { ScrollReveal } from "@/components/scroll-reveal";
import { Footer, Header, JsonLd } from "@/components/site";
import { FloatingAppointment } from "@/components/reference-interactions";
import { business, emailDeliveryEnabled, paths } from "@/lib/site";
import { seo, siteSchema } from "@/lib/seo";
import { referenceSite } from "@/lib/reference-content";

const headings = localFont({
  src: "../node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2",
  variable: "--care-heading-font", weight: "200 800", display: "swap",
});
const body = localFont({
  src: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--care-body-font", weight: "100 900", display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(seo.origin),
  applicationName: business.name,
  icons: { icon: referenceSite.favicon || "/brand.svg", apple: referenceSite.favicon ? "/reference-media/dr-kishore-favicon.webp" : "/dr-kishore-favicon.webp" },
  verification: { google: seo.verification },
  robots: { index: Boolean(seo.indexable), follow: true },
};

export const viewport: Viewport = { themeColor: "#080652" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${headings.variable} ${body.variable}`}>
      <body className="reference-site">
        <a className="skip-link" href="#main">Skip to main content</a>
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <ScrollReveal />
        <Footer />
        <FloatingAppointment phone={business.phone} whatsapp={business.whatsapp} href={paths.appointment} online={emailDeliveryEnabled()} />
        <JsonLd value={siteSchema()} />
      </body>
    </html>
  );
}
