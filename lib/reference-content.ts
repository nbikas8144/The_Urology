import snapshot from "@/content/reference.json";

export type ReferenceImage = { src: string; alt: string };
export type ReferenceSlide = ReferenceImage & { dimensions: number[]; variants?: { src: string; width: number }[] };
export type ReferencePage = {
  title: string;
  heading: string;
  description: string;
  share?: string;
  html: string;
  gallery?: ReferenceImage[];
};

export const referenceSite = snapshot as {
  notice?: string;
  footerNote?: string;
  logo?: string;
  social?: string;
  favicon?: string;
  slides: ReferenceSlide[];
  dimensions: Record<string, number[]>;
  pages: Record<string, ReferencePage>;
  missingPages: { path: string; reason: string }[];
  missingMedia: { source: string; local: string; reason: string }[];
};
