import { Artboard, ArtboardItem } from "@/components/artboard/Artboard";
import { PhoneMockup } from "@/components/artboard/PhoneMockup";
import { CheckList } from "@/components/ui/CheckList";
import { Eyebrow, h3Classes, reveal } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";
import type { HomeContent } from "@/types/content";

type Feature = HomeContent["features"][number];

function FeatureRow({ feature, reversed }: { feature: Feature; reversed: boolean }) {
  const [first, second] = feature.phones;
  return (
    <article
      id={feature.id}
      className="flex scroll-mt-[calc(var(--nav-h)+24px)] flex-col items-stretch gap-28 md:gap-48 lg:flex-row lg:items-center xl:gap-80"
    >
      <div className="flex flex-col items-start gap-16 md:gap-22 lg:max-w-480 lg:min-w-0 lg:flex-[1_1_400px]">
        <Eyebrow {...reveal(0)}>{feature.eyebrow}</Eyebrow>
        <h3 className={h3Classes} {...reveal(1)}>
          {feature.title}
        </h3>
        <p className="text-[16px]/[1.65] text-muted md:text-[17px]" {...reveal(2)}>
          {feature.body}
        </p>
        <CheckList
          items={feature.checks}
          gapClassName="gap-10 md:gap-12"
          className="pt-4 md:pt-6"
          itemProps={(i) => reveal(3 + i)}
        />
      </div>
      <div
        {...reveal(0, "scale")}
        className={cn(
          "flex w-full justify-center lg:w-auto lg:min-w-0 lg:flex-[0_1_640px]",
          reversed && "lg:order-first",
        )}
      >
        <Artboard
          width={640}
          height={700}
          mobile={{ width: 350, height: 632 }}
          innerClassName="overflow-hidden bg-stage u-rounded-48 max-md:u-rounded-36"
        >
          <ArtboardItem
            x={0}
            y={18}
            w={359}
            h={672}
            mobile={feature.mobilePhone === 0 ? { x: 3, y: 2 } : "hidden"}
            className="animate-float-a"
          >
            <PhoneMockup image={first} displayWidth={359} />
          </ArtboardItem>
          <ArtboardItem
            x={281.4}
            y={60}
            w={359}
            h={640}
            mobile={feature.mobilePhone === 1 ? { x: -12.6, y: 2 } : "hidden"}
            className="animate-float-b"
          >
            <PhoneMockup image={second} displayWidth={359} />
          </ArtboardItem>
        </Artboard>
      </div>
    </article>
  );
}

export function FeatureRows({ features }: { features: HomeContent["features"] }) {
  return (
    <section
      aria-label="Features"
      className="flex flex-col gap-64 px-page pt-8 pb-64 md:gap-88 md:pt-16 md:pb-120 lg:gap-104"
    >
      {features.map((feature, i) => (
        <FeatureRow key={feature.id} feature={feature} reversed={i % 2 === 1} />
      ))}
    </section>
  );
}
