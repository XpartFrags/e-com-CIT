import { Geist, Geist_Mono } from "next/font/google";
import AuthNavbar from "@/components/AuthNavbar";
import "@/app/globals.css";
import TopBar from "@/components/TopBar";
import Footer from "@/components/Footer";
import LanguageShell from "@/components/LanguageShell";
import { Suspense } from "react";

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
            <AuthNavbar />
            {children}
            <Footer />
          </LanguageShell>
        </Suspense>
      </body>
    </html>
  );
}
