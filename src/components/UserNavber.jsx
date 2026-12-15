"use client";

import { useEffect, useRef, useState } from "react";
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

// Account menu. "Manage My Account" opens /settings
const MENU = [
  {
    label: "Manage My Account",
    href: "/settings",
    icon: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4.5 21v-1.5A5.5 5.5 0 0 1 10 14h4a5.5 5.5 0 0 1 5.5 5.5V21" />
      </>
    ),
  },
  {
    label: "My Order",
    href: "/orders",
    icon: (
      <>
        <path d="M5 8h14l-1 12H6L5 8z" />
        <path d="M9 8V6a3 3 0 0 1 6 0v2" />
      </>
    ),
  },
  {
    label: "My Cancellations",
    href: "/cancellations",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M9 9l6 6M15 9l-6 6" />
      </>
    ),
  },
  {
    label: "My Reviews",
    href: "/reviews",
    icon: <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3z" />,
  },
];

function Icon({ children, size = 24 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function AccountMenu() {
  const { t } = useLanguage();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  // close when clicking outside or pressing Escape
  useEffect(() => {
    if (!open) return;
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const handleLogout = async () => {
    setOpen(false);
    try {
      await fetch("/api/logout", { method: "POST" }); // removes the login cookie
    } catch {}
    router.push("/"); // plain home URL, nothing after the /
    router.refresh();
  };

  const itemClass =
    "flex w-full items-center gap-4 rounded px-2 py-2 text-left text-sm text-white transition-colors hover:bg-white/10 focus-visible:bg-white/10 focus-visible:outline-none";

  return (
    <div ref={ref} className="relative">
      {/* plain icon normally, red circle while the menu is open */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={t("Account menu")}
        className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
          open ? "bg-[#DB4444] text-white" : "text-black hover:bg-black/5"
        }`}
      >
        <Icon size={open ? 20 : 26}>
          <circle cx="12" cy="8" r="4" />
          <path d="M4.5 21v-1.5A5.5 5.5 0 0 1 10 14h4a5.5 5.5 0 0 1 5.5 5.5V21" />
        </Icon>
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full z-50 mt-5 w-[224px] rounded bg-[linear-gradient(135deg,#555555_0%,#46364a_45%,#0d0d0d_80%)] p-3 shadow-lg"
        >
          {MENU.map(({ label, href, icon }) => (
            <Link key={href} href={href} role="menuitem" onClick={() => setOpen(false)} className={itemClass}>
              <Icon>{icon}</Icon>
              {t(label)}
            </Link>
          ))}
          <button type="button" role="menuitem" onClick={handleLogout} className={itemClass}>
            <Icon>
              <path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4" />
              <path d="M14 8l4 4-4 4M18 12H8" />
            </Icon>
            {t("Logout")}
          </button>
        </div>
      )}
    </div>
  );
}

export default function UserNavber() {
  const { t } = useLanguage();
  const pathname = usePathname();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const { count: cartCount } = useCart(); // goes up by 1 every time Add To Cart is clicked

  const handleSearch = (e) => {
    e.preventDefault();
    const q = query.trim();
    if (q) router.push(`/products?search=${encodeURIComponent(q)}`);
  };

  return (
    <header className="border-b border-black/30 bg-white text-black">
      <div className="mx-auto flex max-w-[1170px] flex-wrap items-center justify-between gap-x-6 gap-y-4 px-4 py-4">
        <Link href="/" className={`${inter.className} text-2xl font-bold tracking-[0.04em] text-black`}>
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
                      active ? "border-black/50" : "border-transparent hover:border-black/50"
                    }`}
                  >
                    {t(label)}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex w-full min-w-0 items-center gap-4 sm:w-auto sm:gap-6">
          <form
            onSubmit={handleSearch}
            role="search"
            className="flex h-[38px] min-w-0 flex-1 items-center rounded bg-[#F5F5F5] pl-5 pr-3 sm:w-[200px] sm:flex-none lg:w-[243px]"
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
              <Icon>
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-4-4" />
              </Icon>
            </button>
          </form>

          <div className="flex items-center gap-4">
            <Link href="/wishlist" aria-label={t("Wishlist")} className="flex h-8 w-8 items-center justify-center">
              <Icon size={28}>
                <path d="M12 20.5C4.5 16 3.5 11.5 3.5 9.5A4.5 4.5 0 0 1 12 7.2a4.5 4.5 0 0 1 8.5 2.3c0 2-1 6.5-8.5 11z" />
              </Icon>
            </Link>

            <Link href="/cart" aria-label={t("Cart, {count} items", { count: cartCount })} className="relative flex h-8 w-8 items-center justify-center">
              <Icon size={28}>
                <path d="M2 3h3l2.2 11.2a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.5-1.1L20.5 8H6" />
                <circle cx="9" cy="20" r="1.3" />
                <circle cx="17" cy="20" r="1.3" />
              </Icon>
              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#DB4444] text-xs text-white">
                  {cartCount}
                </span>
              )}
            </Link>

            <AccountMenu />
          </div>
        </div>
      </div>
    </header>
  );
}