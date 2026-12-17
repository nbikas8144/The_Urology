
import Image from "next/image";
import Link from "next/link";
import { Icon } from "./icon";
import { Navigation } from "./navigation";
import { PracticeNotice } from "./reference-interactions";
import { PhotoImage } from "./photo-image";
import type { Article } from "@/lib/articles";
import { ScrollHomeLink } from "./scroll-home-link";

import {
  business,
  paths,
  type Photo
} from "@/lib/site";

import { doctor } from "@/lib/doctor";
import { referenceSite } from "@/lib/reference-content";

import {
  conditions,
  procedures,
  robotic,
  serviceHref,
  type Service,
  type Section
} from "@/lib/services";

import {
  breadcrumbSchema,
  type Crumb
} from "@/lib/seo";


function Brand() {
  const approvedLogo = referenceSite.logo;

  if (
    approvedLogo &&
    referenceSite.dimensions[approvedLogo]
  ) {
    const [width, height] =
      referenceSite.dimensions[approvedLogo];

    return (
      <Link
        href={paths.home}
        className="reference-brand"
        aria-label="The Urology and Kidney Centre home"
      >
        <Image
          src={approvedLogo}
          width={width}
          height={height}
          alt={`The Urology and Kidney Centre by ${doctor.name}`}
          unoptimized
        />
      </Link>
    );
  }

  return (
    <Link href={paths.home} className="brand">
      <Image
        src="/brand.svg"
        width={44}
        height={44}
        alt=""
        unoptimized
      />

      <span>
        <strong>Urology &amp; Kidney Centre</strong>
        <small>{doctor.name}</small>
      </span>
    </Link>
  );
}


export function Header() {
  return (
    <header className="masthead">

      {referenceSite.notice && (
        <PracticeNotice notice={referenceSite.notice} />
      )}

      <div className="container nav-shell">

        <Brand />

        <Navigation
          items={[
            {
              label: "Home",
              href: paths.home
            },

            {
              label: "Services",
              items: [
                {
                  label: "All conditions and treatments",
                  href: paths.directory
                },

                ...[...conditions, ...procedures].map(
                  s => ({
                    label: s.name,
                    href: serviceHref(s)
                  })
                )
              ]
            },

            {
              label: "Robotic Surgery",
              items: [
                {
                  label: "Robotic surgery overview",
                  href: paths.robot
                },

                ...robotic.map(s => ({
                  label: s.name,
                  href: serviceHref(s)
                }))
              ]
            },

            {
              label: "About us",
              href: paths.about
            },

            {
              label: "Gallery",
              href: paths.gallery
            },

            {
              label: "Resources",
              items: [
                {
                  label: "Blogs",
                  href: paths.blog
                }
              ]
            },

            {
              label: "Contact Us",
              href: paths.contact
            }
          ]}

          appointment={{
          label: "Book An Appointment",
          href: paths.appointment
          }}
        />

      </div>
    </header>
  );
}


export function Footer() {
  return (
    <footer className="footer">

      <div className="container footer-grid">

        <div>
          <Brand />

          <p>{doctor.description}</p>

          <div className="socials">
            {business.socials.map(link => (
              <a
                href={link.href}
                key={link.name}
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>


        <div>
          <h2>Useful Links</h2>

          <ul>
            <li>
              <ScrollHomeLink />
            </li>

            <li>
              <Link href={paths.services}>Services</Link>
            </li>

            <li>
              <Link href={paths.robot}>
                Robotic surgery
              </Link>
            </li>

            <li>
              <Link href={paths.about}>About Us</Link>
            </li>

            <li>
              <Link href={paths.gallery}>Gallery</Link>
            </li>

            <li>
              <Link href={paths.blog}>Resources</Link>
            </li>
          </ul>
        </div>


        <div>
          <h2>Contact the clinic</h2>

          <address>
            {doctor.address}
          </address>

          <a href={`tel:${business.phone}`}>
            {business.phoneDisplay}
          </a>

          {business.email && (
            <a href={`mailto:${business.email}`}>
              {business.email}
            </a>
          )}

          <Link href={paths.appointment}> Request an appointment</Link>
          <div className="footer-location">
  <iframe
    src={business.mapEmbed}
    title="KIMS Bhubaneswar Location"
    loading="lazy"
    referrerPolicy="no-referrer"
    allowFullScreen
  />

  <a
    href={business.maps}
    target="_blank"
    rel="noopener noreferrer"
    className="footer-location-link"
  >
    <Icon name="map" size={16} />
    Get Directions
  </a>
</div>

        </div>

      </div>


      <div className="container footer-bottom">

        <span>
          {business.name}
        </span>

        <Link href={paths.privacy}>
          Appointment form privacy
        </Link>

      </div>
      
      <div className="developer-credit">
      Designed &amp; Developed by{" "}
      <strong>Vardhan Media Network</strong>
      </div>

    </footer>
  );
}


export function JsonLd({
  value
}: {
  value: object
}) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(value).replace(
          /</g,
          "\\u003c"
        )
      }}
    />
  );
}


