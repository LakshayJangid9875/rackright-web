import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/pages/LegalPage";
import { pageMetadata } from "@/lib/metadata";
import { getLegalContent, getSiteContent } from "@/services/content";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getLegalContent("terms");
  return pageMetadata({ ...seo, path: "/terms" });
}

export default async function Page() {
  const [page, site] = await Promise.all([getLegalContent("terms"), getSiteContent()]);
  return <LegalPage page={page} site={site} />;
}
