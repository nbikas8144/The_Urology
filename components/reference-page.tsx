import Link from "next/link";
import parse, { domToReact, Element, type DOMNode, type HTMLReactParserOptions } from "html-react-parser";
import { AppointmentForm } from "./appointment-form";
import { ClinicMap } from "./clinic-map";
import { Gallery } from "./patient-tools";
import { ReferenceReviewCarousel, ReferenceSlideshow } from "./reference-interactions";
import { JsonLd, ServiceCard } from "./site";
import { absolute, breadcrumbSchema, metadataByPath, serviceSchema } from "@/lib/seo";
import { allServices, robotic, serviceHref } from "@/lib/services";
import { business, emailDeliveryEnabled, paths } from "@/lib/site";
import { referenceSite, type ReferencePage as ImportedPage } from "@/lib/reference-content";

export function renderReferenceContent(html: string, pathname: string, hideTitle = false) {
  const contact = pathname === paths.contact;
  const rendering: HTMLReactParserOptions = {
    replace(element) {
      if (!(element instanceof Element)) return;
      if (hideTitle && element.name === "h1") return <></>;

      if ("fetchpriority" in element.attribs) {
        element.attribs.fetchPriority = element.attribs.fetchpriority;
        delete element.attribs.fetchpriority;
      }
      if (element.attribs.class?.split(/\s+/).includes("ti-reviews-container-wrapper")) {
        return <ReferenceReviewCarousel>{domToReact(element.children as DOMNode[], rendering)}</ReferenceReviewCarousel>;
      }
      const slot = element.attribs["data-ref-slot"];
      if (slot === "map") return <div className="reference-map"><ClinicMap embed={business.mapEmbed} directions={business.maps} /></div>;
      if (slot?.startsWith("appointment-")) {
        const id = contact && slot === "appointment-1" ? "appointment" : `reference-${slot}`;
        return <section className="reference-appointment-block" id={id} aria-labelledby={`${id}-title`}>
          <h2 id={`${id}-title`}>Schedule An Appointment</h2>
          <AppointmentForm online={emailDeliveryEnabled()} id={id + "-form"} permalink={pathname} />
        </section>;
      }
    },
  };
  return parse(html, rendering);
}

export function ReferencePage({ pathname, entry }: { pathname: string; entry: ImportedPage }) {
  const home = pathname === paths.home;
  const contact = pathname === paths.contact;
  const archive = pathname === paths.blog;
  const article = pathname.startsWith("/blogs/") && !archive;
  const service = allServices.find(item => serviceHref(item) === pathname);
  const type = home ? "home" : contact ? "contact" : archive ? "archive" : article ? "article" : service ? "service" : "page";
  return <>
    {home && !!referenceSite.slides.length && <ReferenceSlideshow slides={referenceSite.slides} />}
    <div
  className={`reference-body reference-${type}`}
  data-scroll-reveal="true"
>
      {renderReferenceContent(entry.html, pathname)}
      {entry.gallery?.length ? <section className="reference-gallery container" aria-label="Practice photos">
        <Gallery entries={entry.gallery} />
      </section> : null}
      {pathname === paths.robot && <section className="container reference-procedures">
        <div className="card-grid">{robotic.map(item => <ServiceCard key={item.slug} service={item} />)}</div>
      </section>}
      {home && !entry.html.includes('id="Services"') && <span id="Services" />}
      {home && <div className="reference-review-link"><a href={business.reviews}>Read Google Reviews</a></div>}
      {archive && <Link className="reference-archive-home text-link" href={paths.home}>Home</Link>}
    </div>
    {!home && <JsonLd value={breadcrumbSchema(article ? [["Blogs", paths.blog], [entry.heading, pathname]] : [[entry.heading, pathname]])} />}
    {service && <JsonLd value={serviceSchema(pathname, entry.heading, metadataByPath[pathname].description)} />}
    {article && <JsonLd value={{
      "@context": "https://schema.org", "@type": "Article", headline: entry.heading,
      description: metadataByPath[pathname].description, mainEntityOfPage: absolute(pathname), inLanguage: "en-IN",
      ...(entry.share && { image: absolute(entry.share) }),
    }} />}
  </>;
}
