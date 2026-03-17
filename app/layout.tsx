import type { Metadata } from "next";
import Link from "next/link";
import { JetBrains_Mono, Sora } from "next/font/google";
import CryptoBackground from "./components/CryptoBackground";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Adegoke Peter | Frontend Developer",
  description: "Personal portfolio of Adegoke Peter.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${sora.variable} ${jetBrainsMono.variable} antialiased`}>
        <CryptoBackground />
        <div className="site-shell relative z-10">
          <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6 md:px-10">
            <Link href="/" className="logo" aria-label="Go to home page">
              Adegoke Peter
            </Link>
            <nav className="flex items-center gap-3 md:gap-5">
              <Link className="nav-link" href="/">
                Home
              </Link>
              <Link className="nav-link" href="/about">
                About
              </Link>
              <Link className="nav-link" href="/contact">
                Contact
              </Link>
            </nav>
          </header>
          <main className="mx-auto w-full max-w-6xl px-6 pb-20 md:px-10">{children}</main>
        </div>
      </body>
    </html>
  );
}
