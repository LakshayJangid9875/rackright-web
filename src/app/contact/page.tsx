import type { Metadata } from "next";
import { ContactForm } from "@/components/sections/pages/forms/ContactForm";
import {
  Card,
  CardTitle,
  Columns,
  GradientTile,
  PageBody,
  PageContent,
  PhotoCard,
  Sidebar,
} from "@/components/sections/pages/page-parts";
import { PageHero } from "@/components/sections/pages/PageHero";
import { SmartLink } from "@/components/ui/SmartLink";
import { reveal } from "@/components/ui/primitives";
import { pageMetadata } from "@/lib/metadata";
import { getContactContent, getSiteContent } from "@/services/content";
import type { ContactPageContent } from "@/types/content";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getContactContent();
  return pageMetadata({ ...seo, path: "/contact" });
}

const wayClasses =
  "flex items-center gap-16 rounded-24 border border-line bg-white p-22 shadow-card";

function Way({ way }: { way: ContactPageContent["ways"][number] }) {
  const inner = (
    <>
      <GradientTile icon={way.icon} className="size-52 rounded-17" iconClassName="size-26" />
      <span className="block min-w-0 flex-1">
        <span className="block text-[13px]/[20px] font-medium text-muted">{way.kicker}</span>
        <span className="my-2 block text-[18px]/[1.35] font-semibold text-ink">{way.value}</span>
        <span className="block text-[13.5px]/[20px] text-muted">{way.note}</span>
      </span>
    </>
  );
  return way.href ? (
    <SmartLink
      href={way.href}
      className={`${wayClasses} transition-[translate] duration-250 ease-in-out hover:-translate-y-3`}
      {...reveal()}
    >
      {inner}
    </SmartLink>
  ) : (
    <div className={wayClasses} {...reveal()}>
      {inner}
    </div>
  );
}

export default async function ContactPage() {
  const [page, site] = await Promise.all([getContactContent(), getSiteContent()]);
  return (
    <>
      <PageHero hero={page.hero} labels={site.labels} />
      <PageBody>
        <Sidebar
          links={site.legalNav}
          current="/contact"
          label={site.labels.legalNav}
          help={page.help}
        />
        <PageContent>
          <Columns ratio={[440, 408]}>
            <Card {...reveal()}>
              <CardTitle>{page.form.title}</CardTitle>
              <ContactForm copy={page.form} />
            </Card>
            <div className="flex flex-col gap-16">
              {page.ways.map((way) => (
                <Way key={way.kicker} way={way} />
              ))}
              <PhotoCard image={page.photoCard.image} text={page.photoCard.text} {...reveal()} />
            </div>
          </Columns>
        </PageContent>
      </PageBody>
    </>
  );
}
