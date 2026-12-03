import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Akhmad Dani Munif — Principal Engineer",
  description: "Principal Engineer with ~5 years of experience across fintech, trading infrastructure, and technology products. Specialized in Go microservices, transaction workflows, and AI-native software engineering.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} scroll-smooth`}>
      <body className="bg-white text-zinc-900 font-sans antialiased px-6" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}