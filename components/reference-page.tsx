
import Link from "next/link";
import parse, {
  domToReact,
  Element,
  type DOMNode,
  type HTMLReactParserOptions,
} from "html-react-parser";

import { AppointmentForm } from "./appointment-form";
import { ClinicMap } from "./clinic-map";
import { Gallery } from "./patient-tools";
import { Icon } from "./icon";

import {
  ReferenceReviewCarousel,
  ReferenceSlideshow,
  PracticeStatistic,
} from "./reference-interactions";

import { JsonLd, ServiceCard } from "./site";

import {
  absolute,
  breadcrumbSchema,
  metadataByPath,
  serviceSchema,
} from "@/lib/seo";

import {
  allServices,
  conditions,
  robotic,
  serviceHref,
} from "@/lib/services";

import {
  business,
  emailDeliveryEnabled,
  paths,
} from "@/lib/site";

import {
  referenceSite,
  type ReferencePage as ImportedPage,
} from "@/lib/reference-content";


/* =========================================
   REFERENCE CONTENT RENDERER
========================================= */

export function renderReferenceContent(
  html: string,
  pathname: string,
  hideTitle = false
) {
  const contact = pathname === paths.contact;
  const home = pathname === paths.home;
  const hasServicesAnchor = home && html.includes('id="Services"');

  const rendering: HTMLReactParserOptions = {
    replace(element) {
      if (!(element instanceof Element)) return;

      if (element.name === "a") {
  const href = element.attribs.href || "";

  if (
    href === paths.appointment ||
    href === "#appointment" ||
    href === "/contact-us#appointment" ||
    href === "/contact-us/#appointment"
  ) {
    element.attribs.href = paths.appointment;
    delete element.attribs.target;
    delete element.attribs.rel;
  }
}

      const classes = element.attribs.class?.split(/\s+/) ?? [];

      if (home && classes.includes("et_pb_row_0")) {
        return <div className="practice-intro">
          <div className="practice-intro-copy">
            <p className="practice-specialty">Uro-oncology &amp; robotic surgery</p>
            {domToReact(element.children as DOMNode[], rendering)}
            <div className="practice-actions">
  <Link
    href={paths.appointment}
    className="button"
  >
    <Icon name="calendar" size={18} />
    Book an appointment
  </Link>

  <Link
    href={paths.directory}
    className="practice-directory-link"
  >
    Explore treatments <Icon name="arrow" size={17} />
  </Link>
</div>
</div>

          <ReferenceSlideshow slides={referenceSite.slides} />
        </div>;
      }

      if (home && classes.includes("et_pb_section_2") && !hasServicesAnchor) {
        element.attribs.id = "Services";
      }

      if (home && element.name === "h3" && element.parent instanceof Element) {
        const text = element.children[0];
        if (text instanceof Element && text.name === "span" && text.children[0]?.type === "text") {
          const heading = text.children[0].data.trim();
          const condition = conditions.find(item => heading.toLowerCase().startsWith(item.name.toLowerCase()));
          if (condition && !element.children.some(node => node instanceof Element && node.name === "a")) {
            return <h3 className={element.attribs.class}><Link className="practice-condition-link" href={serviceHref(condition)}>{domToReact(element.children as DOMNode[], rendering)} <Icon name="arrow" size={17} /></Link></h3>;
          }
        }
      }

      if (home && element.name === "strong" && element.children.length === 1 && element.children[0].type === "text") {
        const label = element.children[0].data.trim();
        if (/^\d[\d,]*\+?$/.test(label)) return <PracticeStatistic label={label} />;
      }

      if (hideTitle && element.name === "h1") {
        return <></>;
      }

      if ("fetchpriority" in element.attribs) {
        element.attribs.fetchPriority =
          element.attribs.fetchpriority;

        delete element.attribs.fetchpriority;
      }

      if (
        element.attribs.class
          ?.split(/\s+/)
          .includes("ti-reviews-container-wrapper")
      ) {
        return (
          <ReferenceReviewCarousel>
            {domToReact(
              element.children as DOMNode[],
              rendering
            )}
          </ReferenceReviewCarousel>
        );
      }

      const slot = element.attribs["data-ref-slot"];

      /* Clinic Map */

      if (slot === "map") {
        return (
          <div className="reference-map">
            <ClinicMap
              embed={business.mapEmbed}
              directions={business.maps}
            />
          </div>
        );
      }

      /* Appointment Form */

      if (slot?.startsWith("appointment-")) {
        const id =
          contact && slot === "appointment-1"
            ? "appointment"
            : `reference-${slot}`;

        return (
          <section
            className="reference-appointment-block"
            id={id}
            aria-labelledby={`${id}-title`}
          >
            <h2 id={`${id}-title`}>
              Schedule An Appointment
            </h2>

            <AppointmentForm
              online={emailDeliveryEnabled()}
              id={id + "-form"}
              permalink={pathname}
            />
          </section>
        );
      }
    },
  };

  return parse(html, rendering);
}


