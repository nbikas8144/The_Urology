export const business = {
  name: "The Urology and Kidney Centre",
  clinician: "Dr. Rahul Pradhan",
  specialty: "Consultant urologist and uro-oncologist",
  city: "Bhubaneswar",
  region: "Odisha",
  street: "Ground Floor, Rahat Hospitals, Plot 349, Saheed Nagar",
  postcode: "751007",
  phone: "+919740161161",
  whatsapp: "https://api.whatsapp.com/send/?phone=919740161161&text&type=phone_number&app_absent=0",
  phoneDisplay: "+91 97401 61161",
  email: "rahat.frontoffice@gmail.com",
  maps: "https://www.google.com/maps/search/?api=1&query=Urology+and+Kidney+Centre+Dr+Rahul+Pradhan+Saheed+Nagar+Bhubaneswar",
  reviews: "https://www.google.com/maps?cid=11481392343604669059",
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3742.2053354024456!2d85.84341377597839!3d20.291766212681846!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a19097b5ee05203%3A0x9f56198167722a83!2sUrology%20and%20Kidney%20Centre%20-%20Dr.%20Rahul%20Pradhan!5e0!3m2!1sen!2sin!4v1769066445500!5m2!1sen!2sin",
  hospitalProfile: "https://rahathospital.com/dr-rahul-pradhan/",
  socials: [
    { name: "Instagram", href: "https://www.instagram.com/dr.pradhan_urocancersurgeon/" },
    { name: "Facebook", href: "https://www.facebook.com/dr.pradhan.urocancersurgeon/" },
    { name: "LinkedIn", href: "https://in.linkedin.com/in/rahul-pradhan-3b534b91" },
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

export const reference = "https://rahulpradhanurology.com";

export const videos = [
  { title: "Understanding blood in the urine", url: "https://www.instagram.com/reels/DSFlBSiElzh/", image: "consultation", topic: "Urinary health" },
  { title: "What to know about kidney cysts", url: "https://www.instagram.com/reels/DbG2CTEza4v/", image: "imaging", topic: "Kidney health" },
  { title: "Surgery or radiotherapy for prostate cancer", url: "https://www.instagram.com/reels/DQb3x6Pk8Wo/", image: "robotic-suite", topic: "Prostate care" },
] as const;

export const educationSources = {
  prostate: ["National Cancer Institute · Prostate cancer treatment", "https://www.cancer.gov/types/prostate/patient/prostate-treatment-pdq"],
  kidney: ["National Cancer Institute · Renal cell cancer treatment", "https://www.cancer.gov/types/kidney/patient/kidney-treatment-pdq"],
  bladder: ["National Cancer Institute · Bladder cancer treatment", "https://www.cancer.gov/types/bladder/patient/bladder-treatment-pdq"],
  testicular: ["National Cancer Institute · Testicular cancer treatment", "https://www.cancer.gov/types/testicular/patient/testicular-treatment-pdq"],
  penile: ["National Cancer Institute · Penile cancer treatment", "https://www.cancer.gov/types/penile/patient/penile-treatment-pdq"],
  upper: ["National Cancer Institute · Renal pelvis and ureter cancer", "https://www.cancer.gov/types/kidney/patient/transitional-cell-treatment-pdq"],
  stones: ["NIDDK · Treatment for kidney stones", "https://www.niddk.nih.gov/health-information/urologic-diseases/kidney-stones/treatment"],
  bph: ["NIDDK · Enlarged prostate", "https://www.niddk.nih.gov/health-information/urologic-diseases/prostate-problems/enlarged-prostate-benign-prostatic-hyperplasia"],
  uti: ["NIDDK · Bladder infection in adults", "https://www.niddk.nih.gov/health-information/urologic-diseases/bladder-infection-uti-in-adults"],
  bladderControl: ["NIDDK · Treatment of bladder control problems", "https://www.niddk.nih.gov/health-information/urologic-diseases/bladder-control-problems/treatment"],
  smoking: ["National Cancer Institute · Bladder cancer causes and risk factors", "https://www.cancer.gov/types/bladder/causes-risk-factors"],
  alcohol: ["National Kidney Foundation · Alcohol and your kidneys", "https://www.kidney.org/kidney-topics/alcohol-and-your-kidneys"],
  fertility: ["National Cancer Institute · Fertility issues in boys and men", "https://www.cancer.gov/about-cancer/treatment/side-effects/fertility-men"],
  recurrence: ["National Cancer Institute · When cancer returns", "https://www.cancer.gov/about-cancer/diagnosis-staging/prognosis/recurrent-cancer"],
} as const;

export type Topic = keyof typeof educationSources;

export const photos = {
  "robotic-suite": { name: "Robotic operating theatre", alt: "Articulated robotic surgery equipment in a light blue operating room" },
  consultation: { name: "Consultation room", alt: "A consultation desk with a model of the kidneys in a bright examination room" },
  imaging: { name: "Reviewing diagnostic imaging", alt: "Gloved hands reviewing medical imaging on a clinical display" },
  instruments: { name: "Minimally invasive instruments", alt: "Minimally invasive surgical instruments arranged on a sterile tray" },
} as const;

export type Photo = keyof typeof photos;

export function emailDeliveryEnabled() {
  return Boolean(process.env.RESEND_API_KEY && process.env.APPOINTMENT_FROM && process.env.APPOINTMENT_TO);
}
