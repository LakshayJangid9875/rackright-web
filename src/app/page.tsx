import type { Metadata } from "next";
import { Channels } from "@/components/sections/home/Channels";
import { DownloadCard } from "@/components/sections/home/DownloadCard";
import { Faq } from "@/components/sections/home/Faq";
import { FeatureRows } from "@/components/sections/home/FeatureRows";
import { GetAppBand } from "@/components/sections/home/GetAppBand";
import { Hero } from "@/components/sections/home/Hero";
import { HowItWorks } from "@/components/sections/home/HowItWorks";
import { Languages } from "@/components/sections/home/Languages";
import { Market } from "@/components/sections/home/Market";
import { Pillars } from "@/components/sections/home/Pillars";
import { Tools } from "@/components/sections/home/Tools";
import { Trust } from "@/components/sections/home/Trust";
import { pageMetadata } from "@/lib/metadata";
import { getHomeContent } from "@/services/content";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getHomeContent();
  return pageMetadata({ ...seo, path: "/", absoluteTitle: true });
}

export default async function HomePage() {
  const home = await getHomeContent();
  return (
    <>
      <Hero hero={home.hero} />
      <Channels channels={home.channels} />
      <Pillars pillars={home.pillars} />
      <FeatureRows features={home.features} />
      <Tools tools={home.tools} />
      <Market market={home.market} />
      <Languages languages={home.languages} />
      <HowItWorks how={home.how} />
      <Trust trust={home.trust} />
      <Faq faq={home.faq} />
      <GetAppBand band={home.getApp} />
      <DownloadCard download={home.download} />
    </>
  );
}
