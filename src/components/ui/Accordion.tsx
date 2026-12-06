"use client";

import { useId, useState } from "react";
import { reveal } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";

interface AccordionItem {
  question: string;
  answer: string;
}

/** FAQ accordion: one answer open at a time, the first open by default (legacy .qa). */
export function Accordion({
  items,
  defaultOpen = 0,
}: {
  items: AccordionItem[];
  defaultOpen?: number | null;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpen);
  const baseId = useId();

  return (
    <div className="flex w-full min-w-0 flex-1 flex-col gap-12 md:gap-14">
      {items.map((item, index) => {
        const open = openIndex === index;
        const buttonId = `${baseId}-q${index}`;
        const panelId = `${baseId}-a${index}`;
        return (
          <div
            key={item.question}
            {...reveal()}
            className={cn(
              "rounded-20 border bg-white transition-[border-color,box-shadow] duration-250 ease-in-out hover:shadow-sh md:rounded-24",
              open ? "border-line-2" : "border-line",
            )}
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenIndex(open ? null : index)}
                className={cn(
                  "flex w-full items-center gap-16 px-18 pt-18 text-left text-[16px]/[1.4] font-semibold text-ink transition-[padding] duration-350 ease-in-out md:px-28 md:pt-24 md:text-[18px]",
                  open ? "pb-12" : "pb-18 md:pb-24",
                )}
              >
                <span className="flex-1">{item.question}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "relative size-36 flex-none rounded-full transition-[background-color,color] duration-250",
                    "before:absolute before:top-1/2 before:left-1/2 before:-mt-[0.675px] before:-ml-[5.25px] before:h-[1.35px] before:w-[10.5px] before:rounded-2 before:bg-current",
                    "after:absolute after:top-1/2 after:left-1/2 after:-mt-[0.675px] after:-ml-[5.25px] after:h-[1.35px] after:w-[10.5px] after:rounded-2 after:bg-current after:transition-[rotate,opacity] after:duration-300",
                    open
                      ? "bg-plum text-white after:rotate-0 after:opacity-0"
                      : "bg-rose text-plum after:rotate-90",
                  )}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              inert={!open}
              className={cn(
                "grid transition-[grid-template-rows] duration-350 ease-in-out",
                open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className="overflow-hidden">
                <p
                  className={cn(
                    "px-18 pb-18 text-[15px]/[1.65] text-muted transition-opacity duration-300 md:px-28 md:pb-24",
                    open ? "opacity-100" : "opacity-0",
                  )}
                >
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
