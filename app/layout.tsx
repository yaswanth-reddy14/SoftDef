import type { Metadata } from "next";
import { DM_Sans, Indie_Flower } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  display: "swap",
});

const indieFlower = Indie_Flower({
  weight: ["400"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-handwrite",
});

export const metadata: Metadata = {
  title: "FloraVision - Indoor Plants & Greenery",
  description:
    "Shop curated indoor plants, rare tropicals, and low-maintenance greenery. Designed for every kind of space.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${dmSans.className} ${indieFlower.variable}`}>{children}</body>
    </html>
  );
}
