import type { Metadata } from "next";
import { Inter } from "next/font/google";
import PortfolioChat from "@/components/PortfolioChat";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://stephanekatende.com"),
  title: "Stephane Katende | Full-Stack Software Engineer",
  description:
    "Full-stack software engineer with a background in real-time systems, fintech, and cross-platform development.",
  icons: {
    icon: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`h-full antialiased ${inter.variable}`}>
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        {children}
        <PortfolioChat />
      </body>
    </html>
  );
}
