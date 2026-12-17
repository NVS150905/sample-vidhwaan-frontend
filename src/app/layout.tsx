import type { Metadata } from "next";
import { Inter, Nunito } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito" });

export const metadata: Metadata = {
  title: "Vidhwan Labs — Board-Independent Learning Platform",
  description:
    "One learning interface with multiple curriculum experiences across CBSE, ICSE, and State Boards.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${nunito.variable}`}>
      <body className="min-h-screen bg-[var(--vl-ground)] font-sans text-[var(--vl-white)] antialiased">
        {children}
      </body>
    </html>
  );
}
