import Link from "next/link";
import { Wordmark } from "@/components/icons/brand";
import { ModalTrigger } from "@/components/modals/ModalTrigger";
import { RichText } from "@/components/ui/RichText";
import { SmartLink } from "@/components/ui/SmartLink";
import type { SiteContent } from "@/types/content";

const linkClass = "transition-colors duration-200 hover:text-plum";

export function Footer({ site }: { site: SiteContent }) {
  const { footer } = site;
  return (
    <footer className="flex flex-col gap-32 bg-white px-page pt-48 pb-32 md:gap-48 md:pt-72 md:pb-40">
      <div className="flex flex-col justify-between gap-32 md:gap-40 lg:flex-row">
        <div className="flex max-w-340 flex-col gap-16 text-[14.5px]/[1.65] text-muted md:gap-20 md:text-[15px]">
          <Link href="/" aria-label={`${site.name} home`} className="block text-plum">
            <Wordmark label={null} className="h-30 w-[101.4px] md:h-36 md:w-[121.66px]" />
          </Link>
          <p>
            <RichText text={footer.blurb} />
          </p>
        </div>
        <div className="flex justify-between gap-16 md:justify-start md:gap-56 xl:gap-96">
          {footer.columns.map((column) => (
            <div
              key={column.title}
              className="flex flex-col items-start gap-12 text-[14px]/[21px] text-muted md:gap-14 md:text-[15px]/[23px]"
            >
              <h2 className="text-[13.5px]/[20px] font-semibold text-ink md:text-[14px]/[21px]">
                {column.title}
              </h2>
              {column.links.map((link) =>
                "modal" in link ? (
                  <ModalTrigger key={link.label} view={link.modal} className={linkClass}>
                    {link.label}
                  </ModalTrigger>
                ) : (
                  <SmartLink key={link.label} href={link.href} className={linkClass}>
                    {link.label}
                  </SmartLink>
                ),
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="h-px bg-line" />
      <div className="flex flex-col-reverse items-start justify-between gap-12 text-[13px]/[21px] text-muted md:flex-row md:items-center md:gap-20 md:text-[14px]">
        <p>{footer.copyright}</p>
        <nav
          aria-label="Legal"
          className="flex flex-wrap gap-x-24 gap-y-10 text-[13.5px] md:gap-x-28 md:gap-y-12 md:text-[14px]"
        >
          {footer.legal.map((link) => (
            <SmartLink key={link.label} href={link.href} className={linkClass}>
              {link.label}
            </SmartLink>
          ))}
        </nav>
      </div>
    </footer>
  );
}
