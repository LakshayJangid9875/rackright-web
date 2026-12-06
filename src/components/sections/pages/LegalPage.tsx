import { Fragment } from "react";
import { reveal } from "@/components/ui/primitives";
import { RichText } from "@/components/ui/RichText";
import type { LegalPageContent, SiteContent } from "@/types/content";
import { BulletList, IconCard, PageBody, PageContent, Sidebar, Warning } from "./page-parts";
import { PageHero } from "./PageHero";

type Section = LegalPageContent["sections"][number];

function DocBlock({ block }: { block: Section["blocks"][number] }) {
  switch (block.type) {
    case "paragraph":
      return (
        <p className="text-[15.5px]/[1.72] text-muted md:text-[16px]">
          <RichText text={block.text} linkClassName="font-semibold text-plum hover:underline" />
        </p>
      );
    case "list":
      return <BulletList items={block.items} className="pt-4" />;
    case "warning":
      return <Warning>{block.text}</Warning>;
  }
}

/** Shared layout of the privacy, terms and disclaimer pages. */
export function LegalPage({ page, site }: { page: LegalPageContent; site: SiteContent }) {
  return (
    <>
      <PageHero hero={page.hero} labels={site.labels} />
      <PageBody>
        <Sidebar
          links={site.legalNav}
          current={`/${page.slug}`}
          label={site.labels.legalNav}
          help={site.help}
        />
        <PageContent>
          <div className="grid grid-cols-1 gap-14 md:grid-cols-3 md:gap-20">
            {page.glance.map((item, i) => (
              <IconCard key={item.title} item={item} {...reveal(i)} />
            ))}
          </div>
          <article
            {...reveal()}
            className="flex flex-col gap-24 rounded-24 border border-line bg-white px-20 py-24 shadow-card md:gap-30 md:rounded-28 md:p-44"
          >
            {page.sections.map((section, i) => (
              <Fragment key={section.number}>
                {i > 0 ? <hr className="h-1 border-0 bg-line" /> : null}
                <section
                  aria-labelledby={`section-${section.number}`}
                  className="flex flex-col gap-10 md:flex-row md:gap-20"
                >
                  <span className="grid size-44 flex-none place-items-center rounded-14 bg-rose text-[15px] font-semibold text-plum">
                    {section.number}
                  </span>
                  <div className="flex min-w-0 flex-1 flex-col gap-10 md:pt-7">
                    <h2
                      id={`section-${section.number}`}
                      className="text-[20px]/[1.35] font-semibold md:text-[22px]"
                    >
                      {section.title}
                    </h2>
                    {section.blocks.map((block, j) => (
                      <DocBlock key={j} block={block} />
                    ))}
                  </div>
                </section>
              </Fragment>
            ))}
          </article>
        </PageContent>
      </PageBody>
    </>
  );
}
