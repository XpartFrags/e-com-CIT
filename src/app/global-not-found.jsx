import { Suspense } from "react";
import "@/app/globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TopBar from "@/components/TopBar";
import { LanguageProvider } from "@/components/LanguageProvider";
import GlobalNotFoundContent from "@/components/GlobalNotFoundContent";

export const metadata = {
  title: "404 - Page Not Found",
  description: "The page you are looking for could not be found.",
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className="h-full">
      <body className="flex min-h-screen flex-col bg-white text-black">
        <LanguageProvider>
          <TopBar />
          <Suspense fallback={<div aria-hidden="true" className="h-[70px] border-b border-black/30 bg-white" />}>
            <Navbar />
          </Suspense>
          <GlobalNotFoundContent />
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
