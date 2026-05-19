import Link from "next/link";
import { Bebas_Neue, IBM_Plex_Mono, DM_Sans } from "next/font/google";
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

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${bebas.variable} ${plex.variable} ${dmSans.variable} font-body bg-primary-bg text-text-primary antialiased`}
      >
        <div className="min-h-screen flex flex-col">
          <header className="border-b border-text-muted">
            <div className="container mx-auto px-4 py-4">
              <Link href="/" className="font-display text-2xl text-primary-accent">
                ChangeGuard
              </Link>
            </div>
          </header>
          <main className="flex-1 flex items-center justify-center py-12">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
