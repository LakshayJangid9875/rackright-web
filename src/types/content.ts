import type { z } from "zod";
import type {
  aboutPageSchema,
  actionSchema,
  contactPageSchema,
  deleteAccountPageSchema,
  floatCardSchema,
  homeSchema,
  imageSchema,
  legalPageSchema,
  miniCardSchema,
  modalsSchema,
  modalViewSchema,
  navLinkSchema,
  pageHeroSchema,
  siteSchema,
  tagToneSchema,
  thankYouPageSchema,
} from "@/lib/schemas";

export type ImageAsset = z.infer<typeof imageSchema>;
export type Action = z.infer<typeof actionSchema>;
export type NavLink = z.infer<typeof navLinkSchema>;
export type ModalView = z.infer<typeof modalViewSchema>;
export type TagTone = z.infer<typeof tagToneSchema>;
export type FloatCardContent = z.infer<typeof floatCardSchema>;
export type MiniCardContent = z.infer<typeof miniCardSchema>;

export type SiteContent = z.infer<typeof siteSchema>;
export type HomeContent = z.infer<typeof homeSchema>;
export type PageHeroContent = z.infer<typeof pageHeroSchema>;
export type LegalPageContent = z.infer<typeof legalPageSchema>;
export type LegalSlug = LegalPageContent["slug"];
export type AboutPageContent = z.infer<typeof aboutPageSchema>;
export type ContactPageContent = z.infer<typeof contactPageSchema>;
export type DeleteAccountPageContent = z.infer<typeof deleteAccountPageSchema>;
export type ThankYouPageContent = z.infer<typeof thankYouPageSchema>;
export type ModalsContent = z.infer<typeof modalsSchema>;

export type FeatureCardContent = HomeContent["tools"]["items"][number];
