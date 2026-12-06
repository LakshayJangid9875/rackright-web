import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Icon, type IconName } from "@/components/icons/Icon";
import { buttonClasses, buttonIconClasses } from "@/components/ui/button-styles";
import { reveal } from "@/components/ui/primitives";
import { RichText } from "@/components/ui/RichText";
import { cn } from "@/lib/cn";
import type { FeatureCardContent, ImageAsset, SiteContent } from "@/types/content";

type RevealProps = ReturnType<typeof reveal>;

/* ---------- page layout ---------- */

/** Area below the page hero (legacy .pb). `center` is used by pages without a sidebar. */
export function PageBody({ center = false, children }: { center?: boolean; children: ReactNode }) {
  return (
    <div
      className={cn(
        "flex flex-col items-start gap-24 px-page pt-32 pb-64 md:gap-48 md:pt-56 md:pb-112 lg:flex-row",
        center && "lg:justify-center",
      )}
    >
      {children}
    </div>
  );
}

/** Main column next to the sidebar (legacy .content). */
export function PageContent({ children }: { children: ReactNode }) {
  return <div className="flex w-full min-w-0 flex-1 flex-col gap-24">{children}</div>;
}

interface SidebarProps {
  links: SiteContent["legalNav"];
  current: string;
  label: string;
  help: SiteContent["help"];
}

/** Legal navigation plus a help card. Sticky on desktop, a row on tablets (legacy .side). */
export function Sidebar({ links, current, label, help }: SidebarProps) {
  return (
    <aside className="flex w-full flex-col gap-20 md:flex-row md:items-stretch lg:sticky lg:top-[calc(var(--nav-h)+24px)] lg:w-auto lg:flex-[0_0_280px] lg:flex-col">
      <nav
        {...reveal(0)}
        aria-label={label}
        className="flex w-full flex-col gap-4 rounded-24 border border-line bg-white p-12 shadow-card md:flex-1 lg:flex-none"
      >
        {links.map((link) => {
          const active = link.href === current;
          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "group flex items-center gap-12 rounded-16 px-12 py-10 text-[15px]/[23px] transition-colors duration-200",
                active
                  ? "bg-rose font-semibold text-plum"
                  : "font-medium text-muted hover:bg-rose-50 hover:text-plum",
              )}
            >
              <span
                className={cn(
                  "grid size-36 flex-none place-items-center rounded-12 transition-colors duration-200",
                  active ? "bg-grad text-white" : "bg-rose-50 text-plum",
                )}
              >
                <Icon name={link.icon} className="size-18" />
              </span>
              {link.label}
            </Link>
          );
        })}
      </nav>
      <HelpCard help={help} {...reveal(1)} />
    </aside>
  );
}

/** Gradient card with a short note and a light button (legacy .help). */
export function HelpCard({ help, ...rest }: { help: SiteContent["help"] } & Partial<RevealProps>) {
  return (
    <div
      {...rest}
      className="flex w-full flex-col items-start gap-12 rounded-24 bg-grad p-24 shadow-help md:w-auto md:flex-[0_0_280px] lg:w-full lg:flex-none"
    >
      <h2 className="text-[19px]/[29px] font-semibold text-white">{help.title}</h2>
      <p className="text-[14px]/[1.6] text-pink">{help.body}</p>
      <Link href={help.cta.href} className={buttonClasses("light", "help")}>
        {help.cta.label}
        <Icon name="arrowRight" className={buttonIconClasses} />
      </Link>
    </div>
  );
}

/* ---------- cards ---------- */

/** White card (legacy .card). */
export function Card({
  gap = "gap-20",
  className,
  children,
  ...rest
}: {
  gap?: string;
  className?: string;
  children: ReactNode;
} & Partial<RevealProps>) {
  return (
    <article
      {...rest}
      className={cn(
        "flex flex-col rounded-24 border border-line bg-white px-20 py-24 shadow-card md:rounded-28 md:p-32",
        gap,
        className,
      )}
    >
      {children}
    </article>
  );
}

export function CardTitle({ children }: { children: ReactNode }) {
  return <h2 className="text-[20px]/[1.35] font-semibold md:text-[22px]">{children}</h2>;
}

/** Gradient-pink square holding an icon (legacy .gtile). */
export function GradientTile({
  icon,
  className = "size-48 rounded-16",
  iconClassName,
}: {
  icon: IconName;
  className?: string;
  iconClassName?: string;
}) {
  return (
    <span className={cn("grid flex-none place-items-center bg-gtile text-plum", className)}>
      <Icon name={icon} className={iconClassName} />
    </span>
  );
}

/** Small icon card used for "at a glance" and values grids (legacy .gcard / .value). */
export function IconCard({
  item,
  size = "sm",
  ...rest
}: { item: FeatureCardContent; size?: "sm" | "md" } & Partial<RevealProps>) {
  return (
    <article
      {...rest}
      className={cn(
        "flex flex-col gap-12 rounded-24 border border-line bg-white shadow-card",
        size === "sm"
          ? "p-24 transition-[translate] duration-250 ease-in-out hover:-translate-y-3"
          : "p-26",
      )}
    >
      <GradientTile icon={item.icon} />
      <h3
        className={cn("font-semibold", size === "sm" ? "text-[17px]/[1.35]" : "text-[18px]/[1.35]")}
      >
        {item.title}
      </h3>
      <p className={cn("text-muted", size === "sm" ? "text-[14px]/[1.6]" : "text-[14.5px]/[1.62]")}>
        {item.body}
      </p>
    </article>
  );
}

/** Ticked list with round rose ticks (legacy .bul). Items may contain links. */
export function BulletList({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={cn("flex flex-col gap-10", className)}>
      {items.map((item) => (
        <li key={item} className="flex gap-12 text-[15.5px]/[1.6] text-ink">
          <span className="grid size-24 flex-none place-items-center rounded-full bg-rose text-plum">
            <Icon name="check" className="size-13" />
          </span>
          <span>
            <RichText text={item} linkClassName="font-semibold text-plum hover:underline" />
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Amber notice with an alert icon (legacy .warn). */
export function Warning({ children, ...rest }: { children: ReactNode } & Partial<RevealProps>) {
  return (
    <p
      {...rest}
      className="flex items-start gap-14 rounded-20 bg-amber-bg px-20 py-16 text-[15px]/[1.55] font-medium text-amber md:items-center"
    >
      <Icon name="alert" className="size-22" />
      <span>{children}</span>
    </p>
  );
}

/** Two columns with design proportions; one column on phones (legacy .cols). */
export function Columns({ ratio, children }: { ratio: [number, number]; children: ReactNode }) {
  return (
    <div
      className="grid grid-cols-1 items-start gap-24 md:grid-cols-[minmax(0,var(--a))_minmax(0,var(--b))]"
      style={{ "--a": `${ratio[0]}fr`, "--b": `${ratio[1]}fr` } as CSSProperties}
    >
      {children}
    </div>
  );
}

/** Photo with a caption over a dark fade (legacy .photo-card). */
export function PhotoCard({
  image,
  text,
  ...rest
}: { image: ImageAsset; text: string } & Partial<RevealProps>) {
  return (
    <div
      {...rest}
      className="relative isolate flex h-170 items-end overflow-hidden rounded-24 p-20 text-[17px]/[26px] font-semibold text-white"
    >
      <Image
        src={image.src}
        alt=""
        fill
        sizes="(min-width: 768px) 420px, 100vw"
        className="-z-20 object-cover"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(62,15,41,0)_30%,rgba(62,15,41,0.60)_100%)]"
      />
      {text}
    </div>
  );
}
