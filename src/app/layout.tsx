import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Free Lavalink v4 Nodes — Live Status & Public Directory | CrateHost",
  description:
    "Open-source directory of free public Lavalink v4 nodes with live uptime, ping, active players, and copy-paste snippets for Shoukaku, Poru, and Wavelink.",
  metadataBase: new URL("https://free-lavalink.cratehost.in"),
  openGraph: {
    title: "Free Lavalink v4 Nodes — CrateHost",
    description:
      "Live status monitor and community PR-driven directory of free public Lavalink v4 nodes.",
    type: "website",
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
