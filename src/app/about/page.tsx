import type { Metadata } from "next";
import { CtaBanner, Facts, Story, Values } from "@/components/sections/pages/AboutSections";
import { PageBody } from "@/components/sections/pages/page-parts";
import { PageHero } from "@/components/sections/pages/PageHero";
import { pageMetadata } from "@/lib/metadata";
import { getAboutContent, getSiteContent } from "@/services/content";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getAboutContent();
  return pageMetadata({ ...seo, path: "/about" });
}

export default async function AboutPage() {
  const [page, site] = await Promise.all([getAboutContent(), getSiteContent()]);
  return (
    <>
      <PageHero hero={page.hero} labels={site.labels} />
      <PageBody center>
        <div className="flex w-full max-w-1200 flex-col gap-28">
          <Story story={page.story} />
          <Facts facts={page.facts} />
          <Values values={page.values} />
          <CtaBanner cta={page.cta} />
        </div>
      </PageBody>
    </>
  );
}
