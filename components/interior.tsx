import Link from "next/link";
import { AppointmentForm } from "./appointment-form";
import { ClinicMap } from "./clinic-map";
import { Icon } from "./icon";
import { Gallery, PatientLibrary } from "./patient-tools";
import { ArticleCard, ClinicBanner, Disclosures, JsonLd, PageHero, SectionTitle, ServiceCard } from "./site";
import { articles, type Article } from "@/lib/articles";
import { allServices, conditions, robotic, serviceHref, type Section, type Service } from "@/lib/services";
import { business, educationSources, emailDeliveryEnabled, paths, photos, reference, type Photo } from "@/lib/site";
import { absolute, serviceSchema, type Crumb } from "@/lib/seo";

export function ContactPage() {
  return <>
    <PageHero title="Contact and appointments" intro="Request an appointment with Dr. Kishoree Kumar Behera or contact the front desk at Rahat Hospitals." crumbs={[["Contact", paths.contact]]} />
    <div className="section container contact-grid">
      <div className="contact-intro">
        <SectionTitle title="Visit the clinic" />
        <dl className="contact-details">
          <div><dt><Icon name="pin" />Address</dt><dd>{business.street}<br />{business.city}, {business.region} {business.postcode}</dd><dd><a className="text-link" href={business.maps}>Get directions</a></dd></div>
          <div><dt><Icon name="phone" />Phone</dt><dd><a href={`tel:${business.phone}`}>{business.phoneDisplay}</a></dd></div>
          <div><dt><Icon name="mail" />Email</dt><dd><a href={`mailto:${business.email}`}>{business.email}</a></dd></div>
        </dl>
      </div>
      <section id="appointment">
        <h2 className="form-title">Schedule an appointment</h2>
        <AppointmentForm online={emailDeliveryEnabled()} id="contact-appointment" permalink={paths.contact} />
      </section>
    </div>
    <div className="container banner-section"><ClinicMap embed={business.mapEmbed} directions={business.maps} /></div>
  </>;
}

const qualifications: Section[] = [
  ["Qualifications and professional experience", "MBBS and MS in General Surgery from Jawaharlal Nehru Medical College, Belgaum. MCh in Urology in Bhubaneswar and a postdoctoral fellowship in uro-oncology and robotic surgery at Sri Shankara Cancer Foundation, Bengaluru."],
  ["Areas of expertise", "Uro-oncology, minimally invasive and robotic urological surgery, endourology and management of stones and prostate conditions."],
  ["Hospital affiliations", "The practice lists Rahat Hospitals in Saheed Nagar and Bagchi Sri Shankara Cancer Centre in Bhubaneswar. Confirm appointment location with the front desk."],
  ["Professional memberships", "The practice profile lists professional affiliations in urology, uro-oncology and surgery."],
  ["Academic work", "Dr. Behera co-authored a chapter on adrenal disorders in Academy of Uro-Oncology 2024."],
];

export function AboutPage() {
  return <>
    <PageHero title="Meet Dr. Kishore Kumar Behera" intro="Consultant urologist and uro-oncologist in Bhubaneswar, with fellowship training in robotic surgery." crumbs={[["About", paths.about]]} photo="consultation" action />
    <section className="section container split-section about-section">
      <SectionTitle title="About Dr. Kishore Kumar Behera" intro="Dr. Behera consults on conditions of the urinary tract and provides surgical opinions for prostate, bladder, kidney and other urological cancers." />
      <Disclosures items={qualifications} />
    </section>
    <section className="section treatment-section"><div className="container">
      <SectionTitle title="An approach built around each patient" intro="A consultation brings together your history, tests and priorities so you can discuss the diagnosis and whether observation, a procedure or other care is suitable." />
      <div className="feature-pair">
        <div><Icon name="heart" /><h3>Clear discussions</h3><p>Ask about the proposed treatment, alternatives and effects on daily life.</p></div>
        <div><Icon name="calendar" /><h3>Planning from visit to follow-up</h3><p>Review what to bring, what happens after treatment and when to return.</p></div>
      </div>
    </div></section>
    <div className="section container">
      <div className="contact-grid">
        <div><SectionTitle title="Request a consultation" /><p><a className="text-link" href={business.hospitalProfile}>Read Dr. Behera’s Rahat Hospitals profile</a></p><p><a className="text-link" href={business.reviews}>Read Google reviews</a></p></div>
        <AppointmentForm online={emailDeliveryEnabled()} id="about-appointment" permalink={paths.about} />
      </div>
    </div>
    <section className="section container narrow">
      <SectionTitle title="Frequently asked questions" />
      <Disclosures items={[
        ["What should I bring to my first visit?", "Bring relevant test reports or scans, a list of current medicines and any questions you want to discuss."],
        ["Can I ask for a second opinion?", "Yes. Bring copies of pathology, imaging and any treatment plan you already received."],
        ["When is robotic surgery an option?", "The diagnosis, stage, anatomy, overall health and goals of surgery influence whether a robotic approach is suitable."],
        ["How do I confirm where to go?", "Call the front desk to confirm the appointment time and which hospital to visit."],
      ]} />
    </section>
  </>;
}

export function GalleryPage() {
  return <>
    <PageHero title="Gallery" intro="Illustrative views of consultation, diagnostic imaging and minimally invasive urology." crumbs={[["Gallery", paths.gallery]]} />
    <div className="section container">
      <Gallery entries={(Object.keys(photos) as Photo[]).map(photo => ({ src: `/images/${photo}.webp`, alt: photos[photo].alt, caption: photos[photo].name }))} />
      <p className="gallery-note">For photographs of Dr. Behera and his clinical work, visit the <a className="text-link" href={reference + paths.gallery}>original practice photo gallery</a>.</p>
    </div>
  </>;
}

