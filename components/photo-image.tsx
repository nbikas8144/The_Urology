import Image from "next/image";
import { photos, type Photo } from "@/lib/site";

export function PhotoImage({ photo, eager = false, sizes = "(max-width: 700px) 90vw, (max-width: 1100px) 45vw, 550px" }: { photo: Photo; eager?: boolean; sizes?: string }) {
  return <Image src={`/images/${photo}.webp`} alt={photos[photo].alt} fill sizes={sizes} fetchPriority={eager ? "high" : "auto"} loading={eager ? "eager" : "lazy"} />;
}
