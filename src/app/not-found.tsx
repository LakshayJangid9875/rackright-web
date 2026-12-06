import type { Metadata } from "next";
import { PageBody } from "@/components/sections/pages/page-parts";
import { PageHero } from "@/components/sections/pages/PageHero";
import { ActionButton } from "@/components/ui/ActionButton";
import { getSiteContent } from "@/services/content";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default async function NotFound() {
  const site = await getSiteContent();
  const copy = site.notFound;
  return (
    <>
      <PageHero hero={{ ...copy, meta: [] }} labels={site.labels} />
      <PageBody>
        <div className="flex flex-col gap-12 md:flex-row md:gap-14">
          <ActionButton action={copy.primaryCta} variant="primary" arrow />
          <ActionButton action={copy.secondaryCta} variant="secondary" />
        </div>
      </PageBody>
    </>
  );
}
