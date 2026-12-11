import { ReferencePage } from "@/components/reference-page";
import { referenceSite } from "@/lib/reference-content";
import { metadataFor } from "@/lib/seo";

export const metadata = metadataFor("/");

export default function Home() {
  return <ReferencePage pathname="/" entry={referenceSite.pages["/"]} />;
}
