import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const supaSans = localFont({
  src: "../../public/fonts/SupaSans.woff2",
  variable: "--font-supa-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "my-supa-store",
  description: "Mini boutique Next.js Jour 1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${supaSans.variable} h-full antialiased`}>
      <body className="min-h-full bg-zinc-50 text-zinc-950">{children}</body>
    </html>
  );
}
