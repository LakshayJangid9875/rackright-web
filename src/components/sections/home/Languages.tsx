import { Icon } from "@/components/icons/Icon";
import { SectionHead, reveal } from "@/components/ui/primitives";
import type { HomeContent } from "@/types/content";
import { LanguagePicker } from "./LanguagePicker";

export function Languages({ languages }: { languages: HomeContent["languages"] }) {
  return (
    <section id="languages" className="flex flex-col gap-32 px-page py-64 md:gap-56 md:py-112">
      <SectionHead
        eyebrow={languages.eyebrow}
        title={languages.title}
        subtitle={languages.subtitle}
      />
      <LanguagePicker
        options={languages.options}
        defaultCode={languages.defaultCode}
        groupLabel={languages.groupLabel}
      />
      <div
        {...reveal()}
        className="flex w-full items-center gap-12 self-center rounded-20 border-[1.3px] border-line bg-white/75 py-14 pr-16 pl-14 shadow-sh md:w-455 md:max-w-full md:gap-[15.6px] md:rounded-26 md:py-[18.2px] md:pr-[20.8px] md:pl-[18.2px]"
      >
        <span className="grid size-44 flex-none place-items-center rounded-14 bg-rose text-plum md:size-[57.2px] md:rounded-[18.2px]">
          <Icon name={languages.greeting.icon} className="size-21 md:size-[27.3px]" />
        </span>
        <div>
          <p className="text-[12px]/[1.35] text-muted md:text-[15.6px]">
            {languages.greeting.label}
          </p>
          <p className="mt-[1.3px] text-[14.5px]/[1.35] font-semibold md:text-[18.9px]">
            {languages.greeting.text}
          </p>
        </div>
      </div>
    </section>
  );
}
