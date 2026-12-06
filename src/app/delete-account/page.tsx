import type { Metadata } from "next";
import { DeleteAccountForm } from "@/components/sections/pages/forms/DeleteAccountForm";
import {
  BulletList,
  Card,
  CardTitle,
  Columns,
  GradientTile,
  PageBody,
  PageContent,
  Sidebar,
  Warning,
} from "@/components/sections/pages/page-parts";
import { PageHero } from "@/components/sections/pages/PageHero";
import { reveal } from "@/components/ui/primitives";
import { pageMetadata } from "@/lib/metadata";
import { getDeleteAccountContent, getSiteContent } from "@/services/content";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getDeleteAccountContent();
  return pageMetadata({ ...seo, path: "/delete-account" });
}

export default async function DeleteAccountPage() {
  const [page, site] = await Promise.all([getDeleteAccountContent(), getSiteContent()]);
  return (
    <>
      <PageHero hero={page.hero} labels={site.labels} />
      <PageBody>
        <Sidebar
          links={site.legalNav}
          current="/delete-account"
          label={site.labels.legalNav}
          help={site.help}
        />
        <PageContent>
          <Warning {...reveal()}>{page.warning}</Warning>
          <Columns ratio={[420, 428]}>
            <Card {...reveal()}>
              <CardTitle>{page.form.title}</CardTitle>
              <DeleteAccountForm copy={page.form} />
            </Card>
            <div className="flex flex-col gap-24">
              <Card {...reveal(1)}>
                <CardTitle>{page.steps.title}</CardTitle>
                <ol className="contents">
                  {page.steps.items.map((step, i) => (
                    <li key={step.title} className="flex gap-16">
                      <span className="grid size-40 flex-none place-items-center rounded-full bg-grad text-[16px] font-semibold text-white">
                        {i + 1}
                      </span>
                      <div>
                        <h3 className="pt-2 text-[17px]/[1.35] font-semibold">{step.title}</h3>
                        <p className="mt-3 text-[15px]/[1.6] text-muted">{step.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </Card>
              {page.lists.map((list, i) => (
                <Card key={list.title} gap="gap-18" {...reveal(2 + i)}>
                  <div className="flex items-center gap-14">
                    <GradientTile
                      icon={list.icon}
                      className="size-44 rounded-15"
                      iconClassName="size-22"
                    />
                    <h2 className="text-[20px]/[1.35] font-semibold">{list.title}</h2>
                  </div>
                  <BulletList items={list.items} className="pt-4" />
                </Card>
              ))}
            </div>
          </Columns>
        </PageContent>
      </PageBody>
    </>
  );
}
