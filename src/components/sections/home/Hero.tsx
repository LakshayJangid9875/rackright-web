import type { CSSProperties } from "react";
import { Artboard, ArtboardItem, type Placement } from "@/components/artboard/Artboard";
import { FloatCard } from "@/components/artboard/FloatCard";
import { PhoneMockup } from "@/components/artboard/PhoneMockup";
import { ActionButton } from "@/components/ui/ActionButton";
import { CheckList } from "@/components/ui/CheckList";
import { Eyebrow } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";
import type { HomeContent } from "@/types/content";

/* Composition from the design: desktop 600×740, phone 350×624. */
const layout = {
  photo: { x: 150, y: 26, w: 470, h: 660, mobile: { x: -16.3, y: 106.6, w: 382.6, h: 537.2 } },
  phone: { x: -36.3, y: -2.4, w: 449, h: 808, mobile: { x: 1.3, y: 22.5, w: 347.4, h: 625.2 } },
  cards: [
    { x: 318, y: 112, mobile: { x: 188, y: 6 } },
    { x: 304, y: 404, mobile: { x: 0, y: 458 } },
    { x: 262, y: 574, mobile: "hidden" as const },
  ],
} satisfies Record<string, unknown>;

/** Splits "From the rack\n*to the buyer.*" into lines of words, keeping emphasis. */
function headlineLines(title: string) {
  let index = 0;
  return title.split("\n").map((line) => {
    const emphasis = line.startsWith("*") && line.endsWith("*");
    const words = line
      .replace(/^\*|\*$/g, "")
      .split(" ")
      .map((word) => ({ word, index: index++ }));
    return { emphasis, words };
  });
}

export function Hero({ hero }: { hero: HomeContent["hero"] }) {
  const lines = headlineLines(hero.title);

  return (
    <section className="bg-hero px-page pt-100 pb-48 md:pt-136 md:pb-88">
      <div className="flex flex-col items-stretch gap-28 md:gap-48 lg:flex-row lg:items-center lg:gap-40">
        <div className="flex flex-col items-start gap-20 md:gap-28 lg:max-w-560 lg:min-w-0 lg:flex-[1_1_460px]">
          <Eyebrow className="anim-hero-eyebrow">{hero.eyebrow}</Eyebrow>
          <h1 className="text-[44px]/[1.1] font-bold tracking-[-0.025em] text-ink md:text-h1">
            {lines.map((line, lineIndex) => {
              const words = line.words.map(({ word, index }, i) => (
                <span key={index}>
                  <span className="anim-hero-word" style={{ "--i": index } as CSSProperties}>
                    {word}
                  </span>
                  {i < line.words.length - 1 ? " " : null}
                </span>
              ));
              return (
                <span key={lineIndex}>
                  {lineIndex > 0 ? <br /> : null}
                  {line.emphasis ? <em className="text-plum not-italic">{words}</em> : words}
                </span>
              );
            })}
          </h1>
          <p className="anim-hero-lead text-[16px]/[1.65] text-muted md:text-[18px]">{hero.lead}</p>
          <div className="anim-hero-ctas flex flex-col items-stretch gap-12 self-stretch pt-4 md:flex-row md:flex-wrap md:items-center md:gap-14 md:self-auto md:pt-0">
            <ActionButton action={hero.primaryCta} variant="primary" arrow />
            <ActionButton action={hero.secondaryCta} variant="secondary" />
          </div>
          <CheckList
            items={hero.checks}
            tone="hero"
            gapClassName="gap-8 md:gap-10"
            className="pt-4 md:pt-8"
            itemProps={(i) => ({
              className: "anim-hero-check",
              style: { "--i": i } as CSSProperties,
            })}
          />
        </div>

        <div className="flex w-full justify-center lg:w-auto lg:min-w-0 lg:flex-[0_1_600px]">
          <Artboard width={600} height={740} mobile={{ width: 350, height: 624 }}>
            <ArtboardItem {...layout.photo} className="anim-hero-photo">
              <PhoneMockup image={hero.photo} displayWidth={470} priority />
            </ArtboardItem>
            <ArtboardItem {...layout.phone} className="anim-hero-phone">
              <PhoneMockup image={hero.phone} displayWidth={449} priority />
            </ArtboardItem>
            {hero.cards.map((card, i) => {
              const place = layout.cards[i] as Placement & { mobile: Placement | "hidden" };
              return (
                <ArtboardItem
                  key={i}
                  {...place}
                  className={cn("anim-hero-card")}
                  style={{ "--i": i } as CSSProperties}
                >
                  <FloatCard card={card} compactOnMobile />
                </ArtboardItem>
              );
            })}
          </Artboard>
        </div>
      </div>
    </section>
  );
}
