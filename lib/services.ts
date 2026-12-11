import type { Photo, Topic } from "./site";

export type Section = readonly [heading: string, copy: string];
export type Service = {
  slug: string;
  name: string;
  title: string;
  intro: string;
  topic: Topic;
  icon: "prostate" | "kidney" | "bladder" | "shield" | "scope" | "stone" | "robot";
  image: Photo;
  sections: readonly Section[];
  faq: readonly Section[];
};

const location = " in Bhubaneswar";
const service = (slug: string, name: string, headline: string, topic: Topic, icon: Service["icon"], image: Photo, intro: string, sections: readonly Section[], faq: readonly Section[]): Service => ({
  slug: slug + "-in-bhubaneswar", name, title: headline + location, topic, icon, image, intro, sections, faq,
});

export const conditions: Service[] = [
  service("prostate-cancer-treatment", "Prostate cancer", "Prostate Cancer Treatment", "prostate", "prostate", "consultation",
    "Consultation for an elevated PSA, a new prostate cancer diagnosis or a second opinion on your treatment options.",
    [
      ["Types of prostate cancer", "Most prostate cancers develop in the gland cells and are called adenocarcinomas. The biopsy report gives the cancer type and grade, which help guide the next steps."],
      ["Symptoms and risk factors", "Early prostate cancer often has no symptoms. Age and family history can affect risk. Changes in urination can have several causes and should be assessed in context."],
      ["Diagnosis and staging", "A PSA result is considered alongside your history and examination. An MRI or a biopsy may be discussed, depending on the findings. When cancer is found, its grade and stage help inform the plan."],
      ["Treatment options", "Depending on the cancer and your priorities, options can include active surveillance, surgery, radiation or medicines. Ask about potential effects on bladder control and sexual function before choosing a treatment."],
    ],
    [["Does a raised PSA confirm cancer?", "A PSA test alone cannot make a diagnosis. An enlarged prostate, inflammation and other factors can also raise PSA. Your clinician can discuss which follow-up tests are appropriate."], ["When is robotic surgery considered?", "It may be one option for selected patients when removal of the prostate is appropriate. A consultation can cover alternatives and recovery."]]),
  service("kidney-cancer-treatment", "Kidney cancer", "Kidney Cancer Treatment", "kidney", "kidney", "imaging",
    "An assessment of a kidney mass, with discussion of imaging, kidney function and treatment options suited to the findings.",
    [
      ["Symptoms of kidney cancer", "A kidney mass can be found on a scan carried out for another reason. Blood in the urine or persistent pain in the side can also prompt assessment."],
      ["Tests and staging", "CT or MRI can show the size and location of the mass. Blood tests help assess kidney function. The imaging and, where appropriate, a biopsy help the care team decide how to proceed."],
      ["Surgical options", "Partial nephrectomy removes the tumour while preserving as much kidney as practical. Radical nephrectomy removes the affected kidney when that approach is more appropriate."],
      ["Non-surgical options", "For selected small masses, monitoring or ablation may be discussed. An oncology team can advise on systemic treatment if disease has spread."],
    ],
    [["Can the rest of the kidney be preserved?", "Sometimes. The size and position of the mass, existing kidney function and safety of surgery all affect whether partial nephrectomy is feasible."]]),
  service("bladder-cancer-treatment", "Bladder cancer", "Bladder Cancer Treatment", "bladder", "bladder", "imaging",
    "Evaluation of possible bladder tumours and support with diagnosis, treatment planning and follow-up.",
    [
      ["Common symptoms", "Visible blood in the urine can come and go. Urinary urgency, burning or frequent urination can also occur and have many possible causes."],
      ["Diagnosis and stage", "A cystoscopy lets a urologist examine the bladder. Removing tissue through the urethra for testing can show the type, grade and depth of the tumour."],
      ["Treatment options", "Options depend on whether the cancer has reached the bladder muscle. They may include tumour removal through a scope, treatment given into the bladder, surgery, chemotherapy or a bladder-preserving treatment plan."],
      ["Follow-up care", "Follow-up often includes repeat cystoscopy or imaging. If bladder removal is recommended, discuss urinary diversion options and day-to-day care before surgery."],
    ],
    [["Is blood in the urine always from cancer?", "Several conditions, including stones and infections, can cause bleeding. Arrange an evaluation even if the bleeding stops."]]),
  service("testicular-cancer-treatment", "Testicular cancer", "Testicular Cancer Treatment", "testicular", "shield", "consultation",
    "Assessment of a testicular lump or a confirmed diagnosis, including discussion of treatment, fertility and follow-up.",
    [
      ["Types of testicular cancer", "Most testicular cancers are germ-cell tumours. Seminomas and non-seminomas can require different follow-up and additional treatment."],
      ["How testicular cancer is diagnosed", "The evaluation may include examination, an ultrasound and blood tests for tumour markers. Imaging helps check the extent of disease when indicated."],
      ["Treatment options", "Removal of the affected testicle through a groin incision is often the initial operation. Further options can include surveillance, chemotherapy, radiotherapy or selected lymph-node surgery."],
      ["Fertility and follow-up", "Ask about sperm banking before treatment when possible. A follow-up schedule is planned using the tumour type, stage and treatment received."],
    ],
    [["What should I do about a new lump?", "Arrange an examination. A lump can have several causes and an ultrasound can help tell them apart. Sudden severe testicular pain needs emergency assessment."]]),
  service("penile-cancer-treatment", "Penile cancer", "Penile Cancer Treatment", "penile", "shield", "consultation",
    "Confidential evaluation of persistent penile changes and a discussion of biopsy, staging and treatment choices.",
    [
      ["Types and risk factors", "Most penile cancers begin in squamous cells. HPV infection and smoking are among the associated risk factors. A persistent sore or change in the skin needs assessment."],
      ["Staging and diagnosis", "A clinician examines the area and may recommend biopsy. Imaging and assessment of the groin lymph nodes can help establish the extent of confirmed disease."],
      ["Treatment options", "Selected early tumours may be suitable for tissue-preserving treatment. More extensive disease may require wider surgery or additional therapy."],
      ["Planning and recovery", "Discuss urinary function, sexual function, wound care and follow-up before making a treatment decision."],
    ],
    [["Can treatment preserve penile tissue?", "Tissue-preserving options may be considered for selected tumours, depending on size, location, depth and whether the cancer can be cleared safely."]]),
  service("upper-tract-urothelial-cancer-treatment", "Upper tract urothelial cancer", "Upper Tract Urothelial Cancer Treatment", "upper", "kidney", "imaging",
    "Assessment and treatment planning for urothelial cancer in the renal pelvis or ureter.",
    [
      ["Understanding upper tract urothelial cancer", "UTUC starts in the lining of the renal pelvis or ureter. It differs from cancer that starts in the kidney tissue itself."],
      ["Signs and risk factors", "Blood in the urine is a common reason for evaluation. Pain in the side can occur. Tobacco exposure and certain inherited conditions can affect risk."],
      ["Diagnostic procedures", "Imaging of the urinary tract, urine tests and ureteroscopy can help locate the tumour and determine which further tests are needed."],
      ["Treatment and surveillance", "A kidney-sparing approach may suit some lower-risk tumours. Higher-risk disease may require removal of the kidney and ureter. Follow-up can include bladder checks and imaging."],
    ],
    [["Why is the bladder monitored afterward?", "The bladder has the same lining as the upper urinary tract, and urothelial cancer can develop there later. Your team can explain your follow-up schedule."]]),
];

