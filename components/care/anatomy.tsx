"use client";

import { useId, useState } from "react";
import { Icon } from "@/components/icon";

export type AnatomyKind =
  | "prostate"
  | "bladder"
  | "kidney"
  | "upper"
  | "stone"
  | "testicular";

const diagrams = {
  testicular: {
  title: "Testicular anatomy",
  points: [
    {
      label: "Testis",
      x: 48,
      y: 65,
      copy: "The testis produces sperm and testosterone. Testicular cancer usually develops within the testis.",
    },
    {
      label: "Epididymis",
      x: 65,
      y: 49,
      copy: "The epididymis is a coiled structure behind the testis that stores and transports sperm.",
    },
    {
      label: "Spermatic cord",
      x: 51,
      y: 22,
      copy: "The spermatic cord contains blood vessels, nerves and the vas deferens.",
    },
  ],
},
  prostate: {
    title: "Prostate and nearby anatomy",
    points: [
      { label: "Prostate", x: 53, y: 60, copy: "The prostate sits below the bladder and surrounds the first part of the urethra." },
      { label: "Bladder", x: 50, y: 35, copy: "The bladder stores urine. Its outlet connects to the urethra just above the prostate." },
      { label: "Urethra", x: 50, y: 79, copy: "The urethra is the tube through which urine leaves the bladder." },
    ],
  },
  bladder: {
    title: "Bladder and urinary drainage",
    points: [
      { label: "Bladder wall", x: 61, y: 48, copy: "How deeply a tumour has grown into the bladder wall is an important part of staging." },
      { label: "Ureter", x: 29, y: 28, copy: "Each ureter carries urine from a kidney to the bladder." },
      { label: "Bladder outlet", x: 50, y: 74, copy: "Urine passes from the bladder into the urethra through this outlet." },
    ],
  },
  kidney: {
    title: "Kidney anatomy",
    points: [
      { label: "Kidney tissue", x: 36, y: 30, copy: "The kidney tissue filters the blood. When possible, partial surgery aims to preserve functioning tissue." },
      { label: "Renal pelvis", x: 56, y: 51, copy: "The renal pelvis is the collecting area that drains urine into the ureter." },
      { label: "Ureter", x: 60, y: 77, copy: "This tube carries urine from the kidney to the bladder." },
    ],
  },
  upper: {
    title: "Upper urinary tract",
    points: [
      { label: "Kidney", x: 29, y: 29, copy: "The kidneys filter the blood and produce urine." },
      { label: "Renal pelvis", x: 65, y: 37, copy: "The pelvis collects urine inside the kidney. Upper tract urothelial cancer can arise in its lining." },
      { label: "Ureter", x: 35, y: 57, copy: "The ureter is another site where upper tract urothelial cancer can develop." },
    ],
  },
  stone: {
    title: "Kidney stone and urinary drainage",
    points: [
      { label: "Stone", x: 55, y: 47, copy: "The size and position of a stone help determine which treatment options are appropriate." },
      { label: "Collecting system", x: 46, y: 36, copy: "Urine collects inside the kidney before flowing into the ureter." },
      { label: "Ureter", x: 60, y: 77, copy: "A stone in the ureter may obstruct the flow of urine from the kidney." },
    ],
  },
} as const;

