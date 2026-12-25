import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import BackToTop from "@/components/BackToTop";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://himel-portfolio-brown.vercel.app"),
  title: "S.B. Himel — Full-Stack Web Developer Portfolio",
  description:
    "Full-Stack Web Developer focused on building practical web applications, Express/Node.js backend systems, and MongoDB/PostgreSQL database-driven solutions.",
  openGraph: {
    title: "S.B. Himel — Full-Stack Web Developer",
    description:
      "Portfolio of S.B. Himel: full-stack projects, backend REST APIs, Programming Hero learning roadmap, and creative writing.",
    url: "https://himel-portfolio-brown.vercel.app/",
    siteName: "S.B. Himel Portfolio",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} antialiased bg-background text-on-surface`}
      >
        {children}
        <BackToTop />
      </body>
    </html>
  );
}