/* =========================================
   MAIN REFERENCE PAGE
========================================= */

export function ReferencePage({
  pathname,
  entry,
}: {
  pathname: string;
  entry: ImportedPage;
}) {
  const home = pathname === paths.home;

  const contact = pathname === paths.contact;

  const archive = pathname === paths.blog;

  const article =
    pathname.startsWith("/blogs/") && !archive;

  const service = allServices.find(
    (item) => serviceHref(item) === pathname
  );

  const type = home
    ? "home"
    : contact
    ? "contact"
    : archive
    ? "archive"
    : article
    ? "article"
    : service
    ? "service"
    : pathname === paths.about
    ? "profile"
    : pathname === paths.gallery
    ? "photos"
    : "page";

  return (
    <>
      {/* Main Page Content */}

      <div
        className={`reference-body reference-${type}`}
        data-scroll-reveal="true"
      >

        {/* UPDATED BLOG PAGE LAYOUT */}

        {archive ? (
          <div className="modern-blog-page">
            {renderReferenceContent(
              entry.html,
              pathname
            )}
          </div>
        ) : (
          renderReferenceContent(
            entry.html,
            pathname
          )
        )}

        {/* Image Gallery */}

        {entry.gallery?.length ? (
          <section
            className="reference-gallery container"
            aria-label="Practice photos"
          >
            <Gallery entries={entry.gallery} />
          </section>
        ) : null}

        {/* Robotic Surgery Services */}

        {pathname === paths.robot && (
          <section className="container reference-procedures">
            <div className="card-grid">
              {robotic.map((item) => (
                <ServiceCard
                  key={item.slug}
                  service={item}
                />
              ))}
            </div>
          </section>
        )}

        {/* Google Reviews */}

        {home && (
          <div className="reference-review-link">
            <a href={business.reviews}>
              Read Google Reviews
            </a>
          </div>
        )}

        {/* Blog Home Link */}

        {archive && (
          <Link
            className="reference-archive-home text-link"
            href={paths.home}
          >
            Home
          </Link>
        )}
      </div>

      {/* Breadcrumb SEO */}

      {!home && (
        <JsonLd
          value={breadcrumbSchema(
            article
              ? [
                  ["Blogs", paths.blog],
                  [entry.heading, pathname],
                ]
              : [[entry.heading, pathname]]
          )}
        />
      )}

      {/* Service SEO */}

      {service && (
        <JsonLd
          value={serviceSchema(
            pathname,
            entry.heading,
            metadataByPath[pathname].description
          )}
        />
      )}

      {/* Blog Article SEO */}

      {article && (
        <JsonLd
          value={{
            "@context": "https://schema.org",
            "@type": "Article",
            headline: entry.heading,
            description:
              metadataByPath[pathname].description,
            mainEntityOfPage: absolute(pathname),
            inLanguage: "en-IN",
            ...(entry.share && {
              image: absolute(entry.share),
            }),
          }}
        />
      )}
    </>
  );
}
