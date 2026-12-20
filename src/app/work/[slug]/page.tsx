import { notFound } from "next/navigation";
import dynamic from "next/dynamic";
import { siteOrigin, shareImages } from "@/lib/origin";
import { projects } from "@/content/site";
const Study = dynamic(() => import("@/components/sections/Study"));
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
export const dynamicParams = false;
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = projects.find((p) => p.slug === slug);
  if (!p) notFound();
  const url = siteOrigin ? siteOrigin + "/work/" + slug + "/" : undefined;
  const social = { title: p.name, description: p.summary, images: shareImages };
  return {
    title: p.name,
    description: p.summary,
    alternates: url ? { canonical: url } : undefined,
    openGraph: { ...social, url, type: "article" },
    twitter: { ...social, card: "summary_large_image" },
  };
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  const i = projects.findIndex((p) => p.slug === slug);
  if (i < 0) notFound();
  return <Study index={i} />;
}
