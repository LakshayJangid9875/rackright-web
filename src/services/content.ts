/**
 * Content data-access layer.
 *
 * Components never import JSON directly; they call these getters. By default the getters read
 * the bundled files in src/content. Set CONTENT_API_URL to load the same documents from a
 * backend instead: each getter requests `${CONTENT_API_URL}/<key>.json` (for example
 * /home.json, /legal/privacy.json). Every document, local or remote, is validated against the
 * schemas in src/lib/schemas.ts, so malformed data fails loudly at build or render time
 * instead of breaking the UI silently.
 */
import "server-only";
import { cacheLife } from "next/cache";
import type { z } from "zod";
import {
  aboutPageSchema,
  contactPageSchema,
  deleteAccountPageSchema,
  homeSchema,
  legalPageSchema,
  modalsSchema,
  siteSchema,
  thankYouPageSchema,
} from "@/lib/schemas";
import type {
  AboutPageContent,
  ContactPageContent,
  DeleteAccountPageContent,
  HomeContent,
  LegalPageContent,
  LegalSlug,
  ModalsContent,
  SiteContent,
  ThankYouPageContent,
} from "@/types/content";

import about from "@/content/about.json";
import contact from "@/content/contact.json";
import deleteAccount from "@/content/delete-account.json";
import home from "@/content/home.json";
import disclaimer from "@/content/legal/disclaimer.json";
import privacy from "@/content/legal/privacy.json";
import terms from "@/content/legal/terms.json";
import modals from "@/content/modals.json";
import site from "@/content/site.json";
import thankYou from "@/content/thank-you.json";

const localDocuments = {
  site,
  home,
  modals,
  about,
  contact,
  "delete-account": deleteAccount,
  "thank-you": thankYou,
  "legal/privacy": privacy,
  "legal/terms": terms,
  "legal/disclaimer": disclaimer,
} as const;

type DocumentKey = keyof typeof localDocuments;

export class ContentError extends Error {
  constructor(key: string, detail: string) {
    super(`Content "${key}" is invalid or unavailable: ${detail}`);
    this.name = "ContentError";
  }
}

async function loadDocument<T extends z.ZodType>(key: DocumentKey, schema: T): Promise<z.infer<T>> {
  const baseUrl = process.env.CONTENT_API_URL;
  let raw: unknown = localDocuments[key];

  if (baseUrl) {
    const response = await fetch(`${baseUrl.replace(/\/$/, "")}/${key}.json`, {
      headers: { Accept: "application/json" },
    });
    if (!response.ok) throw new ContentError(key, `HTTP ${response.status}`);
    raw = await response.json();
  }

  const parsed = schema.safeParse(raw);
  if (!parsed.success) throw new ContentError(key, parsed.error.message);
  return parsed.data;
}

export async function getSiteContent(): Promise<SiteContent> {
  "use cache";
  cacheLife("hours");
  return loadDocument("site", siteSchema);
}

export async function getHomeContent(): Promise<HomeContent> {
  "use cache";
  cacheLife("hours");
  return loadDocument("home", homeSchema);
}

export async function getModalsContent(): Promise<ModalsContent> {
  "use cache";
  cacheLife("hours");
  return loadDocument("modals", modalsSchema);
}

export async function getAboutContent(): Promise<AboutPageContent> {
  "use cache";
  cacheLife("hours");
  return loadDocument("about", aboutPageSchema);
}

export async function getContactContent(): Promise<ContactPageContent> {
  "use cache";
  cacheLife("hours");
  return loadDocument("contact", contactPageSchema);
}

export async function getDeleteAccountContent(): Promise<DeleteAccountPageContent> {
  "use cache";
  cacheLife("hours");
  return loadDocument("delete-account", deleteAccountPageSchema);
}

export async function getThankYouContent(): Promise<ThankYouPageContent> {
  "use cache";
  cacheLife("hours");
  return loadDocument("thank-you", thankYouPageSchema);
}

export async function getLegalContent(slug: LegalSlug): Promise<LegalPageContent> {
  "use cache";
  cacheLife("hours");
  return loadDocument(`legal/${slug}`, legalPageSchema);
}
