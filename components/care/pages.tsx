import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import localFont from "next/font/local";
import { Breadcrumbs, JsonLd } from "@/components/site";
import { Icon } from "@/components/icon";
import { renderReferenceContent } from "@/components/reference-page";
import { referenceSite, type ReferenceImage } from "@/lib/reference-content";
import { metadataByPath, serviceSchema } from "@/lib/seo";
import { business, educationSources, paths } from "@/lib/site";
import { conditions, procedures, robotic, serviceHref, type Section, type Service } from "@/lib/services";
import { AnatomyExplorer, type AnatomyKind } from "./anatomy";
import { CareMotion, TreatmentDirectory, TreatmentTabs, type DirectoryEntry } from "./interactions";
import "./care.css";

const jakarta = localFont({
  src: "../../node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2",
  variable: "--care-heading-font", weight: "200 800", display: "swap", preload: false,
});
const inter = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--care-body-font", weight: "100 900", display: "swap", preload: false,
});

const [prostate, kidney, bladder, testicular, penile, upper] = conditions;
const [laser, laparoscopic] = procedures;
const [robotProstate, robotBladder, robotKidney, robotTesticular] = robotic;

const media = {
  robot: { src: "/images/robotic-suite.webp", alt: "Illustrative operating theatre with articulated surgical equipment" },
  instruments: { src: "/images/instruments.webp", alt: "Minimally invasive surgical instruments arranged on a sterile tray" },
  consultation: { src: "/images/consultation.webp", alt: "Illustrative consultation room with a kidney model on the desk" },
  doctor: { src: "/reference-media/rahil-pradhan-e1788352014626-480a56d60ba6.webp", alt: "Dr. Rahul Pradhan" },
  console: { src: "/reference-media/image1-e1794385930118-1215e9b24c87.webp", alt: "Dr. Rahul Pradhan seated at a surgical robot console" },
  pelvis: { src: "/reference-media/picture1-04f7ef7954ff.webp", alt: "Discreet educational model of the male pelvis and urinary tract" },
  laparoscopic: { src: "/reference-media/dr-rahul-pradhan-laproscopic-400x284-ff69ae4f3f6a.webp", alt: "Dr. Rahul Pradhan during laparoscopic surgery" },
} satisfies Record<string, ReferenceImage>;

const plans = {
  robotic: [
    ["Review your options", "Discuss your diagnosis, any previous treatment and the available approaches with your surgical team."],
    ["Prepare for the procedure", "Review your medicines, tests and hospital instructions with the care team."],
    ["Plan recovery", "Confirm your discharge instructions and when to return for your review."],
    ["Attend follow-up", "Review results, recovery and any ongoing monitoring with your care team."],
  ],
  prostateRecovery: [
    ["Before discharge", "Ask how to care for your catheter and who to contact if you have a problem."],
    ["Early recovery", "Confirm when the team plans to remove the catheter and when you can resume daily activities."],
    ["Follow-up", "Discuss urinary function, sexual function and your PSA monitoring plan."],
  ],
  bladderRecovery: [
    ["Before discharge", "Practise the recommended urinary diversion care with your team."],
    ["Recovery review", "Bring questions about daily changes, stoma care if applicable, and the pathology results."],
    ["Ongoing follow-up", "Confirm your surveillance plan, including which tests and appointments you will need."],
  ],
  testicular: [
    ["Consultation", "Share symptoms and prior results and discuss whether an ultrasound or further tests are appropriate."],
    ["Treatment planning", "Ask about the diagnosis, the role of surgery and any fertility questions you want to address."],
    ["Follow-up", "Review results together and confirm your monitoring schedule."],
  ],
} satisfies Record<string, readonly Section[]>;

const kidneyOptions: readonly Section[] = [
  ["Partial nephrectomy", "This removes the tumour and aims to preserve functioning kidney tissue when that is feasible."],
  ["Radical nephrectomy", "This removes the affected kidney. Tumour size, position, extent and overall kidney function help guide the decision."],
];

