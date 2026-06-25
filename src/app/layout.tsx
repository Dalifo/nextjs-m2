import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const supaSans = localFont({
  src: "../../public/fonts/SupaSans.woff2",
  variable: "--font-supa-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "My suppa store",
  description: "\u00c9quipement l\u00e9ger pour randonn\u00e9es s\u00e9rieuses.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${supaSans.variable} h-full antialiased`}>
      <body className="min-h-full bg-[#f5f1e8] text-slate-950">
        {children}
      </body>
    </html>
  );
}
