import { Suspense } from "react";
import "@/app/globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TopBar from "@/components/TopBar";
import LanguageShell from "@/components/LanguageShell";
import GlobalNotFoundContent from "@/components/GlobalNotFoundContent";

export const metadata = {
  title: "Exclusive",
  description: "Exclusive online store",
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className="h-full">
      <body className="flex min-h-screen flex-col bg-white text-black">
        <Suspense fallback={<div aria-hidden="true" className="min-h-screen bg-white" />}>
          <LanguageShell>
            <TopBar />
            <Suspense fallback={<div aria-hidden="true" className="h-[70px] border-b border-black/30 bg-white" />}>
              <Navbar />
            </Suspense>
            <GlobalNotFoundContent />
            <Footer />
          </LanguageShell>
        </Suspense>
      </body>
    </html>
  );
}