const prostateOptions: readonly Section[] = [
  ["Active surveillance", "Monitoring may be considered for selected patients. Ask which test results would change the plan."],
  ["Surgery", "Surgery may be an option when removal of the prostate is appropriate. Discuss the potential effects on urinary and sexual function."],
  ["Radiation and medicines", "The role of radiation or medicines depends on the characteristics and stage of the cancer. Ask where each fits in your plan."],
];

const bladderOptions: readonly Section[] = [
  ["Scope-based treatment", "A procedure through a scope can remove tissue for diagnosis or treatment. Further treatment depends on the findings."],
  ["Treatment into the bladder", "Treatment delivered directly into the bladder may be discussed for selected non-muscle-invasive cancers."],
  ["Surgery and other approaches", "The team can discuss bladder removal, chemotherapy or a bladder-preserving plan when appropriate."],
];

function Frame({ children, layout }: { children: ReactNode; layout: string }) {
  return <div className={`care-page ${jakarta.variable} ${inter.variable}`} data-care-layout={layout}>
    {children}
    <CareMotion />
  </div>;
}

function CarePhoto({ photo, eager = false, sizes = "(max-width: 700px) 100vw, (max-width: 1240px) 56vw, 700px" }: {
  photo: ReferenceImage; eager?: boolean; sizes?: string;
}) {
  return <Image src={photo.src} alt={photo.alt} fill sizes={sizes} loading={eager ? "eager" : "lazy"}
    fetchPriority={eager ? "high" : "auto"} />;
}

function LinkButton({ href, children, outline = false, icon = "arrow" }: {
  href: string; children: ReactNode; outline?: boolean; icon?: string;
}) {
  return <Link href={href} className={`care-button${outline ? " care-button--outline" : ""}`}>
    {children}<Icon name={icon} size={17}/>
  </Link>;
}

function Hero({ pathname, title, description, family, layout, visual, photo, tag, secondary, privateBooking = false }: {
  pathname: string; title: string; description: string; family: "condition" | "procedure" | "robotic" | "robotic-hub" | "directory";
  layout: string; visual?: ReactNode; photo?: ReferenceImage; tag?: string;
  secondary?: { href: string; label: string }; privateBooking?: boolean;
}) {
  const roboticChild = family === "robotic";
  const detail = family !== "directory" && family !== "robotic-hub";
  const group = family === "robotic" || family === "robotic-hub" ? "Robotic surgery" :
    family === "procedure" ? "Minimally invasive urology" : family === "directory" ? "Urology care" : "Urological cancer care";
  const crumbs = [
    ...(detail ? [[roboticChild ? "Robotic surgery" : "Conditions & Treatments", roboticChild ? paths.robot : paths.directory] as const] : []),
    [title.replace(/ in Bhubaneswar$/, ""), pathname] as const,
  ];
  const match = title.match(/^(.*) in Bhubaneswar$/);
  return <header className={`care-hero care-hero--${layout}`}>
    {photo && <div className="care-hero-photo"><CarePhoto photo={photo} eager />{tag && <p>{tag}</p>}</div>}
    <div className="care-wrap care-hero-wrap">
      <Breadcrumbs crumbs={crumbs} />
      <div className="care-hero-content">
        <div className="care-hero-copy">
          <p className="care-eyebrow"><span />{group}</p>
          <h1>{match ? <>{match[1]} <span>in Bhubaneswar</span></> : title}</h1>
          <p className="care-hero-description">{description}</p>
          <div className="care-actions">
            {family === "directory" && secondary ? <LinkButton href={secondary.href}>{secondary.label}</LinkButton> :
              <LinkButton href={paths.appointment} icon={privateBooking ? "lock" : "calendar"}>
                {privateBooking ? "Request a confidential consultation" : "Book a consultation"}
              </LinkButton>}
            {secondary && family !== "directory" && <LinkButton href={secondary.href} outline>{secondary.label}</LinkButton>}
          </div>
        </div>
        {visual && <div className="care-hero-visual">{visual}</div>}
      </div>
    </div>
  </header>;
}

