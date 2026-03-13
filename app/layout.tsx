import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "AgriAdvisor | Smart Crop Recommendations",
  description:
    "AI-powered crop recommendation system that analyzes soil composition and climate conditions to help farmers make data-driven planting decisions.",
  keywords: [
    "agriculture",
    "crop recommendation",
    "farming",
    "soil analysis",
    "smart agriculture",
    "AI farming",
  ],
};

export const viewport: Viewport = {
  themeColor: "#2d5a27",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans`}>{children}</body>
    </html>
  );
}
