import type { Metadata } from "next";
import { articles } from "./articles";
import { allServices, serviceHref } from "./services";
import { business, paths } from "./site";
import { referenceSite } from "./reference-content";

export type PageSEO = {
  title: string;
  description: string;
  label: string;
  canonical?: string;
  socialImage?: string;
};

export const seo = {
  origin: new URL(process.env.SITE_URL || "http://localhost:3000").origin,
  verification: process.env.GOOGLE_SITE_VERIFICATION || undefined,
  image: referenceSite.social || "/images/share.jpg",
  indexable: process.env.SITE_INDEXABLE === "true" && process.env.SITE_URL?.startsWith("https://"),
  keywords: {
    primary: ["urologist in Bhubaneswar", "uro-oncologist in Bhubaneswar"],
    secondary: ["kidney stone treatment", "robotic urology surgery", "uro-oncology", "laser prostate surgery"],
    longTail: ["robotic prostate cancer surgery in Bhubaneswar", "laser stone surgery in Bhubaneswar", "kidney cancer second opinion in Odisha"],
    local: ["Rahat Hospitals Saheed Nagar urologist", "urology consultation in Bhubaneswar", "urologist in Odisha"],
  },
  pageOverrides: {} as Record<string, Partial<PageSEO>>,
};

const page = (label: string, title: string, description: string): PageSEO => ({ label, title, description });

const standard: Record<string, PageSEO> = {
  [paths.home]: page("Home", "Urologist in Bhubaneswar | Dr. Kishore Kumar Behera", "Consult Dr. Kishore Kumar Behera for urology, uro-oncology, robotic surgery and kidney stone care at Rahat Hospitals in Saheed Nagar, Bhubaneswar."),
  [paths.directory]: page("Conditions & Treatments", "Urology Conditions & Treatments in Bhubaneswar | Dr. Kishore Kumar Behera", "Find urology conditions and procedures, including urinary tract cancers, laser stone surgery and laparoscopic urology. Browse by topic or search the treatment directory."),
  [paths.about]: page("About", "About Dr. Kishore Kumar Behera | Uro-Oncologist in Bhubaneswar", "Learn about Dr. Kishore Kumar Behera’s training in urology, uro-oncology and robotic surgery, his hospital affiliations and what to expect during a visit."),
  [paths.gallery]: page("Gallery", "Urology Gallery | Dr. Kishore Kumar Behera", "Browse the practice photo gallery for Dr. Kishore Kumar Behera and the Urology and Kidney Centre in Bhubaneswar."),
  [paths.blog]: page("Patient resources", "Urology Patient Resources | Dr. Kishore Kumar Behera", "Browse patient guides on prostate health, kidney stones, bladder symptoms, urological cancers and what to ask before treatment."),
  [paths.robot]: page("Robotic surgery", "Robotic Urologic Surgery in Bhubaneswar | Dr. Kishore Kumar Behera", "Explore robot-assisted urological procedures for prostate, kidney, bladder and selected testicular cancers with Dr. Kishore Kumar Behera in Bhubaneswar."),
  [paths.contact]: page("Contact", "Appointments & Contact | Dr. Kishore Kumar Behera, Bhubaneswar", "Request a urology appointment with Dr. Kishore Kumar Behera, call the front desk or get directions to Rahat Hospitals in Saheed Nagar, Bhubaneswar."),
  [paths.privacy]: page("Privacy", "Appointment Form Privacy | The Urology and Kidney Centre", "Learn how appointment contact details are handled and when the site connects to external services."),
};

const fallbackMetadata: Record<string, PageSEO> = {
  ...standard,
  ...Object.fromEntries(allServices.map(s => [serviceHref(s), page(s.name, s.title + " | Dr. Kishore Kumar Behera", s.intro)])),
  ...Object.fromEntries(articles.map(a => [a.href, page(a.title, a.title + " | Urology Patient Resources", a.intro)])),
};

const useOfDescription = new Map<string, number>();
for (const item of Object.values(referenceSite.pages)) {
  useOfDescription.set(item.description, (useOfDescription.get(item.description) ?? 0) + 1);
}

export const metadataByPath: Record<string, PageSEO> = {
  ...fallbackMetadata,
  ...Object.fromEntries(Object.entries(referenceSite.pages).map(([url, item]) => {
    const fallback = fallbackMetadata[url];
    const title = item.title.length > 20 ? item.title : fallback?.title || `${item.heading} | Dr. Kishore Kumar Behera`;
    const description = item.description.length > 25 && useOfDescription.get(item.description) === 1
      ? item.description : fallback?.description || `Read about ${item.heading.toLowerCase()} in the Urology and Kidney Centre’s patient resources.`;
    return [url, { title, description, label: item.heading, ...(item.share && { socialImage: item.share }) }];
  })),
};

export const publicRoutes = Object.keys(metadataByPath);
export const absolute = (path: string) => new URL(path, seo.origin).href;

export function pageSEO(path: string) {
  return { ...metadataByPath[path], ...seo.pageOverrides[path] };
}

export function metadataFor(path: string): Metadata {
  const entry = pageSEO(path);
  const url = absolute(entry.canonical || path);
  const image = absolute(entry.socialImage || seo.image);
  return {
    title: entry.title,
    description: entry.description,
    alternates: { canonical: url },
    openGraph: { type: "website", locale: "en_IN", siteName: business.name, title: entry.title, description: entry.description, url, images: [{ url: image, alt: business.name }] },
    twitter: { card: "summary_large_image", title: entry.title, description: entry.description, images: [image] },
  };
}

export type Crumb = readonly [label: string, path: string];

export function siteSchema() {
  const practice = absolute("/#practice");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite", "@id": absolute("/#website"), url: absolute("/"),
        name: business.name, alternateName: business.clinician + " Urology",
        inLanguage: "en-IN", publisher: { "@id": practice },
      },
      {
        "@type": "MedicalClinic", "@id": practice, name: business.name,
        url: absolute("/"), logo: absolute(referenceSite.logo || "/brand.svg"), telephone: business.phone,
        email: business.email, hasMap: business.reviews,
        address: { "@type": "PostalAddress", streetAddress: business.street, addressLocality: business.city, addressRegion: business.region, postalCode: business.postcode, addressCountry: "IN" },
        medicalSpecialty: "https://schema.org/Urologic",
      },
      {
        "@type": "Person", "@id": absolute("/#clinician"), name: business.clinician,
        jobTitle: business.specialty, url: absolute(paths.about), worksFor: { "@id": practice },
        sameAs: [business.hospitalProfile, ...business.socials.map(s => s.href)],
      },
    ],
  };
}

export function breadcrumbSchema(crumbs: readonly Crumb[]) {
  return {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [["Home", "/"], ...crumbs].map(([name, url], i) => ({
      "@type": "ListItem", position: i + 1, name, item: absolute(url),
    })),
  };
}

export function serviceSchema(path: string, name: string, description: string) {
  return {
    "@context": "https://schema.org", "@type": "Service", name, description, url: absolute(path),
    provider: { "@id": absolute("/#practice"), "@type": "MedicalClinic", name: business.name },
    areaServed: { "@type": "City", name: business.city },
  };
}