export const procedures: Service[] = [
  service("laser-stone-surgery", "Laser stone surgery", "Laser Stone Surgery", "stones", "stone", "instruments",
    "Consultation for kidney or ureteric stones, including a review of when a scope-based laser procedure may be appropriate.",
    [
      ["When laser treatment is considered", "Stone size, location, pain, blockage and infection risk influence treatment. Some stones can pass with monitoring. Others need a procedure."],
      ["Laser stone surgery techniques", "In ureteroscopy, a narrow scope passes through the urinary tract. A laser can break the stone into pieces. A temporary stent may be used when needed."],
      ["Recovery and prevention", "Ask when a stent should be removed and what symptoms require a call. Stone analysis and follow-up testing can help guide prevention."],
    ],
    [["Does every stone need surgery?", "No. The care team considers the scan, symptoms, overall health and whether urine drainage is blocked. Fever with suspected stone obstruction requires urgent assessment."]]),
  service("laparoscopic-urologic-surgery", "Laparoscopic urologic surgery", "Laparoscopic Urologic Surgery", "kidney", "scope", "instruments",
    "Discuss keyhole surgical options for selected kidney, ureteric and adrenal conditions.",
    [
      ["Conditions treated with laparoscopy", "Depending on the diagnosis and anatomy, laparoscopy may be considered for kidney tumours, selected cysts, an obstruction at the kidney drainage junction, or an adrenal condition."],
      ["How laparoscopic surgery works", "The surgeon uses a camera and small instruments through several incisions. The operation and the expected hospital stay vary with the condition being treated."],
      ["Planning and recovery", "Review the proposed operation, alternatives, possible complications and when you can return to normal activities with your care team."],
    ],
    [["Is laparoscopy suitable for every case?", "Suitability depends on the type of operation, the anatomy, previous surgery and overall health. Open or robotic approaches may also be discussed."]]),
];

