import type { Metadata } from "next";
import "@fontsource-variable/dm-sans";
import "@fontsource/indie-flower";
import "./globals.css";

export const metadata: Metadata = {
  title: "FloraVision - Indoor Plants & Greenery",
  description:
    "Shop curated indoor plants, rare tropicals, and low-maintenance greenery. Designed for every kind of space.",
  icons: { icon: "/reference/icon.png" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
