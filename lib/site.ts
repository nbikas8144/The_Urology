
import { doctor, whatsappUrl } from "./doctor";

export { whatsappUrl, whatsappMessage } from "./doctor";

export const whatsappNumber = doctor.whatsappNumber;

export const business = {
  name: "Dr. Kishore Kumar Behera",

  clinician: doctor.name,

  specialty: doctor.specialization,

  city: "Bhubaneswar",

  region: "Odisha",

  street: "Kalinga Institute of Medical Sciences (KIMS), Campus 5, KIIT Road, Patia, Bhubaneswar",

  postcode: "751024",

  phone: "+919437716070",

  phoneDisplay: doctor.phone,

  whatsapp: whatsappUrl,

  email: "",

  maps: doctor.maps,

  mapEmbed: doctor.mapEmbed,

  reviews: "https://share.google/CKwdbZnKf3uvFqd2s",

  hospitalProfile: "https://kims.kiit.ac.in/faculty-superspeciality/",

  socials: [
    {
      name: "Instagram",
      href: "https://www.instagram.com/drkishore_kumarbehera?utm_source=ig_web_button_share_sheet&dmpr=ZDNlZDc0MzIxNw==",
    },
    {
      name: "Facebook",
      href: "",
    },
  ],
};

export const paths = {
  home: "/",
  services: "/#Services",
  directory: "/conditions-and-treatments/",
  robot: "/robotic-surgery/",
  about: "/about-us/",
  gallery: "/gallery/",
  blog: "/blogs/",
  contact: "/contact-us/",
  appointment: "/contact-us/#appointment",
  privacy: "/privacy/",
};

export const reference =
  "https://kishorkumarbeheraurology.com";

export const videos = [
  {
    title: "Understanding blood in the urine",
    url: "https://www.instagram.com/reels/DSFlBSiElzh/",
    image: "consultation",
    topic: "Urinary health",
  },
  {
    title: "What to know about kidney cysts",
    url: "https://www.instagram.com/reels/DbG2CTEza4v/",
    image: "imaging",
    topic: "Kidney health",
  },
  {
    title: "Surgery or radiotherapy for prostate cancer",
    url: "https://www.instagram.com/reels/DQb3x6Pk8Wo/",
    image: "robotic-suite",
    topic: "Prostate care",
  },
] as const;

export const educationSources = {
  prostate: [
    "National Cancer Institute · Prostate cancer treatment",
    "https://www.cancer.gov/types/prostate/patient/prostate-treatment-pdq",
  ],

  kidney: [
    "National Cancer Institute · Renal cell cancer treatment",
    "https://www.cancer.gov/types/kidney/patient/kidney-treatment-pdq",
  ],

  bladder: [
    "National Cancer Institute · Bladder cancer treatment",
    "https://www.cancer.gov/types/bladder/patient/bladder-treatment-pdq",
  ],

  testicular: [
    "National Cancer Institute · Testicular cancer treatment",
    "https://www.cancer.gov/types/testicular/patient/testicular-treatment-pdq",
  ],

  penile: [
    "National Cancer Institute · Penile cancer treatment",
    "https://www.cancer.gov/types/penile/patient/penile-treatment-pdq",
  ],

  upper: [
    "National Cancer Institute · Renal pelvis and ureter cancer",
    "https://www.cancer.gov/types/kidney/patient/transitional-cell-treatment-pdq",
  ],

  stones: [
    "NIDDK · Treatment for kidney stones",
    "https://www.niddk.nih.gov/health-information/urologic-diseases/kidney-stones/treatment",
  ],

  bph: [
    "NIDDK · Enlarged prostate",
    "https://www.niddk.nih.gov/health-information/urologic-diseases/prostate-problems/enlarged-prostate-benign-prostatic-hyperplasia",
  ],

  uti: [
    "NIDDK · Bladder infection in adults",
    "https://www.niddk.nih.gov/health-information/urologic-diseases/bladder-infection-uti-in-adults",
  ],

  bladderControl: [
    "NIDDK · Treatment of bladder control problems",
    "https://www.niddk.nih.gov/health-information/urologic-diseases/bladder-control-problems/treatment",
  ],

  smoking: [
    "National Cancer Institute · Bladder cancer causes and risk factors",
    "https://www.cancer.gov/types/bladder/causes-risk-factors",
  ],

  alcohol: [
    "National Kidney Foundation · Alcohol and your kidneys",
    "https://www.kidney.org/kidney-topics/alcohol-and-your-kidneys",
  ],

  fertility: [
    "National Cancer Institute · Fertility issues in boys and men",
    "https://www.cancer.gov/about-cancer/treatment/side-effects/fertility-men",
  ],

  recurrence: [
    "National Cancer Institute · When cancer returns",
    "https://www.cancer.gov/about-cancer/diagnosis-staging/prognosis/recurrent-cancer",
  ],
} as const;

export type Topic = keyof typeof educationSources;

export const photos = {
  "robotic-suite": {
    name: "Robotic operating theatre",
    alt: "Articulated robotic surgery equipment in a light blue operating room",
  },

  consultation: {
    name: "Consultation room",
    alt: "A consultation desk with a model of the kidneys in a bright examination room",
  },

  imaging: {
    name: "Reviewing diagnostic imaging",
    alt: "Gloved hands reviewing medical imaging on a clinical display",
  },

  instruments: {
    name: "Minimally invasive instruments",
    alt: "Minimally invasive surgical instruments arranged on a sterile tray",
  },
} as const;

export type Photo = keyof typeof photos;

// Disable the previous email-based booking system.
export function emailDeliveryEnabled() {
  return false;
}
