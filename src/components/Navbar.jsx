"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useWishlist } from "@/lib/wishlist-temp";
import { useCart } from "@/lib/cart-temp";
import { useLanguage } from "@/components/LanguageProvider";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Contact", href: "/contact" },
  { label: "About", href: "/about" },
  { label: "Sign Up", href: "/signup" },
];

export default function Navbar() {
  const { t } = useLanguage();
  const pathname = usePathname();
  const { count } = useWishlist();
  const { count: cartCount } = useCart();

  return (
    <nav className="border-b border-black/30 bg-white">
      <div className="mx-auto flex min-h-[70px] max-w-[1170px] flex-wrap items-center justify-between gap-y-3 px-4 py-3">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold tracking-wide text-black">
          Exclusive
        </Link>

        {/* Links */}
        <ul className="hidden items-center gap-12 lg:flex">
          {NAV_LINKS.map(({ label, href }) => {
            const active = pathname === href;
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`text-base text-black underline-offset-4 hover:underline ${
                    active ? "underline" : ""
                  }`}
                >
                  {t(label)}
                </Link>
              </li>
            );
          })}
        </ul>

        <ul className="order-3 flex w-full flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-black/10 pt-3 lg:hidden">
          {NAV_LINKS.map(({ label, href }) => {
            const active = pathname === href;
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`text-sm text-black underline-offset-4 hover:underline ${
                    active ? "underline" : ""
                  }`}
                >
                  {t(label)}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Search + icons */}
        <div className="flex items-center gap-6">
          <form
            role="search"
            onSubmit={(e) => e.preventDefault()}
            className="hidden h-[38px] w-[243px] items-center rounded bg-[#F5F5F5] pl-5 pr-3 sm:flex"
          >
            <input
              type="search"
              placeholder={t("What are you looking for?")}
              aria-label={t("Search products")}
              className="w-full bg-transparent text-xs text-black placeholder:text-black/50 focus:outline-none"
            />
            <button type="submit" aria-label={t("Search")} className="text-black">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
            </button>
          </form>

          <Link href="/wishlist" aria-label={t("Wishlist, {count} items", { count })} className="relative text-black">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M11 7C7.7 7 5 9.6 5 12.9c0 6.4 7.2 10.7 11 14.1 3.8-3.4 11-7.7 11-14.1C27 9.6 24.3 7 21 7c-2 0-3.9 1-5 2.7C14.9 8 13 7 11 7Z" />
            </svg>
            {count > 0 && (
              <span className="absolute -right-1 -top-0.5 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#DB4444] text-xs text-white">
                {count}
              </span>
            )}
          </Link>

          <Link href="/cart" aria-label={t("Cart, {count} items", { count: cartCount })} className="relative text-black">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="27" r="1.6" />
              <circle cx="24" cy="27" r="1.6" />
              <path d="M3 5h4l3.2 14.2a2 2 0 0 0 2 1.6h10.4a2 2 0 0 0 2-1.5L27 11H8.5" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-0.5 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#DB4444] text-xs text-white">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}