import { FeatureCard } from "@/components/ui/FeatureCard";
import { SectionHead, reveal } from "@/components/ui/primitives";
import type { HomeContent } from "@/types/content";

export function Trust({ trust }: { trust: HomeContent["trust"] }) {
  return (
    <section id={trust.id} className="px-page pt-64 pb-32 md:pt-112 md:pb-56">
      <div
        {...reveal()}
        className="flex flex-col items-stretch gap-24 rounded-32 border border-line bg-white p-24 shadow-sh md:gap-40 md:rounded-48 md:p-40 lg:flex-row lg:items-center xl:gap-56 xl:p-56"
      >
        <SectionHead
          eyebrow={trust.eyebrow}
          title={trust.title}
          subtitle={trust.subtitle}
          align="left"
          size="h3"
          animate={false}
          titleClassName="leading-[1.18]!"
          className="lg:flex-[0_0_320px] xl:flex-[0_0_380px]"
        />
        <div className="grid flex-1 grid-cols-1 gap-12 md:grid-cols-2 md:gap-20">
          {trust.items.map((item, i) => (
            <FeatureCard key={item.title} item={item} soft {...reveal(i)} />
          ))}
        </div>
      </div>
    </section>
  );
}
