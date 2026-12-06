/**
 * Content contract for the RackRight frontend.
 *
 * Every piece of copy, every list and every image shown on the site is described here.
 * Local files in src/content follow these schemas, and so must any JSON a backend returns
 * (see src/services/content.ts). Layout coordinates of the illustrated compositions are
 * presentation, not content, and live with their components.
 *
 * Text conventions (rendered by <RichText>):
 *   \n            line break
 *   *text*        emphasis (brand colour)
 *   [label](href) link; internal routes start with "/"
 */
import { z } from "zod";
import { iconDefinitions, type IconName } from "@/components/icons/icon-data";

const iconNames = Object.keys(iconDefinitions) as [IconName, ...IconName[]];

export const iconSchema = z.enum(iconNames);

export const modalViewSchema = z.enum([
  "signin",
  "forgot",
  "sent",
  "otp",
  "signup",
  "demo",
  "getapp",
  "thanks",
  "market",
]);

export const imageSchema = z.object({
  src: z.string().min(1),
  alt: z.string(),
  width: z.number().positive(),
  height: z.number().positive(),
});

/** A call to action either navigates (href) or opens a popup (modal). */
export const actionSchema = z.union([
  z.object({ label: z.string(), href: z.string() }),
  z.object({ label: z.string(), modal: modalViewSchema }),
]);

const iconTextSchema = z.object({ icon: iconSchema, label: z.string() });

const featureCardSchema = z.object({
  icon: iconSchema,
  title: z.string(),
  body: z.string(),
});

const sectionHeadSchema = z.object({
  eyebrow: z.string(),
  title: z.string(),
  subtitle: z.string(),
});

const seoSchema = z.object({
  title: z.string(),
  description: z.string(),
});

export const tagToneSchema = z.enum(["plum", "amber", "green", "red"]);

const tagSchema = z.object({
  label: z.string(),
  tone: tagToneSchema.default("plum"),
  icon: iconSchema.optional(),
});

/* ---------- small UI cards used inside illustrations ---------- */

export const floatCardSchema = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("product"),
    photo: imageSchema,
    name: z.string(),
    tag: tagSchema,
    meta: z.string(),
  }),
  z.object({
    kind: z.literal("status"),
    icon: iconSchema,
    tone: z.enum(["plum", "green"]).default("plum"),
    title: z.string(),
    subtitle: z.string(),
  }),
]);

const miniLeadSchema = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("photo"), photo: imageSchema, size: z.number().default(64) }),
  z.object({
    kind: z.literal("icon"),
    icon: iconSchema,
    tone: z.enum(["plum", "grey"]).default("plum"),
    size: z.number().default(40),
  }),
  z.object({ kind: z.literal("avatar"), initials: z.string().max(3) }),
]);

export const miniCardSchema = z.object({
  lead: miniLeadSchema,
  title: z.string(),
  subtitle: z.string().optional(),
  /** A tag shown under the title (with the subtitle) instead of at the end of the row. */
  inlineTag: tagSchema.optional(),
  tag: tagSchema.optional(),
});

const illustrationRowSchema = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("card"),
    /** Space kept free on one side, in design pixels (staggered rows). */
    inset: z.object({ side: z.enum(["left", "right"]), size: z.number() }),
    card: miniCardSchema,
  }),
  z.object({ kind: z.literal("tags"), tags: z.array(z.string()) }),
  z.object({ kind: z.literal("bubble"), text: z.string() }),
]);

/* ---------- site-wide ---------- */

export const navLinkSchema = z.object({ label: z.string(), href: z.string() });

export const siteSchema = z.object({
  name: z.string(),
  tagline: z.string(),
  description: z.string(),
  nav: z.object({
    links: z.array(navLinkSchema),
    signIn: z.string(),
    cta: navLinkSchema,
    menuLabel: z.string(),
  }),
  footer: z.object({
    blurb: z.string(),
    columns: z.array(z.object({ title: z.string(), links: z.array(actionSchema) })),
    legal: z.array(navLinkSchema),
    copyright: z.string(),
  }),
  legalNav: z.array(navLinkSchema.extend({ icon: iconSchema })),
  /** Copy for the 404 page. */
  notFound: z.object({
    breadcrumb: z.string(),
    eyebrow: z.string(),
    title: z.string(),
    subtitle: z.string(),
    background: imageSchema,
    primaryCta: actionSchema,
    secondaryCta: actionSchema,
  }),
  /** Interface labels used across pages (breadcrumb root, navigation landmarks). */
  labels: z.object({ home: z.string(), breadcrumb: z.string(), legalNav: z.string() }),
  help: z.object({ title: z.string(), body: z.string(), cta: navLinkSchema }),
});

