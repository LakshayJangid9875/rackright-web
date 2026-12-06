import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/icons/Icon";
import { Ornament } from "@/components/icons/brand";
import { Eyebrow } from "@/components/ui/primitives";
import { RichText } from "@/components/ui/RichText";
import type { PageHeroContent, SiteContent } from "@/types/content";

interface PageHeroProps {
  hero: PageHeroContent;
  labels: SiteContent["labels"];
}

/** Plum page header with breadcrumb, title, subtitle and meta chips (legacy .ph). */
export function PageHero({ hero, labels }: PageHeroProps) {
  return (
    <section className="on-plum relative isolate flex flex-col items-start gap-16 overflow-hidden rounded-b-32 bg-plum px-page pt-112 pb-44 md:gap-20 md:rounded-b-48 md:pt-156 md:pb-72">
      <Image
        src={hero.background.src}
        alt=""
        fill
        sizes="100vw"
        loading="eager"
        fetchPriority="high"
        className="-z-20 object-cover"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(62,15,41,0.20),rgba(62,15,41,0.75)),linear-gradient(rgba(96,29,65,0.84),rgba(96,29,65,0.84))]"
      />
      <Ornament className="-bottom-60 left-[20%] h-[366.3px] w-[647.4px] fill-white opacity-8 md:top-162 md:bottom-auto md:left-[45%] lg:left-[calc(50%+140px)]" />

      <nav aria-label={labels.breadcrumb} className="relative">
        <ol className="flex gap-8 text-[14px]/[21px] text-pink">
          <li>
            <Link href="/" className="font-semibold text-white hover:underline">
              {labels.home}
            </Link>
          </li>
          <li aria-hidden="true">›</li>
          <li aria-current="page">{hero.breadcrumb}</li>
        </ol>
      </nav>
      <Eyebrow tone="dark" className="relative">
        {hero.eyebrow}
      </Eyebrow>
      <h1 className="relative text-[38px]/[1.12] font-bold tracking-[-0.02em] text-white md:text-[60px]/[1.08]">
        <RichText text={hero.title} breakClassName="max-md:hidden" />
      </h1>
      <p className="relative max-w-720 text-[16px]/[1.65] text-pink md:text-[18px]">
        {hero.subtitle}
      </p>
      {hero.meta.length > 0 ? (
        <ul className="relative flex flex-wrap gap-10 pt-4">
          {hero.meta.map((item) => (
            <li
              key={item.label}
              className="inline-flex items-center gap-8 rounded-pill bg-white/12 px-13 py-7 text-[13.5px]/[20px] font-medium text-pink"
            >
              <Icon name={item.icon} className="size-15" />
              {item.label}
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}
