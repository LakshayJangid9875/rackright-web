import Image from "next/image";
import { ActionButton } from "@/components/ui/ActionButton";
import { Eyebrow, reveal } from "@/components/ui/primitives";
import { RichText } from "@/components/ui/RichText";
import type { HomeContent } from "@/types/content";

/**
 * Six steps. Desktop: dark photo band with a connected row of cards. Tablet: the row scrolls
 * sideways. Phone: a light, stacked list (as in the iPhone design).
 */
export function HowItWorks({ how }: { how: HomeContent["how"] }) {
  return (
    <section
      id="how"
      className="on-plum relative isolate overflow-hidden bg-rose-50 px-page py-64 md:bg-plum md:p-[88px_var(--gut)] lg:pt-104 lg:pr-24 lg:pb-112 lg:pl-40"
    >
      <Image
        src="/images/photos/photo-shelves.jpg"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover max-md:hidden"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(62,15,41,0.10),rgba(62,15,41,0.75)),linear-gradient(rgba(96,29,65,0.84),rgba(96,29,65,0.84))] max-md:hidden"
      />

      <div className="mx-auto flex w-full max-w-1376 flex-col gap-32 md:gap-56">
        <div className="flex flex-col items-center gap-14 text-center md:items-start md:gap-40 md:text-left lg:flex-row lg:items-end lg:justify-between lg:pr-16">
          <div className="flex max-w-700 flex-col items-center gap-14 md:items-start md:gap-20">
            <Eyebrow className="md:bg-white/14 md:text-pink" {...reveal(0)}>
              {how.eyebrow}
            </Eyebrow>
            <h2
              {...reveal(1)}
              className="text-[30px]/[1.2] font-bold tracking-[-0.015em] text-ink md:text-[52px]/[1.06] md:tracking-[-0.025em] md:text-white lg:text-[64px]"
            >
              <RichText text={how.title} breakClassName="max-md:hidden" />
            </h2>
          </div>
          <div className="flex flex-col items-center gap-24 md:max-w-520 md:items-start lg:w-440 lg:max-w-none lg:flex-none">
            <p {...reveal(2)} className="text-[16px]/[1.65] text-muted md:text-sub md:text-pink">
              {how.intro}
            </p>
            <ActionButton
              action={how.cta}
              variant="light"
              arrow
              className="max-md:hidden"
              revealIndex={3}
            />
          </div>
        </div>

        <ol className="flex [scrollbar-width:none] flex-col gap-12 md:-mx-(--gut) md:-mt-8 md:-mb-44 md:grid md:snap-x md:snap-proximity md:grid-cols-[repeat(6,230px)] md:gap-0 md:overflow-x-auto md:pt-8 md:pb-44 md:pl-(--gut) lg:m-0 lg:grid-cols-6 lg:overflow-visible lg:p-0 [&::-webkit-scrollbar]:hidden">
          {how.steps.map((step, i) => (
            <li
              key={step.title}
              {...reveal(i)}
              className="group flex flex-col gap-12 rounded-28 bg-white px-20 py-18 shadow-sh md:snap-start md:gap-18 md:rounded-none md:bg-transparent md:p-0 md:shadow-none"
            >
              <div className="flex items-center md:h-44">
                <span className="relative grid size-44 flex-none place-items-center rounded-full bg-plum text-[18px] font-semibold text-white md:bg-white md:text-[17px] md:font-bold md:text-plum md:shadow-[0_0_0_5px_rgba(255,255,255,0.30)]">
                  {i + 1}
                </span>
                {i < how.steps.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className="step-line hidden h-2 flex-1 origin-left bg-white/32 md:block"
                  />
                ) : null}
              </div>
              <div className="flex flex-1 md:pr-16">
                <div className="flex flex-1 flex-col transition-[translate] duration-300 ease-in-out md:min-h-282 md:overflow-hidden md:rounded-24 md:bg-white md:shadow-step md:group-hover:-translate-y-6">
                  <div className="relative isolate hidden h-150 items-end p-10 md:flex">
                    <Image
                      src={step.image.src}
                      alt=""
                      fill
                      sizes="230px"
                      className="-z-20 object-cover"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(62,15,41,0)_45%,rgba(62,15,41,0.45)_100%)]"
                    />
                    <span className="rounded-pill bg-white px-11 py-5 text-[11.5px]/[17px] font-semibold whitespace-nowrap text-plum">
                      {step.tag}
                    </span>
                  </div>
                  <div className="flex flex-col gap-6 md:px-16 md:pt-16 md:pb-18">
                    <h3 className="text-[17px]/[1.3] font-semibold text-ink md:text-[16px]/[1.35]">
                      {step.title}
                    </h3>
                    <p className="text-[15px]/[1.6] text-muted md:text-[13.5px]/[1.58]">
                      {step.body}
                    </p>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