/* ---------- home ---------- */

export const homeSchema = z.object({
  seo: seoSchema,
  hero: z.object({
    eyebrow: z.string(),
    title: z.string(),
    lead: z.string(),
    primaryCta: actionSchema,
    secondaryCta: actionSchema,
    checks: z.array(z.string()),
    photo: imageSchema,
    phone: imageSchema,
    cards: z.tuple([floatCardSchema, floatCardSchema, floatCardSchema]),
  }),
  channels: z.object({ intro: z.string(), items: z.array(z.string()) }),
  pillars: sectionHeadSchema.extend({
    items: z.array(
      z.object({
        title: z.string(),
        body: z.string(),
        background: imageSchema,
        rows: z.array(illustrationRowSchema),
      }),
    ),
  }),
  features: z.array(
    z.object({
      id: z.string(),
      eyebrow: z.string(),
      title: z.string(),
      body: z.string(),
      checks: z.array(z.string()),
      phones: z.tuple([imageSchema, imageSchema]),
      /** Which of the two phones is shown on small screens. */
      mobilePhone: z.union([z.literal(0), z.literal(1)]).default(0),
    }),
  ),
  tools: sectionHeadSchema.extend({ id: z.string(), items: z.array(featureCardSchema) }),
  market: sectionHeadSchema.extend({
    checks: z.array(z.string()),
    primaryCta: actionSchema,
    secondaryCta: actionSchema,
    phones: z.tuple([imageSchema, imageSchema]),
  }),
  languages: sectionHeadSchema.extend({
    groupLabel: z.string(),
    defaultCode: z.string(),
    options: z.array(
      z.object({
        code: z.string(),
        glyph: z.string(),
        name: z.string(),
        english: z.string(),
        script: z.enum(["latin", "devanagari", "gujarati"]),
      }),
    ),
    greeting: z.object({ icon: iconSchema, label: z.string(), text: z.string() }),
  }),
  how: z.object({
    eyebrow: z.string(),
    title: z.string(),
    intro: z.string(),
    cta: actionSchema,
    steps: z.array(
      z.object({ title: z.string(), body: z.string(), tag: z.string(), image: imageSchema }),
    ),
  }),
  trust: sectionHeadSchema.extend({ id: z.string(), items: z.array(featureCardSchema) }),
  faq: sectionHeadSchema.extend({
    id: z.string(),
    cta: actionSchema,
    items: z.array(
      z.object({
        question: z.string(),
        answer: z.string(),
        /** True where the answer is not from the approved design and awaits sign-off. */
        provisional: z.boolean().default(false),
      }),
    ),
  }),
  getApp: z.object({
    id: z.string(),
    title: z.string(),
    subtitle: z.string(),
    primaryCta: actionSchema,
    secondaryCta: actionSchema,
    points: z.array(z.string()),
    background: imageSchema,
    phones: z.tuple([imageSchema, imageSchema]),
    cards: z.tuple([floatCardSchema, floatCardSchema]),
  }),
  download: z.object({
    id: z.string(),
    eyebrow: z.string(),
    title: z.string(),
    subtitle: z.string(),
    note: z.string(),
    stores: z.array(
      z.object({
        kicker: z.string(),
        label: z.string(),
        icon: imageSchema,
        /** Store URL once the app is listed; until then the button opens the get-the-app popup. */
        href: z.string().optional(),
      }),
    ),
  }),
});

/* ---------- inner pages ---------- */

export const pageHeroSchema = z.object({
  breadcrumb: z.string(),
  eyebrow: z.string(),
  title: z.string(),
  subtitle: z.string(),
  meta: z.array(iconTextSchema),
  background: imageSchema,
});

const docBlockSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("paragraph"), text: z.string() }),
  z.object({ type: z.literal("list"), items: z.array(z.string()) }),
  z.object({ type: z.literal("warning"), text: z.string() }),
]);

export const legalPageSchema = z.object({
  slug: z.enum(["privacy", "terms", "disclaimer"]),
  seo: seoSchema,
  hero: pageHeroSchema,
  glance: z.array(featureCardSchema),
  sections: z.array(
    z.object({ number: z.string(), title: z.string(), blocks: z.array(docBlockSchema) }),
  ),
});