export function Breadcrumbs({
  crumbs
}: {
  crumbs: readonly Crumb[]
}) {
  return (
    <>
      <nav
        aria-label="Breadcrumb"
        className="breadcrumbs"
      >
        <ol>

          <li>
            <Link href={paths.home}>Home</Link>
          </li>

          {crumbs.map(([label, path], i) => (
            <li key={path}>

              {i === crumbs.length - 1 ? (
                <span aria-current="page">
                  {label}
                </span>
              ) : (
                <Link href={path}>
                  {label}
                </Link>
              )}

            </li>
          ))}

        </ol>
      </nav>

      <JsonLd value={breadcrumbSchema(crumbs)} />
    </>
  );
}


export function PageHero({
  title,
  intro,
  label,
  crumbs,
  photo,
  action
}: {
  title: string;
  intro: string;
  label?: string;
  crumbs: readonly Crumb[];
  photo?: Photo;
  action?: boolean
}) {
  return (
    <section className="page-hero">

      <div className="container">

        <Breadcrumbs crumbs={crumbs} />

        <div
          className={
            photo
              ? "page-hero-grid"
              : "page-hero-text"
          }
        >

          <div>

            {label && (
              <p className="eyebrow">{label}</p>
            )}

            <h1>{title}</h1>

            <p className="lead">{intro}</p>

            {action && (
          <Link className="button" href={paths.appointment}>
          <Icon name="calendar" size={18} />
           Request a consultation
          </Link>
          )}

          </div>

          {photo && (
            <div className="page-hero-image">
              <PhotoImage photo={photo} eager />
            </div>
          )}

        </div>

      </div>

    </section>
  );
}


export function SectionTitle({
  label,
  title,
  intro
}: {
  label?: string;
  title: string;
  intro?: string
}) {
  return (
    <div className="section-title">

      {label && (
        <p className="eyebrow">{label}</p>
      )}

      <h2>{title}</h2>

      {intro && (
        <p className="lead">{intro}</p>
      )}

    </div>
  );
}


export function ServiceCard({
  service
}: {
  service: Service
}) {
  return (
    <Link
      className="service-card"
      href={serviceHref(service)}
    >

      <span className="icon-tile">
        <Icon name={service.icon} size={24} />
      </span>

      <h3>{service.name}</h3>

      <p>{service.intro}</p>

      <span
        className="card-link"
        aria-hidden="true"
      >
        View treatment
      </span>

    </Link>
  );
}


export function ArticleCard({
  article
}: {
  article: Article
}) {
  return (
    <article className="article-card">

      <div className="article-image">
        <PhotoImage
          photo={article.image}
          sizes="(max-width: 640px) 90vw, (max-width: 980px) 45vw, 390px"
        />
      </div>

      <div className="article-card-body">

        <p className="eyebrow">
          {article.category}
        </p>

        <h3>
          <Link href={article.href}>
            {article.title}
          </Link>
        </h3>

        <p>{article.intro}</p>

      </div>

    </article>
  );
}


export function Disclosures({
  items
}: {
  items: readonly Section[]
}) {
  return (
    <div className="disclosures">

      {items.map(([question, answer]) => (
        <details key={question}>

          <summary>
            {question}
            <Icon name="plus" size={20} />
          </summary>

          <p>{answer}</p>

        </details>
      ))}

    </div>
  );
}


export function ClinicBanner({
  title = "Book your consultation",

  text = "Speak with the clinic about an appointment with Dr. Kishore Kumar Behera at KIMS Bhubaneswar."
}: {
  title?: string;
  text?: string
}) {
  return (
    <div className="clinic-banner">

      <div>
        <h2>{title}</h2>
        <p>{text}</p>
      </div>

      <Link
  className="button light-button"
  href={paths.appointment}
>
  <Icon name="calendar" size={18} />
  Book a consultation
</Link>

    </div>
  );
}
