import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter"
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora"
});

export const metadata: Metadata = {
  title: "Otlob 2026 · Rhythm in Every Bite",
  description:
    "Otlob 2026 is a global food experience blending street flavor with intelligent delivery and discovery. Modern, warm, and alive."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      <body className="font-body antialiased text-otlob-ink">{children}</body>
    </html>
  );
}
