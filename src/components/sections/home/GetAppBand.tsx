import Image from "next/image";
import { Artboard, ArtboardItem } from "@/components/artboard/Artboard";
import { FloatCard } from "@/components/artboard/FloatCard";
import { PhoneMockup } from "@/components/artboard/PhoneMockup";
import { Icon } from "@/components/icons/Icon";
import { Crest, Ornament } from "@/components/icons/brand";
import { ActionButton } from "@/components/ui/ActionButton";
import { reveal } from "@/components/ui/primitives";
import { RichText } from "@/components/ui/RichText";
import type { HomeContent } from "@/types/content";

/** Closing call to action: crest, headline and the app on two phones. */
export function GetAppBand({ band }: { band: HomeContent["getApp"] }) {
  const [products, overview] = band.phones;
  const [productCard, statusCard] = band.cards;

  return (
    <div className="px-page pb-64 md:p-0">
      <section
        id={band.id}
        className="on-plum relative isolate grid grid-cols-1 justify-items-center gap-y-20 overflow-hidden rounded-36 bg-plum px-24 pt-48 pb-40 md:justify-items-stretch md:gap-y-24 md:rounded-none md:px-page md:pt-96 md:pb-0 lg:h-700 lg:grid-cols-[minmax(0,600px)_minmax(0,1fr)] lg:items-center lg:gap-x-40 lg:py-0 lg:pr-0"
      >
        <Image src={band.background.src} alt="" fill sizes="100vw" className="-z-20 object-cover" />
        <span
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(62,15,41,0.10),rgba(62,15,41,0.75)),linear-gradient(rgba(96,29,65,0.84),rgba(96,29,65,0.84))] md:bg-[linear-gradient(180deg,rgba(62,15,41,0)_50%,rgba(62,15,41,0.60)_100%),linear-gradient(90deg,rgba(62,15,41,0.97)_0%,rgba(96,29,65,0.90)_45%,rgba(96,29,65,0.55)_100%)]"
        />
        <Ornament className="top-auto bottom-0 left-0 hidden h-[353.2px] w-[726.6px] fill-white opacity-7 md:block lg:top-360 lg:bottom-auto" />

        <div className="relative flex min-w-0 flex-col items-center gap-20 text-center md:items-start md:gap-28 md:text-left">
          <span {...reveal(0)}>
            <Crest className="h-96 w-115 md:h-92 md:w-110" />
          </span>
          <h2
            {...reveal(1)}
            className="text-[32px]/[1.18] font-bold tracking-[-0.015em] text-white md:text-[clamp(48px,4.72vw,68px)]/[1.06] md:tracking-[-0.025em]"
          >
            <RichText
              text={band.title}
              breakClassName="max-md:hidden"
              emphasisClassName="text-pink-2 not-italic"
            />
          </h2>
          <p {...reveal(2)} className="text-[16px]/[1.65] text-pink md:text-[19px]">
            {band.subtitle}
          </p>
          <div
            {...reveal(3)}
            className="flex flex-col items-stretch gap-12 self-stretch pt-8 md:flex-row md:flex-wrap md:items-center md:gap-14 md:self-auto md:pt-4"
          >
            <ActionButton action={band.primaryCta} variant="light" arrow />
            <ActionButton action={band.secondaryCta} variant="ghost" />
          </div>
          <ul {...reveal(4)} className="hidden flex-wrap gap-x-22 gap-y-10 pt-6 md:flex">
            {band.points.map((point) => (
              <li
                key={point}
                className="flex items-center gap-8 text-[14px]/[21px] font-medium text-pink"
              >
                <span className="grid size-22 place-items-center rounded-full bg-white/16">
                  <Icon name="check" className="size-12" />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative hidden justify-center self-end md:flex lg:justify-end">
          <Artboard width={680} height={700}>
            <ArtboardItem x={80} y={120} w={560} h={560}>
              <span
                aria-hidden="true"
                className="block size-full rounded-full bg-[rgba(243,211,228,0.22)] blur-[90px]"
              />
            </ArtboardItem>
            <ArtboardItem x={202.5} y={104.7} w={477.5} h={595.3}>
              <PhoneMockup image={products} displayWidth={478} />
            </ArtboardItem>
            <ArtboardItem x={-24.7} y={64.8} w={496.3} h={635.2}>
              <PhoneMockup image={overview} displayWidth={497} />
            </ArtboardItem>
            <ArtboardItem x={300} y={36} className="animate-float-a">
              <FloatCard card={productCard} />
            </ArtboardItem>
            <ArtboardItem x={150} y={548} className="animate-float-b">
              <FloatCard card={statusCard} />
            </ArtboardItem>
          </Artboard>
        </div>
      </section>
    </div>
  );
}
