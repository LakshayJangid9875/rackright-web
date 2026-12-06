import type { Metadata, Viewport } from "next";
import { Hind_Vadodara, Poppins } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { RevealObserver } from "@/components/layout/RevealObserver";
import { ModalProvider } from "@/components/modals/ModalProvider";
import { siteUrl } from "@/lib/metadata";
import { getModalsContent, getSiteContent } from "@/services/content";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  // Only Latin is preloaded; the Devanagari faces (language cards) load on demand via unicode-range.
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const hindVadodara = Hind_Vadodara({
  variable: "--font-hind-vadodara",
  subsets: ["gujarati"],
  weight: "600",
  // Used for a single glyph further down the home page: not worth a preload on every route.
  preload: false,
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: "RackRight — From the rack to the buyer", template: "%s — RackRight" },
  description:
    "Every piece in its right place. RackRight turns one photo into a ready product, keeps every shelf counted and sends buyers a catalog they can open on WhatsApp.",
  applicationName: "RackRight",
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#601D41",
};

/** Hides scroll-reveal content only when JavaScript runs, before the first paint. */
const enableMotionScript = "document.documentElement.classList.add('js')";

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const [site, modals] = await Promise.all([getSiteContent(), getModalsContent()]);

  return (
    <html
      lang="en"
      className={`${poppins.variable} ${hindVadodara.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: enableMotionScript }} />
      </head>
      <body>
        <ModalProvider content={modals}>
          <a
            href="#main"
            className="sr-only z-[60] rounded-pill bg-plum px-20 py-12 font-semibold text-white focus:not-sr-only focus:fixed focus:top-12 focus:left-12"
          >
            Skip to content
          </a>
          <Header site={site} />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer site={site} />
        </ModalProvider>
        <RevealObserver />
      </body>
    </html>
  );
}
