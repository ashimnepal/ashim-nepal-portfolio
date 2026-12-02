import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://ashimnepal.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Ashim Nepal | IT Support Specialist & Full-Stack Developer",
  description:
    "Portfolio of Ashim Nepal — IT Support Specialist with 2+ years of enterprise help desk experience and full-stack development skills in React, Next.js, Python and Django.",
  keywords: [
    "Ashim Nepal",
    "IT Support Specialist",
    "Help Desk Technician",
    "Full-Stack Developer",
    "Active Directory",
    "Microsoft 365",
    "React Developer",
    "Ontario",
  ],
  authors: [{ name: "Ashim Nepal" }],
  openGraph: {
    title: "Ashim Nepal | IT Support Specialist & Full-Stack Developer",
    description:
      "IT Support Specialist with 2+ years of enterprise help desk experience and full-stack development skills.",
    url: siteUrl,
    siteName: "Ashim Nepal Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ashim Nepal | IT Support Specialist & Full-Stack Developer",
    description:
      "IT Support Specialist with 2+ years of enterprise help desk experience and full-stack development skills.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
