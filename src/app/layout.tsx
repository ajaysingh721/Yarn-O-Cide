import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ChatBot from "@/components/ui/ChatBot";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Yarn-o-Cide | Crochet, Embroidery & Hand Painting",
  description:
    "Discover crochet, hand embroidery, and hand painting from Yarn-o-Cide. Thoughtful handmade art, accessories, and keepsakes made with care in India.",
  keywords: [
    "crochet",
    "hand embroidery",
    "hand painting",
    "handmade",
    "Indian artisanal",
    "yarn",
    "amigurumi",
    "macrame",
    "handmade gifts",
    "crochet accessories",
    "small batch",
    "home decor",
  ],
  openGraph: {
    title: "Yarn-o-Cide | Crochet, Embroidery & Hand Painting",
    description:
      "Crochet, hand embroidery, and hand painting—thoughtful handmade art and keepsakes from India.",
    type: "website",
    locale: "en_IN",
    siteName: "Yarn-o-Cide",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yarn-o-Cide | Art Made by Hand",
    description: "Crochet, hand embroidery, and hand painting from India.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">
        {children}
        <ChatBot />
      </body>
    </html>
  );
}