function Band({ title, children, id, tone }: {
  title: string; children: ReactNode; id?: string; tone?: "ice" | "deep";
}) {
  return <section id={id} className={`care-band${tone ? ` care-band--${tone}` : ""}`}>
    <div className="care-wrap">
      <h2>{title}</h2>
      {children}
    </div>
  </section>;
}

function InformationCards({ items, icons, featured = false }: {
  items: readonly Section[]; icons: readonly string[]; featured?: boolean;
}) {
  return <div className={`care-info-grid${featured ? " care-info-grid--featured" : ""}`}>
    {items.map(([heading, copy], index) => <article key={heading} className="care-info-card" data-care-enter>
      <span className="care-glyph"><Icon name={icons[index] ?? "clipboard"}/></span>
      <h3>{heading}</h3><p>{copy}</p>
    </article>)}
  </div>;
}

function Disclosures({ items }: { items: readonly Section[] }) {
  return <div className="care-disclosures">
    {items.map(([heading, copy]) => <details key={heading}>
      <summary>{heading}<Icon name="plus" size={19}/></summary><p>{copy}</p>
    </details>)}
  </div>;
}

function Journey({ steps, compact = false }: { steps: readonly Section[]; compact?: boolean }) {
  return <ol className={`care-journey${compact ? " care-journey--compact" : ""}`}>
    {steps.map(([heading, copy], index) => <li key={heading} data-care-enter>
      <span className="care-journey-marker" aria-hidden="true">{index + 1}</span>
      <div><h3>{heading}</h3><p>{copy}</p></div>
    </li>)}
  </ol>;
}

function Related({ entries }: { entries: readonly Service[] }) {
  return <div className="care-related">
    {entries.map(service => <Link key={service.slug} href={serviceHref(service)} className="care-related-card" data-care-enter>
      <span className="care-glyph"><Icon name={service.icon} /></span>
      <div><h3>{service.name}</h3><p>{service.intro}</p></div>
      <Icon name="arrow" size={20}/>
    </Link>)}
  </div>;
}

function Consultation({ confidential = false }: { confidential?: boolean }) {
  return <section className="care-wrap care-consultation">
    <div>
      <h2>{confidential ? "Discuss your concerns in a confidential consultation" : `Discuss your options with ${business.clinician}`}</h2>
      <p>{business.specialty} · {business.city}</p>
    </div>
    <LinkButton href={paths.appointment} icon={confidential ? "lock" : "calendar"}>
      {confidential ? "Request a private appointment" : "Request an appointment"}
    </LinkButton>
  </section>;
}

function ClinicGuide({ service, pathname }: { service: Service; pathname: string }) {
  const source = referenceSite.pages[pathname];
  const [label, href] = educationSources[service.topic];
  return <section className="care-guide" id="clinical-guide">
    <div className="care-wrap care-guide-title"><h2>Complete clinical guide</h2></div>
    {source ? <div className="reference-body reference-service care-approved">
      {renderReferenceContent(source.html, pathname, true)}
    </div> : <div className="care-wrap"><Disclosures items={service.sections}/></div>}
    <p className="care-wrap care-source"><a href={href}>{label}</a></p>
  </section>;
}

function SplitNote({ photo, title, children }: { photo?: ReferenceImage; title: string; children: ReactNode }) {
  return <div className="care-split-note" data-care-enter>
    {photo && <div className="care-note-photo"><CarePhoto photo={photo} sizes="(max-width: 700px) 100vw, 480px" /></div>}
    <div><h3>{title}</h3>{children}</div>
  </div>;
}

const directoryEntries: DirectoryEntry[] = [...conditions, ...procedures].map(service => ({
  href: serviceHref(service),
  name: service.name,
  intro: service.intro,
  icon: service.icon,
  category: conditions.includes(service) ? "Cancer care" : service === laser ? "Stone care" : "Minimally invasive",
  keywords: service === upper ? "UTUC ureter renal pelvis" : service === laser ? "kidney stones ureteroscopy endourology" : service === laparoscopic ? "keyhole laparoscopy" : "",
}));

