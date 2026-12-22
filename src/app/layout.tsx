import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import {
  SEARCH_DESCRIPTION,
  SEARCH_TITLE,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SEARCH_TITLE, template: "%s" },
  description: SEARCH_DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: SEARCH_TITLE,
    description: SEARCH_DESCRIPTION,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@parthvora",
    title: SEARCH_TITLE,
    description: SEARCH_DESCRIPTION,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased font-sans`}>
        <div className="mx-auto max-w-[620px] px-6 py-16 md:py-24">
          {children}
        </div>
      </body>
    </html>
  );
}
