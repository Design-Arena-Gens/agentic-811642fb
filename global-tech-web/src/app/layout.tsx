import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Global Tech Atlas",
  description:
    "Real-time intelligence across innovation hubs, market signals, and frontier technology breakthroughs worldwide.",
  openGraph: {
    title: "Global Tech Atlas",
    description:
      "Stay ahead of the global innovation curve with curated data, regional spotlights, and market signals.",
    url: "https://agentic-811642fb.vercel.app",
    siteName: "Global Tech Atlas",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Global Tech Atlas",
    description:
      "A panoramic dashboard for the teams building our next decade of technology.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-base text-foreground`}
      >
        {children}
      </body>
    </html>
  );
}
