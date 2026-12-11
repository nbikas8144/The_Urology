import Link from "next/link";
import type { Metadata } from "next";
import { paths } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page not found | The Urology and Kidney Centre",
  description: "Return to the practice home page or browse the urology treatment and patient resources pages.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return <section className="section page-hero"><div className="container narrow">
    <p className="eyebrow">404</p>
    <h1>Page not found</h1>
    <p className="lead">Explore the treatments and patient guides from the home page, or contact the clinic for help.</p>
    <div className="actions"><Link className="button" href={paths.home}>Go to the home page</Link><Link className="button outline-button" href={paths.contact}>Contact the clinic</Link></div>
  </div></section>;
}
