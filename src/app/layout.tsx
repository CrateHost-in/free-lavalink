import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Free Lavalink v4 Nodes — Live Status & Directory | CrateHost",
  description:
    "Open-source directory of free public Lavalink v4 nodes with live uptime, ping, active players, and copy-paste snippets for Shoukaku, Poru, and Wavelink.",
  metadataBase: new URL("https://free-lavalink.cratehost.in"),
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: "Free Lavalink v4 Nodes — Live Status & Directory | CrateHost",
    description:
      "Live status monitor and community PR-driven directory of free public Lavalink v4 nodes for Discord music bots.",
    url: "https://free-lavalink.cratehost.in",
    siteName: "CrateHost Free Lavalink",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Free Lavalink v4 Nodes — Live Status & Directory by CrateHost",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Lavalink v4 Nodes — Live Status & Directory | CrateHost",
    description:
      "Live status monitor and community PR-driven directory of free public Lavalink v4 nodes for Discord music bots.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-[#080808] text-[#f5f5f5] antialiased">
        {children}
      </body>
    </html>
  );
}
