import Link from "next/link";
import { Icon } from "@/components/icons/Icon";
import { Wordmark } from "@/components/icons/brand";
import { ModalTrigger } from "@/components/modals/ModalTrigger";
import { buttonClasses, buttonIconClasses } from "@/components/ui/button-styles";
import type { SiteContent } from "@/types/content";
import { MobileMenu } from "./MobileMenu";

export function Header({ site }: { site: SiteContent }) {
  const { nav } = site;
  return (
    <header className="anim-nav fixed inset-x-0 top-0 z-50 h-(--nav-h) border-b border-line bg-[rgba(255,251,253,0.9)] px-page backdrop-blur-[16px]">
      <div className="flex h-full items-center justify-between">
        <Link href="/" aria-label={`${site.name} home`} className="block text-plum">
          <Wordmark label={null} className="h-28 w-[94.6px] md:h-36 md:w-[121.66px]" />
        </Link>

        <nav
          aria-label="Primary"
          className="hidden gap-26 text-[15px]/[23px] font-medium lg:flex xl:gap-40"
        >
          {nav.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative transition-colors duration-200 after:absolute after:inset-x-0 after:-bottom-6 after:h-2 after:origin-left after:scale-x-0 after:rounded-2 after:bg-plum after:transition-transform after:duration-250 hover:text-plum hover:after:scale-x-100"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-10 md:gap-14 lg:gap-24">
          <ModalTrigger
            view="signin"
            className="hidden text-[15px]/[23px] font-semibold text-plum md:block"
          >
            {nav.signIn}
          </ModalTrigger>
          <Link href={nav.cta.href} className={buttonClasses("primary", "nav")}>
            {nav.cta.label}
            <Icon name="arrowRight" className={`hidden md:block ${buttonIconClasses}`} />
          </Link>
          <MobileMenu links={nav.links} signIn={nav.signIn} menuLabel={nav.menuLabel} />
        </div>
      </div>
    </header>
  );
}
