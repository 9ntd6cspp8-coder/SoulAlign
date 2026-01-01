import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SoulAlign - Daily Astrology & Tarot",
  description: "Your daily cosmic guidance and tarot readings",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}

