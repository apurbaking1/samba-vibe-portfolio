import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://linktr.ee/samba_vibe"),
  title: "Shamim (samba_vibe) | Web3 Growth Professional",
  description:
    "Premium Web3 growth portfolio of Shamim (@samba_vibe) — influencer marketing, Telegram community activation, KOL campaigns, and ambassador programs for blockchain founders and investors.",
  keywords: [
    "Web3 growth",
    "crypto marketing",
    "KOL campaigns",
    "Telegram marketing",
    "ambassador programs",
    "samba_vibe",
    "Global Web3 Network",
  ],
  authors: [{ name: "Shamim", url: "https://x.com/samba_vibe" }],
  creator: "samba_vibe",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Shamim (samba_vibe) | Web3 Growth Professional",
    description:
      "Scaling blockchain brands through authentic community growth, KOL campaigns, and global partnerships.",
    siteName: "samba_vibe Portfolio",
    images: [{ url: "/avatar.jpg", width: 400, height: 400, alt: "Shamim profile" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shamim (samba_vibe) | Web3 Growth Professional",
    description:
      "Scaling blockchain brands through authentic community growth, KOL campaigns, and global partnerships.",
    creator: "@samba_vibe",
    images: ["/avatar.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#050816",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} scroll-smooth`}>
      <body className="min-h-screen bg-[#050816] text-white antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:rounded-lg focus:bg-indigo-600 focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}