export function BlogPage() {
  return <>
    <PageHero title="Patient resources" intro="Read about urological conditions, treatment options and questions you can bring to your consultation." crumbs={[["Patient resources", paths.blog]]} />
    <section className="section container">
      <SectionTitle title="Urology guides" />
      <PatientLibrary entries={articles.map(article => ({ title: article.title, description: article.intro, category: article.category, card: <ArticleCard article={article} /> }))} />
    </section>
  </>;
}

export function RoboticPage() {
  return <>
    <PageHero title="Robotic urologic surgery in Bhubaneswar" intro="Explore the practice’s four robotic surgery guides and what to ask about suitability, alternatives and recovery." crumbs={[["Robotic surgery", paths.robot]]} photo="robotic-suite" action />
    <section className="section container">
      <SectionTitle title="Robot-assisted procedures" />
      <div className="card-grid">{robotic.map(service => <ServiceCard key={service.slug} service={service} />)}</div>
    </section>
  </>;
}

function SourceLink({ source }: { source: readonly [string, string] }) {
  return <p className="source-link">Further reading from <a href={source[1]}>{source[0]}</a>.</p>;
}

export function ServicePage({ service }: { service: Service }) {
  const destination = serviceHref(service);
  const isRobot = robotic.includes(service);
  const crumbs: Crumb[] = isRobot ? [["Robotic surgery", paths.robot], [service.name, destination]] : [["Services", paths.services], [service.name, destination]];
  const related = allServices.filter(item => item !== service && item.topic === service.topic).slice(0, 3);
  return <>
    <PageHero title={service.title} intro={service.intro} label={isRobot ? "Robotic surgery" : conditions.includes(service) ? "Uro-oncology" : "General urology"} crumbs={crumbs} photo={service.image} action />
    <div className="section container detail-grid">
      <div className="copy">
        {service.sections.map(([heading, copy], index) => <section id={`topic-${index + 1}`} key={heading}><h2>{heading}</h2><p>{copy}</p></section>)}
        <section id="questions"><h2>Frequently asked questions</h2><Disclosures items={service.faq} /></section>
        <SourceLink source={educationSources[service.topic]} />
      </div>
      <aside className="sidebar">
        <h2>On this page</h2>
        <ul>{service.sections.map(([heading], i) => <li key={heading}><a href={`#topic-${i + 1}`}>{heading}</a></li>)}<li><a href="#questions">Frequently asked questions</a></li></ul>
        <Link className="button" href={paths.appointment}>Book a consultation</Link>
      </aside>
    </div>
    {!!related.length && <section className="container banner-section">
      <SectionTitle title="Related treatments" />
      <div className="card-grid">{related.map(item => <ServiceCard key={item.slug} service={item} />)}</div>
    </section>}
    <JsonLd value={serviceSchema(destination, service.title, service.intro)} />
  </>;
}

export function ArticlePage({ article }: { article: Article }) {
  const related = articles.filter(item => item !== article && item.category === article.category).slice(0, 3);
  return <>
    <PageHero title={article.title} intro={article.intro} label={article.category} crumbs={[["Patient resources", paths.blog], [article.title, article.href]]} photo={article.image} />
    <article className="section container narrow copy">
      {article.sections.map(([heading, copy]) => <section key={heading}><h2>{heading}</h2><p>{copy}</p></section>)}
      <SourceLink source={educationSources[article.topic]} />
      <p className="medical-note">This guide provides general information. A clinician can explain what applies to your symptoms or treatment.</p>
      <ClinicBanner />
    </article>
    {!!related.length && <section className="container banner-section">
      <SectionTitle title="Related patient guides" />
      <div className="card-grid">{related.map(item => <ArticleCard key={item.slug} article={item} />)}</div>
    </section>}
    <JsonLd value={{
      "@context": "https://schema.org", "@type": "Article", headline: article.title,
      description: article.intro, mainEntityOfPage: absolute(article.href), inLanguage: "en-IN",
      image: absolute(`/images/${article.image}.webp`), citation: educationSources[article.topic][1],
    }} />
  </>;
}

export function PrivacyPage() {
  return <>
    <PageHero title="Appointment form privacy" intro="How the contact form handles the information you enter." crumbs={[["Privacy", paths.privacy]]} />
    <div className="section container narrow copy">
      <section><h2>What the form asks for</h2><p>The form uses your name, phone number, email, preferred date and any scheduling note to prepare a consultation request. Save medical reports and clinical history for your appointment.</p></section>
      <section><h2>How a request reaches the clinic</h2><p>When online delivery is enabled, the form sends the request to the designated front desk through Resend. In email-draft mode, the site prepares a draft for you to review and send in your email app. The website does not keep an appointment database.</p></section>
      <section><h2>External links and maps</h2><p>The site links to other services, including social media and Google Maps. The embedded map loads when you choose to open it. Those services handle information under their own privacy terms.</p></section>
      <section><h2>Questions about an appointment request</h2><p>Contact the front desk at <a href={`tel:${business.phone}`}>{business.phoneDisplay}</a> or <a href={`mailto:${business.email}`}>{business.email}</a>.</p></section>
    </div>
  </>;
}
