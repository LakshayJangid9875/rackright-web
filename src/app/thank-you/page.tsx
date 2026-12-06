import type { Metadata } from "next";
import { Icon } from "@/components/icons/Icon";
import { ModalTrigger } from "@/components/modals/ModalTrigger";
import { SuccessTick } from "@/components/modals/modal-parts";
import { BulletList, PageBody } from "@/components/sections/pages/page-parts";
import { PageHero } from "@/components/sections/pages/PageHero";
import { ActionButton } from "@/components/ui/ActionButton";
import { pillArrowClasses, pillClasses } from "@/components/ui/button-styles";
import { reveal } from "@/components/ui/primitives";
import { SmartLink } from "@/components/ui/SmartLink";
import { pageMetadata } from "@/lib/metadata";
import { getSiteContent, getThankYouContent } from "@/services/content";
import type { Action } from "@/types/content";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getThankYouContent();
  // A confirmation page has no value in search results.
  return { ...pageMetadata({ ...seo, path: "/thank-you" }), robots: { index: false } };
}

/** Gradient pill button for the primary action (legacy .pbtn as a link). */
function PrimaryAction({ action }: { action: Action }) {
  const className = pillClasses("solid", "md:w-240");
  const content = (
    <>
      {action.label}
      <Icon name="appArrow" className={pillArrowClasses} />
    </>
  );
  return "href" in action ? (
    <SmartLink href={action.href} className={className}>
      {content}
    </SmartLink>
  ) : (
    <ModalTrigger view={action.modal} className={className}>
      {content}
    </ModalTrigger>
  );
}

export default async function ThankYouPage() {
  const [page, site] = await Promise.all([getThankYouContent(), getSiteContent()]);
  return (
    <>
      <PageHero hero={page.hero} labels={site.labels} />
      <PageBody center>
        <article
          {...reveal()}
          className="flex w-680 max-w-full flex-col items-center gap-22 rounded-28 border border-line bg-white px-20 py-28 shadow-card md:p-44"
        >
          <SuccessTick large {...reveal()} />
          <h2 className="text-center text-[24px]/[1.35] font-semibold">{page.title}</h2>
          <BulletList items={page.items} className="self-stretch" />
          <div className="flex flex-col items-stretch gap-14 self-stretch pt-6 md:flex-row md:flex-wrap md:items-center md:justify-center md:self-auto">
            <PrimaryAction action={page.primaryCta} />
            <ActionButton action={page.secondaryCta} variant="secondary" />
          </div>
        </article>
      </PageBody>
    </>
  );
}