export function ConditionsDirectoryPage() {
  return <Frame layout="directory">
    <Hero title="Conditions & Treatments" pathname={paths.directory} description="Find a urology condition or procedure, review what to expect, and choose a guide to read before your consultation."
      family="directory" layout="directory" secondary={{ href: "#treatment-list", label: "Browse treatments" }}
      visual={<div className="care-directory-motif" aria-hidden="true">
        <span><Icon name="kidney" size={78}/></span><span><Icon name="bladder" size={53}/></span>
        <span><Icon name="prostate" size={48}/></span><span><Icon name="stone" size={34}/></span>
      </div>} />
    <Band title="Find your treatment"><TreatmentDirectory entries={directoryEntries}/></Band>
    <section className="care-wrap care-directory-robot" data-care-enter>
      <div><h2>Robotic surgery</h2><p>Explore the robotic procedure guides, from treatment planning to follow-up.</p></div>
      <LinkButton href={paths.robot} outline>Explore robotic surgery</LinkButton>
    </section>
  </Frame>;
}

const equipment: readonly Section[] = [
  ["Surgeon console", "The surgeon uses the console to view the operating area and control the instruments."],
  ["Camera system", "A camera sends a magnified view of the surgical field to the console."],
  ["Robotic instruments", "The system translates the surgeon’s movements to instruments used through small incisions."],
];

export function RoboticSurgeryPage() {
  return <Frame layout="robotic-overview">
    <Hero title="Robotic surgery" pathname={paths.robot} family="robotic-hub" layout="cinema" photo={media.robot} tag="Illustrative robotic operating theatre"
      description="Explore surgeon-controlled robotic techniques for selected urological procedures, and learn what to discuss before deciding on treatment."
      secondary={{ href: "#robotic-procedures", label: "Explore procedures" }}/>
    <Band title="Inside the robotic system">
      <TreatmentTabs items={equipment} name="Robotic equipment highlights" visuals={[media.console, media.robot, media.instruments].map(photo =>
        <div key={photo.src} className="care-equipment-photo"><CarePhoto photo={photo} sizes="(max-width: 700px) 95vw, 520px" /></div>
      )}/>
      <p className="care-source"><a href="https://www.fda.gov/medical-devices/surgery-devices/computer-assisted-surgical-systems">FDA · How computer-assisted surgical systems work</a></p>
    </Band>
    <Band title="Potential benefits and risks" tone="ice">
      <InformationCards icons={["focus", "shield"]} items={[
        ["Potential benefits", "A minimally invasive approach may involve smaller incisions and a shorter hospital stay for some procedures. The expected benefits depend on the operation and your individual situation."],
        ["Risks to discuss", "Robotic-assisted surgery still carries surgical and anaesthetic risks, including bleeding or infection. Ask about procedure-specific risks, alternatives and the possibility of changing the surgical approach."],
      ]}/>
      <p className="care-source"><a href="https://medlineplus.gov/ency/article/007339.htm">MedlinePlus · Robot-assisted surgery</a></p>
    </Band>
    <Band title="Planning your surgery and recovery"><Journey steps={plans.robotic}/></Band>
    <Band title="Robotic surgery procedures" id="robotic-procedures" tone="ice"><Related entries={robotic}/></Band>
    <Consultation/>
  </Frame>;
}