function Artwork({ kind }: { kind: AnatomyKind }) {
  const id = useId();
  const fill = `url(#${id}-organ)`;
  const glow = `url(#${id}-glow)`;
  return <svg className="care-anatomy-art" viewBox="0 0 480 360" aria-hidden="true">
    <defs>
      <linearGradient id={`${id}-organ`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop stopColor="#118c8c" stopOpacity=".92" /><stop offset="1" stopColor="#144b63" />
      </linearGradient>
      <radialGradient id={`${id}-glow`}><stop stopColor="#5eead4" stopOpacity=".35" /><stop offset="1" stopColor="#5eead4" stopOpacity="0" /></radialGradient>
    </defs>
    <ellipse cx="240" cy="177" rx="193" ry="154" fill={glow}/>
    <g fill="none" stroke="currentColor" strokeWidth="1" opacity=".21">
      <circle cx="240" cy="177" r="118"/><circle cx="240" cy="177" r="144" strokeDasharray="4 7"/>
      <path d="M240 17v320M75 177h330"/>
    </g>
    
{kind === "testicular" ? (
  <g strokeLinecap="round" strokeLinejoin="round">

    {/* Spermatic cord */}
    <path
      d="M220 155C225 120 219 85 235 45
         M251 155C260 112 246 83 258 45"
      fill="none"
      stroke="#76e7d9"
      strokeWidth="6"
    />

    {/* Testis */}
    <ellipse
      cx="230"
      cy="225"
      rx="65"
      ry="85"
      fill={fill}
      stroke="#76e7d9"
      strokeWidth="3"
    />

    {/* Epididymis */}
    <path
      d="M260 147C310 145 320 186 307 228
         C300 254 282 281 262 291"
      fill="none"
      stroke="#69dfca"
      strokeWidth="16"
    />

    {/* Internal anatomy detail */}
    <path
      d="M193 186Q217 162 242 182
         M190 213Q215 192 240 212
         M190 240Q215 220 240 240"
      fill="none"
      stroke="#a0f5e9"
      strokeWidth="2"
      opacity=".35"
    />

  </g>
) : kind === "prostate" || kind === "bladder" ? <g strokeLinecap="round" strokeLinejoin="round">

      <path d="M150 64c1 26 12 51 31 66m149-66c-1 26-12 51-31 66" fill="none" stroke="#69dacb" strokeWidth="9"/>
      <path d="M181 113c18-12 33-17 59-17s42 5 59 17c26 17 36 42 27 70-8 25-28 37-52 44-14 4-20 13-25 21h-18c-5-8-11-17-25-21-24-7-44-19-52-44-9-28 1-53 27-70Z" fill={fill} stroke="#76e7d9" strokeWidth="3"/>
      <path d="M172 158c33 15 103 15 136 0m-68 77v55" fill="none" stroke="#a0f5e9" strokeWidth="3" opacity=".72"/>
      {kind === "prostate" && <path d="M197 207c15-18 28-15 43-6 15-9 28-12 43 6 10 14 2 30-13 37-11 6-22 5-30-1-8 6-19 7-30 1-15-7-23-23-13-37Z" fill="#69dfca" stroke="#b4fbeb" strokeWidth="3" />}
      <path d="M240 227v77" fill="none" stroke={kind === "prostate" ? "#12465b" : "#94ecdd"} strokeWidth="4"/>
    </g> : kind === "upper" ? <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M152 82c-37-12-62 24-55 59 6 30 21 53 47 47 15-4 24-21 16-33-5-8-13-10-10-17 4-8 16-5 22-16 7-14 0-33-20-40Z" fill={fill} stroke="#76e7d9" strokeWidth="3"/>
      <path d="M328 82c37-12 62 24 55 59-6 30-21 53-47 47-15-4-24-21-16-33 5-8 13-10 10-17-4-8-16-5-22-16-7-14 0-33 20-40Z" fill={fill} stroke="#76e7d9" strokeWidth="3"/>
      <path d="M154 138c25 10 14 54 25 79 10 24 26 34 36 51m111-130c-25 10-14 54-25 79-10 24-26 34-36 51" fill="none" stroke="#8af2df" strokeWidth="5"/>
      <path d="M206 256c12-10 55-10 68 0 15 10 8 32-4 41-15 11-43 11-59 0-13-9-20-31-5-41Z" fill={fill} stroke="#76e7d9" strokeWidth="3"/>
    </g> : <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M239 65c-54-27-107 3-128 60-17 49-6 111 27 141 28 24 66 24 94 1 27-23 20-58-2-73-15-10-28-11-27-23 1-11 22-14 38-25 29-19 25-63-2-81Z" fill={fill} stroke="#76e7d9" strokeWidth="3" transform="translate(23 0)"/>
      <path d="M239 113c-38 7-73 36-72 73 0 15 5 28 14 43m29-85 27 28 26 12 25 62 1 58m-82-91 30-38 19-26m0 32 25-15" fill="none" stroke="#8af2df" strokeWidth="4"/>
      {kind === "stone" && <path d="m265 157 11 8-4 14-13 4-8-11 5-12Z" fill="#f4d394" stroke="#fff0bd" strokeWidth="2"/>}
    </g>}
  </svg>;
}

export function AnatomyExplorer({ kind }: { kind: AnatomyKind }) {
  const id = useId();
  const [active, setActive] = useState(0);
  const { title, points } = diagrams[kind];
  const point = points[active];
  return <div className="care-anatomy" role="group" aria-label={title}>
    <div className="care-anatomy-canvas">
      <Artwork kind={kind} />
      <span className="care-anatomy-caption">Anatomy illustration</span>
      {points.map(({ label, x, y }, index) => <button key={label} type="button" className="care-hotspot"
        style={{ left: `${x}%`, top: `${y}%` }} aria-label={`Explore ${label.toLowerCase()}`}
        aria-controls={id} aria-pressed={active === index} onClick={() => setActive(index)}>
        <Icon name="plus" size={16} />
      </button>)}
    </div>
    <div className="care-anatomy-controls">
      <div className="care-anatomy-options" aria-label="Diagram labels">
        {points.map(({ label }, index) => <button type="button" key={label} aria-controls={id}
          aria-pressed={active === index} onClick={() => setActive(index)}>{label}</button>)}
      </div>
      <p id={id} aria-live="polite"><strong>{point.label}</strong> {point.copy}</p>
    </div>
  </div>;
}
