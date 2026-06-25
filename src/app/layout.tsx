import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Happy Birthday, Akshara! | Sister from Another Mother",
  description: "A stunning, visually immersive interactive birthday celebration built with love for my incredible sister, Akshara. Celebrating chosen family, sibling loyalty, and endless beautiful memories.",
  authors: [{ name: "Her Brother" }],
  keywords: ["Akshara", "Birthday Celebration", "Sister from another mother", "Chosen family"],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
