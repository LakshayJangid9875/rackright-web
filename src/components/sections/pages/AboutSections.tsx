import Image from "next/image";
import type { CSSProperties } from "react";
import { Artboard, ArtboardItem } from "@/components/artboard/Artboard";
import { ActionButton } from "@/components/ui/ActionButton";
import { reveal } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";
import type { AboutPageContent } from "@/types/content";
import { IconCard } from "./page-parts";

/* Photo collage from the design (460×420). Sizes include the 5px white frame. */
const snaps = [
  { x: 35, y: 5, size: 340, radius: "u-rounded-41", rotate: 0, float: "" },
  { x: 285, y: 225, size: 180, radius: "u-rounded-33", rotate: 6, float: "animate-float-a" },
  { x: -5, y: 265, size: 160, radius: "u-rounded-31", rotate: -6, float: "animate-float-b" },
] as const;

export function Story({ story }: { story: AboutPageContent["story"] }) {
  return (
    <article
      {...reveal()}
      className="flex flex-col items-start gap-28 rounded-28 border border-line bg-white px-20 py-24 shadow-card md:gap-48 md:rounded-32 md:p-48 lg:flex-row lg:items-center"
    >
      <div className="flex min-w-0 flex-1 flex-col gap-16 self-stretch lg:self-auto">
        <h2 className="text-[28px]/[1.2] font-bold tracking-[-0.015em] md:text-[34px]">
          {story.title}
        </h2>
        {story.paragraphs.map((paragraph) => (
          <p key={paragraph} className="text-[16px]/[1.72] text-muted md:text-[17px]">
            {paragraph}
          </p>
        ))}
        <p className="text-[16px]/[1.72] font-medium text-plum md:text-[17px]">{story.emphasis}</p>
      </div>
      <div className="flex w-full min-w-0 justify-center lg:w-auto lg:flex-[0_1_460px] lg:justify-start">
        <Artboard width={460} height={420}>
          {story.photos.map((photo, i) => {
            const snap = snaps[i];
            if (!snap) return null;
            return (
              <ArtboardItem
                key={photo.src}
                x={snap.x}
                y={snap.y}
                w={snap.size}
                h={snap.size}
                className={snap.float}
                style={
                  snap.rotate
                    ? ({
                        transform: `rotate(${snap.rotate}deg)`,
                        transformOrigin: "calc(var(--u) * 5) calc(var(--u) * 5)",
                      } as CSSProperties)
                    : undefined
                }
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes={`${snap.size}px`}
                  className={cn("u-border-5 border-white object-cover shadow-snap", snap.radius)}
                />
              </ArtboardItem>
            );
          })}
        </Artboard>
      </div>
    </article>
  );
}

export function Facts({ facts }: { facts: AboutPageContent["facts"] }) {
  return (
    <ul className="grid grid-cols-2 gap-14 md:gap-20 lg:grid-cols-4">
      {facts.map((fact, i) => (
        <li
          key={fact.label}
          {...reveal(i)}
          className="flex flex-col gap-6 rounded-24 border border-line bg-white p-20 shadow-card md:p-26"
        >
          <b className="text-[38px]/[1.05] font-bold text-plum md:text-[48px]">{fact.value}</b>
          <span className="text-[14.5px]/[1.6] text-muted">{fact.label}</span>
        </li>
      ))}
    </ul>
  );
}

export function Values({ values }: { values: AboutPageContent["values"] }) {
  return (
    <div className="grid grid-cols-1 gap-14 md:grid-cols-3 md:gap-20">
      {values.map((value, i) => (
        <IconCard key={value.title} item={value} size="md" {...reveal(i)} />
      ))}
    </div>
  );
}

export function CtaBanner({ cta }: { cta: AboutPageContent["cta"] }) {
  return (
    <div
      {...reveal()}
      className="on-plum flex flex-wrap items-center gap-24 rounded-28 bg-grad px-24 py-28 shadow-cta md:rounded-32 md:px-44 md:py-36 lg:flex-nowrap"
    >
      <div className="flex min-w-0 flex-[1_1_100%] flex-col gap-6 lg:flex-1">
        <h2 className="text-[22px]/[1.25] font-bold text-white md:text-[26px]">{cta.title}</h2>
        <p className="text-[16px]/[1.6] text-pink">{cta.body}</p>
      </div>
      <ActionButton
        action={cta.primaryCta}
        variant="light"
        arrow
        className="max-md:flex-[1_1_100%]"
      />
      <ActionButton action={cta.secondaryCta} variant="ghost" className="max-md:flex-[1_1_100%]" />
    </div>
  );
}
