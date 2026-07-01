import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { WebVitalsReporter } from "@/features/observability/components/WebVitalsReporter";
import { ServiceWorkerRegister } from "@/features/pwa/components/ServiceWorkerRegister";
import { getLocale } from "@/i18n/get-locale";
import "./globals.css";

const supaSans = localFont({
  src: "../../public/fonts/SupaSans.woff2",
  variable: "--font-supa-sans",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const siteName = process.env.NEXT_PUBLIC_SITE_NAME ?? "Summit Supply";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteName,
    template: `%s | ${siteName}`,
  },
  description:
    "Summit Supply selectionne du materiel outdoor leger pour trekking, montagne et bivouac.",
  keywords: ["outdoor", "trekking", "bivouac", "montagne", "Summit Supply"],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    siteName,
    title: siteName,
    description:
      "Materiel outdoor leger pour marcher loin, dormir leger et garder le rythme.",
    url: "/",
    images: ["/products/tente-ultralight.svg"],
  },
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: siteName,
    statusBarStyle: "default",
  },
};

export const viewport: Viewport = {
  themeColor: "#0f3d2e",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();

  return (
    <html lang={locale} className={`${supaSans.variable} h-full antialiased`}>
      <body className="min-h-full bg-[#f5f1e8] text-slate-950">
        <WebVitalsReporter />
        <ServiceWorkerRegister />
        {children}
      </body>
    </html>
  );
}
