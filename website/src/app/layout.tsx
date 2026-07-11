import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import ChatBot from "@/components/ui/ChatBot";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Yarn-o-Cide | Indian Artisanal Crochet — Rebel Threads",
  description:
    "Hand-crocheted artisanal fashion, home décor & collectibles. Traditional Indian craft meets rebellious, funky indie energy. Every stitch tells a story.",
  keywords: [
    "crochet",
    "handmade",
    "Indian artisanal",
    "yarn",
    "amigurumi",
    "macrame",
    "boho fashion",
    "festival wear",
    "streetwear",
    "home decor",
  ],
  openGraph: {
    title: "Yarn-o-Cide | Rebel Threads — Indian Artisanal Crochet",
    description:
      "Hand-crocheted artisanal fashion, home décor & collectibles. Traditional craft meets rebellious indie energy.",
    type: "website",
    locale: "en_IN",
    siteName: "Yarn-o-Cide",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yarn-o-Cide | Rebel Threads",
    description: "Hand-crocheted artisanal fashion & collectibles from India.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body className="antialiased">
        {children}
        <ChatBot />
      </body>
    </html>
  );
}
