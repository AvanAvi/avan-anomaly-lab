import { notFound } from "next/navigation";
import { HAS_SCIENCE_ARTICLES } from "@/lib/writing";

export default function ScienceLayout({ children }: { children: React.ReactNode }) {
  // Nothing published yet: the page is left out of the site.
  if (!HAS_SCIENCE_ARTICLES) notFound();
  return children;
}
