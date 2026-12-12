"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";

export default function GlobalNotFoundContent() {
  const { t } = useLanguage();

  return (
    <main className="mx-auto flex w-full max-w-[1170px] flex-1 flex-col px-4">
      <nav aria-label={t("Breadcrumb")} className="mt-10 text-sm text-black/50">
        <Link href="/" className="hover:text-black">
          {t("Home")}
        </Link>
        <span className="mx-3" aria-hidden="true">
          /
        </span>
        <span aria-current="page" className="text-black">
          {t("404 Error")}
        </span>
      </nav>
      <section className="flex min-h-[558px] flex-1 flex-col items-center justify-center px-4 text-center">
        <h1 className="w-full max-w-[829px] text-[clamp(2.25rem,7.64vw,110px)] font-medium leading-[1.045] tracking-[0.03em]">
          {t("404 Not Found")}
        </h1>
        <p className="mt-8 text-sm">
          {t("Your visited page not found. You may go back home page.")}
        </p>
        <Link
          href="/"
          className="mt-10 flex h-14 w-[215px] items-center justify-center rounded bg-[#DB4444] text-base font-medium text-white transition-colors hover:bg-[#c33a3a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DB4444]"
        >
          {t("Back to home page")}
        </Link>
      </section>
    </main>
  );
}
