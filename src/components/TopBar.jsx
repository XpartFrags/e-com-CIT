"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";

export default function TopBar() {
  const { locale, setLocale, t } = useLanguage();

  return (
    <div className="bg-black text-white">
      <div className="mx-auto flex min-h-12 max-w-[1170px] items-center gap-2 px-4 py-2 text-sm">
        <p className="flex-1 text-center text-xs sm:text-sm">
          {t("Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!")}{" "}
          <Link href="/products" className="ml-2 font-semibold underline underline-offset-4">
            {t("ShopNow")}
          </Link>
        </p>

        {/* Language selector */}
        <div className="relative flex shrink-0 items-center">
          <label htmlFor="language" className="sr-only">
            {t("Language")}
          </label>
          <select
            id="language"
            value={locale}
            onChange={(event) => setLocale(event.target.value)}
            className="cursor-pointer appearance-none bg-transparent pr-6 text-xs text-white focus:outline-none sm:text-sm"
          >
            <option value="en" className="text-black">English</option>
            <option value="bn" className="text-black">বাংলা</option>
            <option value="fr" className="text-black">Français</option>
          </select>
          <svg
            className="pointer-events-none absolute right-0"
            width="20" height="20" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </div>
      </div>
    </div>
  );
}