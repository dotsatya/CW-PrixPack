import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, JetBrains_Mono, Public_Sans } from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/prixpack-config";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-bricolage",
  display: "swap",
});

const publicSans = Public_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-public-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  title: {
    default: "PrixPack — From anytime to anyplace | Prelaunch",
    template: "%s | PrixPack",
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  category: "Logistics",
  keywords: [
    "PrixPack",
    "PrixTrip",
    "rush package delivery",
    "after-hours package delivery",
    "truck-stop handoffs",
    "highway package freight",
    "truck driver extra income",
  ],
  authors: [{ name: "PrixTrip" }],
  creator: "PrixTrip",
  publisher: SITE_NAME,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: SITE_NAME,
    title: "PrixPack — From anytime to anyplace",
    description:
      "Rush and after-hours package movement via truck drivers with truck-stop handoffs along active highway routes. Coming soon.",
    images: [
      {
        url: "/images/hero-truck-night.jpg",
        width: 1600,
        height: 900,
        type: "image/jpeg",
        alt: "PrixPack semi-truck and driver at a lit night truck stop",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PrixPack — From anytime to anyplace",
    description:
      "Rush and after-hours package movement via truck drivers with truck-stop handoffs. From the team behind PrixTrip.",
    images: ["/images/hero-truck-night.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "dark",
  themeColor: "#080a09",
  interactiveWidget: "resizes-content",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${publicSans.variable} ${jetbrainsMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-signal focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
        >
          Skip to main content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
