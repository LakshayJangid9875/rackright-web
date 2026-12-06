import Image from "next/image";
import { Artboard } from "@/components/artboard/Artboard";
import { MiniCard } from "@/components/artboard/MiniCard";
import { RichText } from "@/components/ui/RichText";
import { SectionHead, reveal } from "@/components/ui/primitives";
import type { HomeContent } from "@/types/content";

type Pillar = HomeContent["pillars"]["items"][number];

function Illustration({ pillar }: { pillar: Pillar }) {
  return (
    <Artboard
      width={350}
      height={372}
      innerClassName="isolate flex flex-col justify-center overflow-hidden shadow-sh u-gap-14 u-rounded-32 u-px-22"
    >
      <Image src={pillar.background.src} alt="" fill sizes="350px" className="-z-10 object-cover" />
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(96,29,65,0.05),rgba(96,29,65,0.35))]"
      />
      {pillar.rows.map((row, i) => {
        if (row.kind === "tags") {
          return (
            <div key={i} className="flex justify-center u-gap-6">
              {row.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center rounded-pill bg-rose u-px-9 u-py-3 u-text-11.5 leading-[1.4] font-semibold whitespace-nowrap text-plum"
                >
                  {tag}
                </span>
              ))}
            </div>
          );
        }
        if (row.kind === "bubble") {
          return (
            <div key={i} className="flex justify-end">
              <p className="u-w-236 rounded-[calc(var(--u)*20)_calc(var(--u)*20)_calc(var(--u)*6)_calc(var(--u)*20)] bg-grad u-px-14 u-py-12 u-text-13 leading-[1.45] text-white">
                {row.text}
              </p>
            </div>
          );
        }
        const inset = `calc(var(--u) * ${row.inset.size})`;
        return (
          <div
            key={i}
            className="flex"
            style={row.inset.side === "right" ? { paddingRight: inset } : { paddingLeft: inset }}
          >
            <MiniCard card={row.card} />
          </div>
        );
      })}
    </Artboard>
  );
}

export function Pillars({ pillars }: { pillars: HomeContent["pillars"] }) {
  return (
    <section id="features" className="flex flex-col gap-32 px-page py-64 md:gap-56 md:py-112">
      <SectionHead eyebrow={pillars.eyebrow} title={pillars.title} subtitle={pillars.subtitle} />
      <div className="grid grid-cols-1 gap-20 md:grid-cols-2 md:gap-24 lg:grid-cols-3">
        {pillars.items.map((pillar, i) => (
          <article
            key={pillar.title}
            {...reveal(i)}
            className="rounded-36 bg-white p-12 shadow-sh transition-[translate,box-shadow] duration-300 ease-in-out hover:-translate-y-4 hover:shadow-lift md:flex md:flex-col md:items-center md:rounded-44 md:p-17 lg:block"
          >
            <Illustration pillar={pillar} />
            <div className="flex flex-col gap-10 px-8 pt-20 pb-12 md:gap-12 md:self-stretch md:px-10 md:pt-26 md:pb-14">
              <h3 className="text-[22px]/[1.25] font-bold tracking-[-0.01em] md:text-[26px]">
                <RichText text={pillar.title} />
              </h3>
              <p className="text-[15px]/[1.65] text-muted">{pillar.body}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
