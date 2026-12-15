"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Inter } from "next/font/google";
import { useCart } from "@/lib/cart-temp";
import { useLanguage } from "@/components/LanguageProvider";

const inter = Inter({ subsets: ["latin"], weight: ["700"] });

// Change the paths to match your routes
const LINKS = [
  { label: "Home", href: "/" },
  { label: "Contact", href: "/contact" },
  { label: "About", href: "/about" },
  { label: "Sign Up", href: "/signup" },
];

export default function AuthNavbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const { count: cartCount } = useCart();
  const { t } = useLanguage();

  const handleSearch = (e) => {
    e.preventDefault();
    const q = query.trim();
    if (q) router.push(`/products?search=${encodeURIComponent(q)}`);
  };

  return (
    <header className="border-b border-black/30 bg-white text-black">
      <div className="mx-auto flex max-w-[1170px] flex-wrap items-center justify-between gap-x-6 gap-y-4 px-4 py-4">
        <Link
          href="/"
          className={`${inter.className} text-2xl font-bold tracking-[0.04em] text-black`}
        >
          Exclusive
        </Link>

        <nav aria-label="Main" className="order-3 w-full lg:order-none lg:w-auto">
          <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 lg:gap-x-12">
            {LINKS.map(({ label, href }) => {
              const active = pathname === href;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={`inline-block border-b pb-1 text-base leading-6 transition-colors ${
                      active
                        ? "border-black/50"
                        : "border-transparent hover:border-black/50"
                    }`}
                  >
                    {t(label)}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex w-full min-w-0 items-center gap-5 sm:w-auto">
          <form
            onSubmit={handleSearch}
            role="search"
            className="flex h-[38px] min-w-0 flex-1 items-center rounded bg-[#F5F5F5] pl-5 pr-3 sm:w-[243px] sm:flex-none"
          >
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("What are you looking for?")}
              aria-label={t("Search products")}
              className="h-full min-w-0 flex-1 bg-transparent text-xs text-black outline-none placeholder:text-black/50"
            />
            <button type="submit" aria-label={t("Search")} className="flex h-6 w-6 items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-4-4" />
              </svg>
            </button>
          </form>
          <Link
            href="/cart"
            aria-label={t("Cart, {count} items", { count: cartCount })}
            className="relative flex h-8 w-8 items-center justify-center"
          >
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="27" r="1.6" />
              <circle cx="24" cy="27" r="1.6" />
              <path d="M3 5h4l3.2 14.2a2 2 0 0 0 2 1.6h10.4a2 2 0 0 0 2-1.5L27 11H8.5" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#DB4444] text-xs text-white">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}