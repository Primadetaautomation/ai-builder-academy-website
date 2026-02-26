import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI Builder Academy | Bouw je eigen apps met AI - Geen code nodig",
  description:
    "In 4 dagen leer je apps bouwen met AI. Geen programmeerkennis nodig. Van idee naar werkende app met Claude Code, Lovable, Cursor en meer.",
  openGraph: {
    title: "AI Builder Academy | Van Nul naar AI-Powered Developer",
    description:
      "4-daagse training: bouw je eigen apps met AI zonder programmeerkennis. Door PrimaAutomation.nl",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl" className="scroll-smooth">
      <body className={`${inter.variable} antialiased`}>{children}</body>
    </html>
  );
}
