import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITE_NAME } from "@/lib/site";
import { HAS_PUBLISHED_RESEARCH } from "@/lib/research";

export const metadata: Metadata = {
  // A plain string here would stop the root layout's title template from
  // reaching /research/[slug], so the template is restated.
  title: {
    default: "Research",
    template: `%s · ${SITE_NAME}`,
  },
  description:
    "An archive of research and writing on long-term human survival and resource systems. Some of it runs under a separate name.",
  alternates: {
    canonical: "/research",
  },
};

export default function ResearchLayout({ children }: { children: React.ReactNode }) {
  // Nothing published yet: the whole /research tree is left out of the site.
  if (!HAS_PUBLISHED_RESEARCH) notFound();
  return children;
}
