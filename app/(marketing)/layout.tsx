import type { Metadata } from "next";
import { Bebas_Neue, IBM_Plex_Mono, DM_Sans } from "next/font/google";
import "./globals.css";

const bebas = Bebas_Neue({ 
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-display",
});

const plex = IBM_Plex_Mono({ 
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-mono",
});

const dmSans = DM_Sans({ 
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "ChangeGuard - AI Change Order Manager for SA Contractors",
  description: "Stop losing money on change orders. AI-powered variation order management for South African construction contractors.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${bebas.variable} ${plex.variable} ${dmSans.variable} font-body bg-primary-bg text-text-primary antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
