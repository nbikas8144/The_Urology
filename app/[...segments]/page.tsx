import { notFound } from "next/navigation";
import { AboutPage, ArticlePage, BlogPage, ContactPage, GalleryPage, PrivacyPage, RoboticPage, ServicePage } from "@/components/interior";
import { articles } from "@/lib/articles";
import { allServices, serviceHref } from "@/lib/services";
import { metadataByPath, metadataFor, publicRoutes } from "@/lib/seo";
import { paths } from "@/lib/site";
import { ReferencePage } from "@/components/reference-page";
import { referenceSite } from "@/lib/reference-content";

const routes = {
  [paths.about]: AboutPage, [paths.blog]: BlogPage, [paths.contact]: ContactPage,
  [paths.gallery]: GalleryPage, [paths.privacy]: PrivacyPage, [paths.robot]: RoboticPage,
};

type Props = { params: Promise<{ segments: string[] }> };
const toPath = (segments: string[]) => `/${segments.join("/")}/`;

export const dynamicParams = false;

export function generateStaticParams() {
  return publicRoutes.filter(path => path !== "/").map(path => ({ segments: path.split("/").filter(Boolean) }));
}

export async function generateMetadata({ params }: Props) {
  const path = toPath((await params).segments);
  if (!Object.hasOwn(metadataByPath, path)) notFound();
  return metadataFor(path);
}

export default async function RoutedPage({ params }: Props) {
  const path = toPath((await params).segments);
  const approved = referenceSite.pages[path];
  if (approved) return <ReferencePage pathname={path} entry={approved} />;
  const Page = routes[path];
  if (Page) return <Page />;
  const service = allServices.find(entry => serviceHref(entry) === path);
  if (service) return <ServicePage service={service} />;
  const article = articles.find(entry => entry.href === path);
  if (article) return <ArticlePage article={article} />;
  notFound();
}
