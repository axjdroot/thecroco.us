import type { Metadata } from "next";
import { Inter, Chivo_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const chivoMono = Chivo_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Croco — Premium Digital Agency | Infrastructure · Growth · Creative",
  description:
    "The Croco is a premium digital agency specializing in custom web development, automation tools, lead generation, and creative brand design. We build digital infrastructure that scales.",
  openGraph: {
    title: "The Croco — Premium Digital Agency",
    description:
      "Edge-case professional. We engineer digital infrastructure, automate operations, accelerate growth, and craft premium creative assets.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Croco — Premium Digital Agency",
    description:
      "Edge-case professional. We engineer digital infrastructure, automate operations, accelerate growth, and craft premium creative assets.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${chivoMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
