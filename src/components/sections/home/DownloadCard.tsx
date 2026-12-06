import Image from "next/image";
import type { ReactNode } from "react";
import { Ornament } from "@/components/icons/brand";
import { ModalTrigger } from "@/components/modals/ModalTrigger";
import { Eyebrow, reveal } from "@/components/ui/primitives";
import { RichText } from "@/components/ui/RichText";
import { SmartLink } from "@/components/ui/SmartLink";
import type { HomeContent } from "@/types/content";

type Store = HomeContent["download"]["stores"][number];

const storeClasses =
  "flex w-full items-center gap-14 rounded-22 border-[1.2px] border-white/22 bg-store py-11 pr-26 pl-12 text-left shadow-store transition-[translate,box-shadow] duration-250 ease-in-out hover:-translate-y-3 hover:shadow-store-hover md:w-224";

/** App store button. Opens the get-the-app popup until a store URL is provided. */
function StoreButton({ store }: { store: Store }) {
  const inner: ReactNode = (
    <>
      <span className="grid size-50 flex-none place-items-center rounded-16 border border-white/18 bg-white/10">
        <Image src={store.icon.src} alt="" width={28} height={28} className="size-28" />
      </span>
      <span>
        <span className="block text-[11.5px]/[17px] font-medium tracking-[0.02em] text-pink-2">
          {store.kicker}
        </span>
        <span className="mt-1 block text-[20px]/[1.25] font-semibold tracking-[-0.01em] whitespace-nowrap text-white">
          {store.label}
        </span>
      </span>
    </>
  );
  return store.href ? (
    <SmartLink href={store.href} className={storeClasses}>
      {inner}
    </SmartLink>
  ) : (
    <ModalTrigger view="getapp" className={storeClasses}>
      {inner}
    </ModalTrigger>
  );
}

export function DownloadCard({ download }: { download: HomeContent["download"] }) {
  return (
    <section id={download.id} className="bg-bg px-page pb-64 md:pt-88 md:pb-96">
      <div
        {...reveal()}
        className="relative isolate flex flex-col items-start gap-28 overflow-hidden rounded-36 bg-download px-24 py-32 shadow-dl md:gap-40 md:rounded-44 md:p-48 lg:flex-row lg:items-center lg:justify-between xl:px-64 xl:py-60"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-200 -left-140 -z-10 size-360 rounded-full bg-white/70 blur-[100px]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-220 left-880 -z-10 size-420 rounded-full bg-[rgba(228,169,204,0.55)] blur-[110px]"
        />
        <Ornament className="-right-120 -bottom-110 -z-10 h-[327.7px] w-[547.8px] fill-plum opacity-7 lg:top-215 lg:right-auto lg:bottom-auto lg:left-700" />

        <div className="relative flex min-w-0 flex-[1_1_600px] flex-col items-start gap-16">
          <Eyebrow icon="download" tone="glass">
            {download.eyebrow}
          </Eyebrow>
          <h2 className="text-[32px]/[1.1] font-bold tracking-[-0.02em] md:text-[48px]">
            <RichText text={download.title} breakClassName="max-md:hidden" />
          </h2>
          <p className="text-[16px]/[1.6] text-muted-2 md:text-[18px]">{download.subtitle}</p>
        </div>

        <div className="relative flex w-full flex-none flex-col items-start gap-14 md:w-auto lg:items-end">
          <div className="flex w-full flex-col gap-16 md:w-auto md:flex-row md:flex-wrap lg:flex-col xl:flex-row">
            {download.stores.map((store) => (
              <StoreButton key={store.label} store={store} />
            ))}
          </div>
          <p className="text-[13.5px]/[20px] text-muted-2">{download.note}</p>
        </div>
      </div>
    </section>
  );
}
