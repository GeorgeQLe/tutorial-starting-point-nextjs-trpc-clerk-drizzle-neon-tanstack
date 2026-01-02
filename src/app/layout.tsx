/**
 * =============================================================================
 * ROOT LAYOUT - Application Shell with Clerk
 * =============================================================================
 *
 * WHY: The root layout wraps all pages. It's the ideal place for global
 *      providers, fonts, and metadata.
 *
 * WHAT: Sets up HTML structure with:
 *       - Geist font family
 *       - ClerkProvider + TRPCProvider via Providers component
 *       - Global CSS
 *
 * =============================================================================
 */

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: {
    default: "Next.js + tRPC + Clerk Starter",
    template: "%s | Next.js Starter",
  },
  description:
    "A modern full-stack starter with Next.js, tRPC, Clerk, Drizzle, and TanStack Query",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