type DetailLayout = {
  layout: string;
  hero: string;
  anatomy?: AnatomyKind;
  photo?: ReferenceImage;
  caption?: string;
  confidential?: boolean;
  sections: ReactNode;
  related: readonly Service[];
};
const designs: [Service, DetailLayout][] = [
  [robotProstate, {
    layout: "robot-prostate", hero: "dark-split", anatomy: "prostate",
    sections: <>
      <Band title="Procedure overview"><TreatmentTabs name="Prostate surgery overview" items={robotProstate.sections}/></Band>
      <Band title="What to weigh before surgery" tone="ice"><Disclosures items={[robotProstate.sections[0], ...robotProstate.faq]}/></Band>
      <Band title="Recovery timeline"><Journey steps={plans.prostateRecovery}/></Band>
    </>, related: [prostate, robotBladder],
  }],
  [robotBladder, {
    layout: "robot-bladder", hero: "reverse", anatomy: "bladder",
    sections: <>
      <Band title="Planning a bladder operation"><Disclosures items={robotBladder.sections}/></Band>
      <Band title="Urinary reconstruction" tone="deep">
        <SplitNote title={robotBladder.faq[0][0]}><p>{robotBladder.faq[0][1]}</p></SplitNote>
      </Band>
      <Band title="Recovery and follow-up"><Journey steps={plans.bladderRecovery} compact/></Band>
    </>, related: [bladder, robotKidney],
  }],
  [robotKidney, {
    layout: "robot-kidney", hero: "split", anatomy: "kidney",
    sections: <>
      <Band title="Compare kidney surgery options" tone="ice"><Disclosures items={kidneyOptions}/></Band>
      <Band title="Kidney preservation">
        <SplitNote photo={{src: "/images/imaging.webp", alt: "Illustrative clinical imaging review"}} title={robotKidney.sections[1][0]}>
          <p>{robotKidney.sections[1][1]}</p>
        </SplitNote>
      </Band>
      <Band title="Recovery and follow-up"><InformationCards items={[robotKidney.sections[2], ...robotKidney.faq]} icons={["activity", "kidney"]}/></Band>
    </>, related: [kidney, upper],
  }],
  [robotTesticular, {
    layout: "robot-testicular", hero: "cinema", photo: media.console, caption: "Dr. Rahul Pradhan at a surgical console",
    sections: <>
      <Band title="Where robotic surgery may fit"><InformationCards items={[robotTesticular.sections[0], ...robotTesticular.faq]} icons={["focus", "clipboard"]} featured/></Band>
      <Band title="Procedure and recovery questions" tone="ice"><Disclosures items={robotTesticular.sections.slice(1)}/></Band>
      <Band title="Care and follow-up"><Journey steps={plans.testicular}/></Band>
    </>, related: [testicular, robotProstate],
  }],
  [prostate, {
    layout: "prostate", hero: "split", anatomy: "prostate",
    sections: <>
      <Band title="Symptoms and what they can mean">
        <Disclosures items={[prostate.sections[1], prostate.faq[0]]}/>
      </Band>
      <Band title="From assessment to diagnosis" tone="ice">
        <Journey steps={[
          ["Consultation and PSA", "Review urinary symptoms, family history and the context of any PSA result."],
          ["Further tests", "The clinician may discuss prostate MRI or biopsy, depending on the findings."],
          ["Results and staging", "When cancer is found, the grade and stage help guide the treatment discussion."],
        ]}/>
      </Band>
      <Band title="Treatment options"><TreatmentTabs items={prostateOptions} name="Prostate cancer treatment options"/></Band>
    </>, related: [robotProstate, bladder],
  }],
  [kidney, {
    layout: "kidney", hero: "dark-split", anatomy: "kidney",
    sections: <>
      <Band title="Understanding a kidney mass"><InformationCards items={[kidney.sections[0], kidney.sections[1]]} icons={["kidney", "focus"]} featured/></Band>
      <Band title="Compare treatment approaches" tone="ice"><TreatmentTabs items={[...kidneyOptions, kidney.sections[3]]} name="Kidney cancer treatment comparison"/></Band>
    </>, related: [robotKidney, upper],
  }],
  [bladder, {
    layout: "bladder", hero: "reverse", anatomy: "bladder",
    sections: <>
      <Band title="Warning signs to discuss"><InformationCards items={[bladder.sections[0], ...bladder.faq]} icons={["activity", "clipboard"]}/></Band>
      <Band title="Diagnosis and staging" tone="deep"><SplitNote title="Cystoscopy and tissue testing"><p>{bladder.sections[1][1]}</p></SplitNote></Band>
      <Band title="Treatment options"><TreatmentTabs items={bladderOptions} name="Bladder cancer treatment options"/></Band>
    </>, related: [robotBladder, upper],
  }],
  [testicular, {
    layout: "testicular", hero: "portrait", photo: media.doctor,
    sections: <>
      <Band title="Awareness and assessment" tone="ice"><InformationCards items={[...testicular.faq, testicular.sections[0], testicular.sections[1]]} icons={["activity", "layers", "focus"]}/></Band>
      <Band title="What the care pathway may include"><Journey steps={plans.testicular} compact/></Band>
      <Band title="Fertility and follow-up"><Disclosures items={testicular.sections.slice(2)}/></Band>
    </>, related: [robotTesticular, prostate],
  }],
  [penile, {
    layout: "penile", hero: "privacy", photo: media.consultation, confidential: true,
    sections: <>
      <Band title="What to discuss in your consultation" tone="ice"><Disclosures items={penile.sections}/></Band>
      <Band title="Planning treatment and follow-up"><SplitNote photo={media.pelvis} title={penile.faq[0][0]}><p>{penile.faq[0][1]}</p></SplitNote></Band>
    </>, related: [testicular, bladder],
  }],
  [upper, {
    layout: "upper", hero: "split", anatomy: "upper",
    sections: <>
      <Band title="Where upper tract urothelial cancer develops"><InformationCards items={upper.sections.slice(0, 2)} icons={["kidney", "activity"]} featured/></Band>
      <Band title="Diagnosis, treatment and surveillance" tone="ice"><Journey steps={upper.sections.slice(2).concat(upper.faq)}/></Band>
    </>, related: [kidney, bladder],
  }],
  [laser, {
    layout: "laser", hero: "reverse", anatomy: "stone",
    sections: <>
      <Band title="When laser treatment may be appropriate"><Disclosures items={[laser.sections[0], ...laser.faq]}/></Band>
      <Band title="From assessment to prevention" tone="ice"><Journey steps={laser.sections}/></Band>
    </>, related: [laparoscopic, kidney],
  }],
  [laparoscopic, {
    layout: "laparoscopic", hero: "portrait", photo: media.laparoscopic,
    sections: <>
      <Band title="Understanding keyhole urology"><SplitNote photo={media.instruments} title={laparoscopic.sections[1][0]}><p>{laparoscopic.sections[1][1]}</p></SplitNote></Band>
      <Band title="Suitability and planning" tone="ice"><InformationCards items={[laparoscopic.sections[0], laparoscopic.sections[2], ...laparoscopic.faq]} icons={["scope", "clipboard", "layers"]}/></Band>
    </>, related: [laser, robotKidney],
  }],
];
const detailLayouts = Object.fromEntries(designs.map(([entry, design]) => [entry.slug, design]));

export function CareDetailPage({ service }: { service: Service }) {
  const details = detailLayouts[service.slug];
  const pathname = serviceHref(service);
  const family = robotic.includes(service) ? "robotic" : procedures.includes(service) ? "procedure" : "condition";
  return <Frame layout={details.layout}>
    <Hero title={service.title} pathname={pathname} family={family} description={service.intro} layout={details.hero}
      photo={details.photo} tag={details.caption} privateBooking={details.confidential}
      visual={details.anatomy && <AnatomyExplorer kind={details.anatomy}/>}
      secondary={{ href: "#clinical-guide", label: "Read the clinical guide" }}/>
    {details.sections}
    <ClinicGuide service={service} pathname={pathname}/>
    <Band title="Related care" tone="ice"><Related entries={details.related}/></Band>
    <Consultation confidential={details.confidential}/>
    <JsonLd value={serviceSchema(pathname, referenceSite.pages[pathname]?.heading ?? service.title, metadataByPath[pathname].description)}/>
  </Frame>;
}
