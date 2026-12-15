"use client";

"use client";

import Image from "next/image";
import Link from "next/link";
import QRcode from "@/assets/Qrcode 1.png";
import { useLanguage } from "@/components/LanguageProvider";

const SUPPORT = [
  "111 Bijoy sarani, Dhaka,\nDH 1515, Bangladesh.",
  "exclusive@gmail.com",
  "+88015-88888-9999",
];

const ACCOUNT = [
  { label: "My Account", href: "/account" },
  { label: "Login / Register", href: "/login" },
  { label: "Cart", href: "/cart" },
  { label: "Wishlist", href: "/wishlist" },
  { label: "Shop", href: "/products" },
];

const QUICK_LINKS = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms Of Use", href: "/terms" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

function SocialIcons() {
  return (
    <div className="flex items-center gap-6 text-white">
      {/* Facebook */}
      <a href="#" aria-label="Facebook">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 8.5h2.5V5H14a3.5 3.5 0 0 0-3.5 3.5V11H8v3.5h2.5V21H14v-6.5h2.5L17 11h-3V8.8c0-.2.1-.3 0-.3Z" />
        </svg>
      </a>
      {/* Twitter */}
      <a href="#" aria-label="Twitter">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 6.5c-.7.3-1.4.5-2.1.6a3.6 3.6 0 0 0 1.6-2 7.2 7.2 0 0 1-2.3.9 3.6 3.6 0 0 0-6.2 3.3A10.2 10.2 0 0 1 4.6 5.6a3.6 3.6 0 0 0 1.1 4.8c-.6 0-1.2-.2-1.6-.4 0 1.7 1.2 3.2 2.9 3.6-.5.1-1.1.2-1.6.1.5 1.4 1.8 2.5 3.4 2.5A7.3 7.3 0 0 1 3 17.7a10.2 10.2 0 0 0 5.5 1.6c6.6 0 10.3-5.5 10.3-10.3v-.5c.7-.5 1.3-1.1 1.8-1.8Z" />
        </svg>
      </a>
      {/* Instagram */}
      <a href="#" aria-label="Instagram">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="4" width="16" height="16" rx="4.5" />
          <circle cx="12" cy="12" r="3.5" />
          <circle cx="16.8" cy="7.2" r=".6" fill="currentColor" />
        </svg>
      </a>
      {/* LinkedIn */}
      <a href="#" aria-label="LinkedIn">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 10v8M6 6.5v.1M10.5 18v-8m0 3c0-1.7 1.3-3 3-3s3 1.3 3 3v5" />
        </svg>
      </a>
    </div>
  );
}

function StoreButton({ small, big, children }) {
  return (
    <a
      href="#"
      className="flex h-[26px] w-[84px] items-center gap-1.5 rounded border border-white/60 px-1.5 text-white"
    >
      {children}
      <span className="leading-none">
        <span className="block text-[4px] uppercase tracking-wide">{small}</span>
        <span className="block text-[9px] font-medium">{big}</span>
      </span>
    </a>
  );
}

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-black text-white">
      <div className="mx-auto grid max-w-[1170px] grid-cols-2 gap-x-8 gap-y-10 px-4 pb-16 pt-20 lg:grid-cols-5">
        {/* Exclusive / Subscribe */}
        <div className="col-span-2 lg:col-span-1">
          <h2 className="text-2xl font-bold">Exclusive</h2>
          <h3 className="mt-6 text-xl font-medium">{t("Subscribe")}</h3>
          <p className="mt-6 text-base">{t("Get 10% off your first order")}</p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-4 flex h-12 w-[217px] items-center rounded border-[1.5px] border-white/70 pl-4 pr-3"
          >
            <input
              type="email"
              placeholder={t("Enter your email")}
              aria-label={t("Email address")}
              className="w-full bg-transparent text-base text-white placeholder:text-white/40 focus:outline-none"
            />
            <button type="submit" aria-label={t("Subscribe")} className="text-white">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 3 10 14M21 3l-7 18-4-7-7-4 18-7Z" />
              </svg>
            </button>
          </form>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-xl font-medium">{t("Support")}</h3>
          <ul className="mt-6 space-y-4 text-base">
            {SUPPORT.map((line) => (
              <li key={line} className="whitespace-pre-line">
                {line}
              </li>
            ))}
          </ul>
        </div>

        {/* Account */}
        <div>
          <h3 className="text-xl font-medium">{t("Account")}</h3>
          <ul className="mt-6 space-y-4 text-base">
            {ACCOUNT.map(({ label, href }) => (
              <li key={label}>
                <Link href={href} className="hover:underline">
                  {t(label)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Link */}
        <div>
          <h3 className="text-xl font-medium">{t("Quick Link")}</h3>
          <ul className="mt-6 space-y-4 text-base">
            {QUICK_LINKS.map(({ label, href }) => (
              <li key={label}>
                <Link href={href} className="hover:underline">
                  {t(label)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Download App */}
        <div className="col-span-2 lg:col-span-1">
          <h3 className="text-xl font-medium">{t("Download App")}</h3>
          <p className="mt-6 text-xs font-medium text-white/70">
            {t("Save $3 with App New User Only")}
          </p>
          <div className="mt-2 flex items-center gap-2">
            {/* Put your QR image at /public/images/qrcode.png */}
            <Image
              src={QRcode}
              alt={t("QR code to download the app")}
              width={80}
              height={80}
              className="h-20 w-20 bg-white p-1"
            />
            <div className="flex flex-col gap-1">
              <StoreButton small={t("Get it on")} big={t("Google Play")}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M4 2.5v19l10-9.5L4 2.5Zm11.5 8.2 3.8-2.2 2.7 1.5c.8.5.8 1.5 0 2l-2.7 1.5-3.8-2.2-1.4-.3 1.4-.3ZM5.5 1.8l11.2 6.4-2.7 2.6L5.5 1.8Zm0 20.4 8.5-9 2.7 2.6L5.5 22.2Z" /></svg>
              </StoreButton>
              <StoreButton small={t("Download on the")} big={t("App Store")}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M16.4 12.6c0-2.4 2-3.5 2.1-3.6-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.1 1-4 2.4-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8 1.5 0 1.9.8 3.2.8 1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.3-2.8-.1 0-2.5-1-2.5-4Zm-2.4-7.1c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.1 1.8-1 2.9 1.1.1 2.1-.6 2.8-1.4Z" /></svg>
              </StoreButton>
            </div>
          </div>
          <div className="mt-6">
            <SocialIcons />
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/20">
        <p className="mx-auto flex h-16 max-w-[1170px] items-center justify-center gap-2 px-4 text-base text-white/40">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M14.8 9.5a3.5 3.5 0 1 0 0 5" strokeLinecap="round" />
          </svg>
          {t("Copyright Rimel 2022. All right reserved")}
        </p>
      </div>
    </footer>
  );
}