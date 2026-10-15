import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Manrope } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { EnquiryProvider } from "@/components/enquiry/EnquiryProvider";
import { MotionOrchestrator } from "@/components/motion/MotionOrchestrator";
import { JsonLd } from "@/components/ui/JsonLd";
import { business, seoDefaults, siteUrl } from "@/config/site";
import { motionBootScript } from "@/lib/gsap";
import { organizationSchema } from "@/lib/seo";

const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const body = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: seoDefaults.defaultTitle, template: seoDefaults.titleTemplate },
  description: seoDefaults.description,
  applicationName: business.name,
  openGraph: { siteName: business.name, locale: "en_GB", type: "website" },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#16110e",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionBootScript }} />
      </head>
      <body>
        <a href="#main" className="eyebrow fixed left-4 top-4 z-[60] -translate-y-24 bg-charcoal px-5 py-3 text-ivory transition-transform focus:translate-y-0">
          Skip to content
        </a>
        <EnquiryProvider>
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
        </EnquiryProvider>
        <MotionOrchestrator />
        <JsonLd data={organizationSchema()} />
      </body>
    </html>
  );
}
