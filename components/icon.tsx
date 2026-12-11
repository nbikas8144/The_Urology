import type { ReactNode } from "react";

const drawings: Record<string, ReactNode> = {
  pin: <><path d="M20 10c0 5-8 10-8 10S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  phone: <path d="M7 3H4a1 1 0 0 0-1 1 17 17 0 0 0 17 17 1 1 0 0 0 1-1v-3l-5-2-2 2a13 13 0 0 1-7-7l2-2-2-5Z"/>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-12 5 2 2 4-4"/></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
  chevron: <path d="m6 9 6 6 6-6"/>,
  menu: <path d="M4 6h16M4 12h16M4 18h16"/>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  kidney: <path d="M10 8c1-5-6-7-8-1-2 5 1 11 4 11 3 0 4-3 2-5-2-1-1-3 2-5Zm4 0c-1-5 6-7 8-1 2 5-1 11-4 11-3 0-4-3-2-5 2-1 1-3-2-5ZM9 12c2 1 2 3 2 6v3m4-9c-2 1-2 3-2 6v3"/>,
  prostate: <><path d="M12 14C5 14 3 11 4 7c1-3 5-3 8 0 3-3 7-3 8 0 1 4-1 7-8 7Zm0-7v13"/><path d="M8 18h8"/></>,
  bladder: <path d="M4 4c0 5 3 6 4 6m12-6c0 5-3 6-4 6M5 13c0-3 3-5 7-5s7 2 7 5c0 4-3 7-6 7h-2c-3 0-6-3-6-7Zm7 7v2"/>,
  shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></>,
  scope: <><path d="M10 2h4v7h-4zm2 7v3m-3 6a6 6 0 0 0 6-9m-7 6H4v3h4m-3 3h15"/></>,
  stone: <><path d="m12 3 6 3 3 6-4 7-8 2-6-6 1-7 8-5Z"/><path d="m12 3-2 8 7 8m-7-8-7 4m7-4 8-5"/></>,
  robot: <><path d="M4 20h16M8 20v-4l6-6m1-3 3-3m-2 4 3 3m-5 1 2 3"/><circle cx="13" cy="9" r="3"/><circle cx="19" cy="4" r="1.5"/></>,
  education: <><path d="m2 8 10-5 10 5-10 5L2 8Zm4 2v6c4 4 8 4 12 0v-6m4-2v8"/></>,
  heart: <path d="M12 20S3 15 3 9a4.5 4.5 0 0 1 9-2 4.5 4.5 0 0 1 9 2c0 6-9 11-9 11Z"/>,
  play: <path d="m8 5 12 7-12 7V5Z"/>,
  check: <path d="m5 12 4 4L19 6"/>,
  external: <path d="M13 4h7v7m0-7-9 9m6 1v6H4V7h6"/>,
  image: <><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m20 17-5-5-6 8"/></>,
  plus: <path d="M12 5v14M5 12h14"/>,
};

export function Icon({ name, size = 21 }: { name: string; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">{drawings[name]}</svg>;
}
