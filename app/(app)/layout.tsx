import { Bebas_Neue, IBM_Plex_Mono, DM_Sans } from "next/font/google";
import Sidebar from "@/components/app/sidebar";
import "../globals.css";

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

export default function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${bebas.variable} ${plex.variable} ${dmSans.variable} font-body bg-primary-bg text-text-primary antialiased`}
      >
        <div className="flex min-h-screen">
          <Sidebar />
          <main className="flex-1 overflow-auto">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
