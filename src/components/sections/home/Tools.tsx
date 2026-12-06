import { FeatureCard } from "@/components/ui/FeatureCard";
import { SectionHead, reveal } from "@/components/ui/primitives";
import type { HomeContent } from "@/types/content";

export function Tools({ tools }: { tools: HomeContent["tools"] }) {
  return (
    <section
      id={tools.id}
      className="flex flex-col gap-32 bg-rose-50 px-page py-64 md:gap-56 md:py-112"
    >
      <SectionHead eyebrow={tools.eyebrow} title={tools.title} subtitle={tools.subtitle} />
      <div className="grid grid-cols-1 gap-14 md:grid-cols-2 md:gap-24 lg:grid-cols-3">
        {tools.items.map((item, i) => (
          <FeatureCard key={item.title} item={item} {...reveal(i)} />
        ))}
      </div>
    </section>
  );
}
