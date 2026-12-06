import { Accordion } from "@/components/ui/Accordion";
import { ActionButton } from "@/components/ui/ActionButton";
import { SectionHead } from "@/components/ui/primitives";
import type { HomeContent } from "@/types/content";

export function Faq({ faq }: { faq: HomeContent["faq"] }) {
  return (
    <section id={faq.id} className="px-page pt-32 pb-64 md:pt-56 md:pb-112">
      <div className="flex flex-col gap-28 md:gap-48 lg:flex-row lg:items-start xl:gap-80">
        {/* On phones the intro dissolves so the button can sit under the questions. */}
        <div className="flex flex-col items-start gap-28 max-md:contents lg:flex-[0_0_340px] xl:flex-[0_0_400px]">
          <SectionHead
            eyebrow={faq.eyebrow}
            title={faq.title}
            subtitle={faq.subtitle}
            align="left"
            size="h3"
            titleClassName="leading-[1.18]!"
          />
          <ActionButton
            action={faq.cta}
            variant="secondary"
            className="max-md:order-3 max-md:self-stretch"
            revealIndex={3}
          />
        </div>
        <Accordion items={faq.items} />
      </div>
    </section>
  );
}
