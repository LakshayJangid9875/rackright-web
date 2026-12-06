"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { Icon } from "@/components/icons/Icon";
import { reveal } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";
import type { HomeContent } from "@/types/content";

type Languages = HomeContent["languages"];

/** Language cards as a single-choice radio group (arrow keys move the selection). */
export function LanguagePicker({
  options,
  defaultCode,
  groupLabel,
}: Pick<Languages, "options" | "defaultCode" | "groupLabel">) {
  const [selected, setSelected] = useState(defaultCode);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (index + step + options.length) % options.length;
    const option = options[next];
    if (!option) return;
    setSelected(option.code);
    refs.current[next]?.focus();
  };

  return (
    <div
      role="radiogroup"
      aria-label={groupLabel}
      className="grid grid-cols-2 gap-12 md:grid-cols-[repeat(2,minmax(0,253.5px))] md:justify-center md:gap-16 lg:grid-cols-[repeat(4,minmax(0,253.5px))] xl:grid-cols-[repeat(4,253.5px)] xl:gap-24"
    >
      {options.map((option, index) => {
        const on = option.code === selected;
        const scriptFont = option.script === "gujarati" ? "font-gujarati" : undefined;
        return (
          <button
            key={option.code}
            ref={(node) => {
              refs.current[index] = node;
            }}
            type="button"
            role="radio"
            aria-checked={on}
            tabIndex={on ? 0 : -1}
            lang={option.code === "mwr" ? "mwr" : option.code}
            onClick={() => setSelected(option.code)}
            onKeyDown={(event) => onKeyDown(event, index)}
            {...reveal(index)}
            className={cn(
              "flex min-h-129 flex-col gap-10 rounded-24 px-14 pt-14 pb-16 text-left shadow-sh transition-[translate,box-shadow] duration-250 ease-in-out hover:-translate-y-4 hover:shadow-lift md:min-h-[193.5px] md:gap-15 md:rounded-36 md:px-21 md:pt-21 md:pb-24 xl:h-[193.5px]",
              on ? "bg-grad" : "bg-white",
            )}
          >
            <span className="flex items-center justify-between">
              <span
                aria-hidden="true"
                className={cn(
                  "grid size-48 place-items-center rounded-16 text-[22px]/[1.35] font-semibold md:size-72 md:rounded-24 md:text-[33px]",
                  on ? "bg-white/18 text-white" : "bg-rose text-plum",
                  scriptFont,
                )}
              >
                {option.glyph}
              </span>
              <span
                aria-hidden="true"
                className={cn(
                  "grid size-26 place-items-center rounded-full border-2 text-plum md:size-39 md:border-3",
                  on ? "border-white bg-white" : "border-[#d9bfcd]",
                )}
              >
                <Icon
                  name="langcheck"
                  className={cn(
                    "size-16 transition-[opacity,scale] duration-250 ease-pop md:size-24",
                    on ? "scale-100 opacity-100" : "scale-50 opacity-0",
                  )}
                />
              </span>
            </span>
            <span>
              <span
                className={cn(
                  "block text-[18px]/[1.35] font-semibold md:text-[27px]",
                  on ? "text-white" : "text-ink",
                  scriptFont,
                )}
              >
                {option.name}
              </span>
              <span
                lang="en"
                className={cn(
                  "block text-[12.5px]/[1.35] md:text-[18.8px]",
                  on ? "text-pink" : "text-muted",
                )}
              >
                {option.english}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
