import type { Metadata } from "next";
import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { Providers } from "@/components/providers";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Gridiron IQ — Fantasy, coverages, and football learning",
  description:
    "Understand matchups, defensive tendencies, and the basics of coverages and blocking — in one place.",
};

function HeaderFallback() {
  return (
    <header className="h-14 border-b border-zinc-200/80 bg-[#f6f3ee]/90 dark:border-zinc-800 dark:bg-zinc-950/90" />
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#f6f3ee] text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
        <Providers>
          <Suspense fallback={<HeaderFallback />}>
            <SiteHeader />
          </Suspense>
          {children}
        </Providers>
      </body>
    </html>
  );
}
