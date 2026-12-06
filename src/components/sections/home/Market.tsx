import { Artboard, ArtboardItem } from "@/components/artboard/Artboard";
import { PhoneMockup } from "@/components/artboard/PhoneMockup";
import { ActionButton } from "@/components/ui/ActionButton";
import { CheckList } from "@/components/ui/CheckList";
import { SectionHead, reveal } from "@/components/ui/primitives";
import type { HomeContent } from "@/types/content";

export function Market({ market }: { market: HomeContent["market"] }) {
  const [home, storefront] = market.phones;
  return (
    <section id="market" className="on-plum bg-market px-page py-64 md:py-104">
      <div className="flex flex-col items-stretch gap-32 md:gap-48 lg:flex-row lg:items-center xl:gap-80">
        <div className="flex flex-col items-start gap-32 lg:max-w-500 lg:min-w-0 lg:flex-[1_1_420px]">
          <SectionHead
            eyebrow={market.eyebrow}
            title={market.title}
            subtitle={market.subtitle}
            align="left"
            dark
          />
          <CheckList items={market.checks} tone="dark" itemProps={(i) => reveal(3 + i)} />
          <div
            {...reveal(6)}
            className="flex flex-col items-stretch gap-12 self-stretch md:flex-row md:flex-wrap md:items-center md:gap-14 md:self-auto"
          >
            <ActionButton action={market.primaryCta} variant="light" arrow />
            <ActionButton action={market.secondaryCta} variant="ghost" />
          </div>
        </div>

        <div
          {...reveal(0, "scale")}
          className="flex w-full justify-center lg:w-auto lg:min-w-0 lg:flex-[0_1_620px]"
        >
          <Artboard width={620} height={660} mobile={{ width: 350, height: 630 }}>
            <ArtboardItem x={30} y={50} w={560} h={560} mobile="hidden">
              <span
                aria-hidden="true"
                className="block size-full animate-pulse-glow rounded-full bg-white/7"
              />
            </ArtboardItem>
            <ArtboardItem
              x={-23.8}
              y={-16.1}
              w={391}
              h={705}
              mobile={{ x: -25.6, y: -18.8, w: 401.3, h: 724.2 }}
              className="animate-float-a"
            >
              <PhoneMockup image={home} displayWidth={391} />
            </ArtboardItem>
            <ArtboardItem
              x={278.2}
              y={29.9}
              w={391}
              h={705}
              mobile="hidden"
              className="animate-float-b"
            >
              <PhoneMockup image={storefront} displayWidth={391} />
            </ArtboardItem>
          </Artboard>
        </div>
      </div>
    </section>
  );
}
