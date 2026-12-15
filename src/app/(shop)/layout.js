import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "@/app/globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TopBar from "@/components/TopBar";
import LanguageShell from "@/components/LanguageShell";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Exclusive",
  description: "Exclusive online store",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Suspense fallback={<div aria-hidden="true" className="min-h-screen bg-white" />}>
          <LanguageShell>
            <TopBar />
            <Suspense fallback={<div aria-hidden="true" className="h-[70px] border-b border-black/30 bg-white" />}>
              <Navbar />
            </Suspense>
            {children}
            <Footer />
          </LanguageShell>
        </Suspense>
      </body>
    </html>
  );
}
