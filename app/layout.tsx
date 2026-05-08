import type { Metadata } from "next";
import { Manrope, Plus_Jakarta_Sans } from "next/font/google";

import { ThemeScript } from "@/components/theme-script";
import { getSiteContent } from "@/lib/storage";
import { hexToRgb } from "@/lib/utils";

import "./globals.css";

const display = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
});

const body = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mrchats.example"),
  title: {
    default: "Mr Chats | Premium Mobile Messaging",
    template: "%s | Mr Chats",
  },
  description: "A premium landing page and lightweight admin system for a mobile messaging app built with Next.js.",
  openGraph: {
    title: "Mr Chats",
    description: "Premium mobile messaging with calm, cinematic product design.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mr Chats",
    description: "Premium mobile messaging with calm, cinematic product design.",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const content = await getSiteContent();

  const themeVars = {
    "--accent": hexToRgb(content.theme.primary),
    "--accent-2": hexToRgb(content.theme.secondary),
    "--accent-3": hexToRgb(content.theme.tertiary),
    "--surface": hexToRgb(content.theme.surface),
    "--text": hexToRgb(content.theme.text),
  } as React.CSSProperties;

  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body className={`${display.variable} ${body.variable}`} style={themeVars}>
        <ThemeScript />
        {children}
      </body>
    </html>
  );
}
