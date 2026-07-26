import type { Metadata, Viewport } from "next";
import { Anton, Space_Grotesk } from "next/font/google";
import { siteConfig } from "@/data/site";
import "./globals.css";

const anton = Anton({
  variable: "--font-display",
  weight: "400",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-body",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? process.env.NEXT_PUBLIC_SITE_URL
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Pitch Cat ($PITCH) — The Cat That Stopped the Game",
  description:
    "Pitch Cat is a Solana memecoin mascot for traders who refuse to quit. Join the community, create memes, and follow the official $PITCH launch.",
  keywords: [
    "Pitch Cat",
    "$PITCH",
    "Solana memecoin",
    "football meme",
    "crypto community",
    "Pitch Cat coin",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Pitch Cat ($PITCH) — The Cat That Stopped the Game",
    description: siteConfig.description,
    url: "/",
    siteName: siteConfig.name,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Pitch Cat on the football pitch" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pitch Cat ($PITCH) — The Cat That Stopped the Game",
    description: siteConfig.description,
    images: ["/opengraph-image"],
    creator: siteConfig.socials.xHandle,
  },
};

export const viewport: Viewport = {
  themeColor: "#f5c84c",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${anton.variable} ${spaceGrotesk.variable}`}>
      <body>{children}</body>
    </html>
  );
}
