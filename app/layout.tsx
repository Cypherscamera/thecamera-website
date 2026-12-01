import type { Metadata, Viewport } from "next";
import { Archivo, Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import Smooth from "@/components/Smooth";
import Chrome from "@/components/Chrome";
import { APP_STORE, SITE, faq, plans } from "./content";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], axes: ["wdth"] });
const instrumentSerif = Instrument_Serif({ variable: "--font-instrument-serif", weight: "400", style: ["normal", "italic"], subsets: ["latin"] });

const description =
  "The Camera: God Mode is a pro camera app for iPhone. Record front and back cameras at once, shoot full manual, grade with 54 built-in LUTs, and read your script from the Dynamic Island.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "The Camera: God Mode | Multicam, manual and LUT camera for iPhone", template: "%s | The Camera: God Mode" },
  description,
  applicationName: "The Camera",
  keywords: ["multicam app iPhone", "front and back camera at the same time", "manual camera app", "LUT camera app", "digicam look", "retro camera", "teleprompter", "pose guide", "ProRes", "Open Gate"],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  itunes: { appId: "6834465465" },
  openGraph: { type: "website", url: "/", siteName: "The Camera", title: "The Camera: God Mode, the multicam pro camera for iPhone", description, locale: "en_US" },
  twitter: { card: "summary_large_image", title: "The Camera: God Mode, the multicam pro camera for iPhone", description },
};

export const viewport: Viewport = { themeColor: "#0d0b09" };

// Structured data for search and answer engines: the app, its plans, and the questions people ask about it.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MobileApplication",
      "@id": `${SITE}/#app`,
      name: "The Camera: God Mode",
      alternateName: "The Camera",
      description,
      applicationCategory: "PhotographyApplication",
      operatingSystem: "iOS 26 or later",
      url: SITE,
      installUrl: APP_STORE,
      downloadUrl: APP_STORE,
      image: `${SITE}/app-icon.png`,
      offers: plans.map((p) => ({
        "@type": "Offer",
        name: `The Camera Pro, ${p.name.toLowerCase()}`,
        price: p.price.slice(1),
        priceCurrency: "USD",
        priceSpecification: { "@type": "UnitPriceSpecification", price: p.price.slice(1), priceCurrency: "USD", billingDuration: p.per === "month" ? "P1M" : "P1Y" },
        url: APP_STORE,
      })),
      featureList: [
        "Simultaneous front and back camera recording",
        "Picture-in-picture and split views",
        "Shutter priority, ISO priority, and full manual exposure",
        "Frame rates from 23.98 to 120 fps; HD, 4K, and Open Gate",
        "ProRes, HEVC, and H.264 where supported",
        "54 built-in LUTs and custom .cube import",
        "21 lens effects",
        "Histogram, waveform, RGB parade, vectorscope, zebra, focus peaking, false colour",
        "Pose guide with 300 references",
        "Teleprompter in the Dynamic Island",
        "Siri Shortcuts; clean HDMI and USB-C monitor output",
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE}/#faq`,
      mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} ${archivo.variable} antialiased`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        <Smooth>
          <Chrome>{children}</Chrome>
        </Smooth>
        <div aria-hidden className="grain pointer-events-none fixed inset-0 z-[100]" />
      </body>
    </html>
  );
}
