import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./reference.css";
import { Footer, Header, JsonLd } from "@/components/site";
import { FloatingAppointment } from "@/components/reference-interactions";
import { business, emailDeliveryEnabled, paths } from "@/lib/site";
import { seo, siteSchema } from "@/lib/seo";
import { referenceSite } from "@/lib/reference-content";

const outfit = localFont({
  src: "../node_modules/@fontsource-variable/outfit/files/outfit-latin-wght-normal.woff2",
  variable: "--reference-font", weight: "100 900", display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(seo.origin),
  applicationName: business.name,
  icons: { icon: referenceSite.favicon || "/brand.svg", apple: referenceSite.favicon ? "/reference-media/apple-touch-icon.png" : "/apple-touch-icon.png" },
  verification: { google: seo.verification },
  robots: { index: Boolean(seo.indexable), follow: true },
};

export const viewport: Viewport = { themeColor: "#080652" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={outfit.variable}>
      <body className="reference-site">
        <a className="skip-link" href="#main">Skip to main content</a>
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
        <FloatingAppointment phone={business.phone} whatsapp={business.whatsapp} href={paths.appointment} online={emailDeliveryEnabled()} />
        <JsonLd value={siteSchema()} />
      </body>
    </html>
  );
}