export const aboutPageSchema = z.object({
  seo: seoSchema,
  hero: pageHeroSchema,
  story: z.object({
    title: z.string(),
    paragraphs: z.array(z.string()),
    emphasis: z.string(),
    photos: z.tuple([imageSchema, imageSchema, imageSchema]),
  }),
  facts: z.array(z.object({ value: z.string(), label: z.string() })),
  values: z.array(featureCardSchema),
  cta: z.object({
    title: z.string(),
    body: z.string(),
    primaryCta: actionSchema,
    secondaryCta: actionSchema,
  }),
});

const fieldCopySchema = z.object({ label: z.string(), placeholder: z.string() });

export const contactPageSchema = z.object({
  seo: seoSchema,
  hero: pageHeroSchema,
  help: z.object({ title: z.string(), body: z.string(), cta: navLinkSchema }),
  form: z.object({
    title: z.string(),
    name: fieldCopySchema,
    workshop: fieldCopySchema,
    contact: fieldCopySchema,
    message: fieldCopySchema,
    submit: z.string(),
  }),
  ways: z.array(
    z.object({
      icon: iconSchema,
      kicker: z.string(),
      value: z.string(),
      note: z.string(),
      href: z.string().optional(),
    }),
  ),
  photoCard: z.object({ text: z.string(), image: imageSchema }),
});

export const deleteAccountPageSchema = z.object({
  seo: seoSchema,
  hero: pageHeroSchema,
  warning: z.string(),
  form: z.object({
    title: z.string(),
    contact: fieldCopySchema,
    workshop: fieldCopySchema,
    reason: fieldCopySchema,
    confirm: z.string(),
    submit: z.string(),
  }),
  steps: z.object({
    title: z.string(),
    items: z.array(z.object({ title: z.string(), body: z.string() })),
  }),
  lists: z.array(z.object({ icon: iconSchema, title: z.string(), items: z.array(z.string()) })),
});

export const thankYouPageSchema = z.object({
  seo: seoSchema,
  hero: pageHeroSchema,
  title: z.string(),
  items: z.array(z.string()),
  primaryCta: actionSchema,
  secondaryCta: actionSchema,
});

/* ---------- popups ---------- */

const inputCopySchema = z.object({
  label: z.string(),
  placeholder: z.string(),
});

const modalHeadSchema = z.object({
  kicker: z.string().optional(),
  title: z.string(),
  body: z.string(),
});

export const modalsSchema = z.object({
  closeLabel: z.string(),
  signin: modalHeadSchema.extend({
    identifier: inputCopySchema,
    password: inputCopySchema,
    remember: z.string(),
    forgot: z.string(),
    submit: z.string(),
    divider: z.string(),
    otp: z.string(),
    signupPrompt: z.string(),
    signupLink: z.string(),
    footnote: z.string(),
  }),
  forgot: modalHeadSchema.extend({
    identifier: inputCopySchema,
    submit: z.string(),
    note: z.string(),
    back: z.string(),
  }),
  sent: z.object({
    title: z.string(),
    /** {address} is replaced with the email or number the visitor entered. */
    body: z.string(),
    fallbackAddress: z.string(),
    back: z.string(),
  }),
  otp: modalHeadSchema.extend({
    codeLabel: z.string(),
    digitLabel: z.string(),
    resendIn: z.string(),
    resendPrompt: z.string(),
    resend: z.string(),
    resendSeconds: z.number().int().positive(),
    submit: z.string(),
    usePassword: z.string(),
  }),
  signup: modalHeadSchema.extend({
    name: inputCopySchema,
    workshop: inputCopySchema,
    identifier: inputCopySchema,
    password: inputCopySchema,
    consent: z.string(),
    submit: z.string(),
    signinPrompt: z.string(),
    signinLink: z.string(),
  }),
  demo: modalHeadSchema.extend({
    name: inputCopySchema,
    workshop: inputCopySchema,
    mobile: inputCopySchema,
    submit: z.string(),
  }),
  getapp: modalHeadSchema.extend({
    mobile: inputCopySchema,
    submit: z.string(),
    footnote: z.string(),
  }),
  thanks: z.object({ title: z.string(), body: z.string(), close: z.string() }),
  market: z.object({
    eyebrow: z.string(),
    title: z.string(),
    body: z.string(),
    checks: z.array(z.string()),
    hint: z.string(),
    cta: actionSchema,
    phone: imageSchema,
  }),
});
