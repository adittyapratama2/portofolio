import "./globals.css";
import { Schibsted_Grotesk } from "next/font/google";
import type { Metadata } from "next";

const grotesk = Schibsted_Grotesk({ variable: "--font-grotesk", subsets: ["latin"] });

export const metadata: Metadata = { title: "404 | Adittya Pratama" };

export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${grotesk.variable} h-full antialiased`}>
      <body className="min-h-full bg-paper font-sans text-ink">
        <main className="mx-auto flex min-h-svh max-w-6xl flex-col justify-center px-4 sm:px-6">
          <h1 className="text-5xl font-extrabold tracking-[-0.035em] sm:text-7xl">Page not found.</h1>
          <p className="mt-4 text-lg text-mute">Halaman tidak ditemukan.</p>
          <a href="/" className="mt-8 w-fit underline decoration-2 underline-offset-4">
            Home
          </a>
        </main>
      </body>
    </html>
  );
}
