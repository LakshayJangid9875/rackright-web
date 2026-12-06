import { reveal } from "@/components/ui/primitives";
import type { HomeContent } from "@/types/content";

export function Channels({ channels }: { channels: HomeContent["channels"] }) {
  return (
    <section
      aria-label="Sales channels"
      className="flex flex-col items-center gap-16 bg-white px-page py-36 md:gap-20 md:py-44"
    >
      <p
        {...reveal()}
        className="text-center text-[14px]/[21px] font-medium text-muted md:text-[15px]/[23px]"
      >
        {channels.intro}
      </p>
      <ul className="flex flex-wrap justify-center gap-8 md:gap-12">
        {channels.items.map((channel, i) => (
          <li
            key={channel}
            {...reveal(i)}
            className="rounded-pill border border-line bg-rose-50 px-14 py-8 text-[13.5px]/[20px] font-semibold text-plum transition-[translate,background-color,border-color] duration-200 ease-in-out hover:-translate-y-2 hover:border-line-2 hover:bg-rose md:px-20 md:py-10 md:text-[15px]/[23px]"
          >
            {channel}
          </li>
        ))}
      </ul>
    </section>
  );
}