export const robotic: Service[] = [
  service("robotic-prostate-cancer-surgery", "Robotic prostate cancer surgery", "Robotic Prostate Cancer Surgery", "prostate", "robot", "robotic-suite",
    "A consultation about robot-assisted prostate removal and how it compares with other options for localised prostate cancer.",
    [
      ["Diagnosis, stage and overall health", "PSA trends, MRI and biopsy results help the surgeon understand where the cancer is and how it may behave. The plan also considers other health conditions and your priorities."],
      ["What happens during surgery", "The surgeon controls the instruments at a console and removes the prostate. Whether lymph nodes should be removed or nerves can be spared depends on the findings."],
      ["Planning recovery", "Ask about the catheter, activity after discharge, bladder control, sexual function and the timing of post-treatment PSA testing."],
    ],
    [["Does the robot operate by itself?", "The surgeon controls the robotic instruments throughout the operation."]]),
  service("robotic-bladder-cancer-surgery", "Robotic bladder cancer surgery", "Robotic Bladder Cancer Surgery", "bladder", "robot", "robotic-suite",
    "Review whether robot-assisted bladder removal and urinary diversion fit your diagnosis and wider treatment plan.",
    [
      ["Diagnosis and treatment planning", "The team reviews the tissue results, kidney function and staging scans. For muscle-invasive cancer, the timing of surgery and other treatment is decided with the oncology team."],
      ["Bladder removal and urinary diversion", "Radical cystectomy removes the bladder. The team also plans how urine will leave the body afterward and explains practical differences between diversion options."],
      ["Recovery and follow-up", "Recovery includes learning to manage the diversion, reviewing pathology and planning surveillance. The clinic can explain which services are included in an individual cost estimate."],
    ],
    [["How is a diversion chosen?", "The choices depend on your cancer, kidney function, anatomy, overall health and what you are comfortable managing day to day."]]),
  service("robotic-kidney-cancer-surgery", "Robotic kidney cancer surgery", "Robotic Kidney Cancer Surgery", "kidney", "robot", "robotic-suite",
    "An assessment of whether robot-assisted partial or radical kidney surgery fits the location and stage of your tumour.",
    [
      ["Types of kidney tumours", "Renal cell carcinoma is the main group of cancers that begin in kidney tissue. Imaging and pathology help distinguish other tumours and guide the plan."],
      ["Advanced diagnosis and planning", "Scans show how a tumour relates to blood vessels and the collecting system. The surgeon considers whether the kidney can be preserved safely."],
      ["Surgery and follow-up", "Partial nephrectomy removes the tumour and preserves kidney tissue when feasible. Follow-up can include imaging and kidney function tests."],
    ],
    [["Why might full kidney removal be advised?", "The tumour’s size, position and extent can make partial surgery unsuitable. Your surgeon can explain the indications and kidney function implications."]]),
  service("robotic-testicular-cancer-surgery", "Robotic testicular cancer surgery", "Robotic Testicular Cancer Surgery", "testicular", "robot", "robotic-suite",
    "A specialist consultation about when robotic lymph-node surgery may have a role in selected testicular cancer cases.",
    [
      ["When surgery is recommended", "Initial treatment usually involves removal of the affected testicle through a groin incision. Removal of abdominal lymph nodes is a separate decision made for selected cases."],
      ["How robotic lymph-node surgery is performed", "A surgeon uses a console to control instruments through small incisions. Suitability depends on tumour type, markers, scans, treatment history and surgical complexity."],
      ["Recovery and follow-up", "Discuss fertility and ejaculation concerns, the expected recovery and the schedule for imaging and tumour-marker tests with your care team."],
    ],
    [["Is robotic surgery the first operation for a testicular lump?", "The usual initial operation for suspected testicular cancer is an inguinal orchiectomy. A robotic approach is considered for selected abdominal lymph-node procedures."]]),
];

export const serviceHref = (entry: Service) => `${robotic.includes(entry) ? "/robotic-surgery" : ""}/${entry.slug}/`;
export const allServices = [...conditions, ...procedures, ...robotic];
