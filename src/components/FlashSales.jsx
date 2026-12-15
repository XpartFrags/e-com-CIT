"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Inter } from "next/font/google";
import { useEffect, useState } from "react";
import star from "@/assets/star.png";
import { useWishlist } from "@/lib/wishlist-temp";
import { useCart } from "@/lib/cart-temp";
import { FLASH_SALE_PRODUCTS as PRODUCTS } from "@/data/product-catalog";
import { useLanguage } from "@/components/LanguageProvider";

// Inter font for the title and timer numbers (loaded here, so no layout change is needed)
const inter = Inter({ subsets: ["latin"], weight: ["600", "700"] });

// Starts at 3 days, 23 hours, 19 minutes, 56 seconds.
// Kept only in React state (no localStorage), so every refresh starts it again.
const START_SECONDS = ((3 * 24 + 23) * 60 + 19) * 60 + 56;

const pad = (n) => String(n).padStart(2, "0");

function TimeBlock({ label, value }) {
  const { t } = useLanguage();
  const router = useRouter();
  return (
    <div className="flex flex-col">
      <span className="text-xs font-medium text-black">{t(label)}</span>
      <span className={`${inter.className} text-[32px] font-bold leading-[30px] tracking-wider text-black`}>{pad(value)}</span>
    </div>
  );
}

function Colon() {
  return (
    <div className="flex flex-col gap-1.5 self-end pb-2" aria-hidden="true">
      <span className="h-1 w-1 rounded-full bg-[#DB4444]" />
      <span className="h-1 w-1 rounded-full bg-[#DB4444]" />
    </div>
  );
}

// One star made from your star.png.
// fill: 0 to 1. The grey star is the base; the real star is clipped on top of it.
function Star({ fill }) {
  return (
    <span className="relative inline-block h-4 w-4 shrink-0">
      <Image
        src={star}
        alt=""
        width={16}
        height={16}
        className="absolute inset-0 h-4 w-4 max-w-none opacity-50 grayscale"
      />
      <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
        <Image src={star} alt="" width={16} height={16} className="block h-4 w-4 max-w-none" />
      </span>
    </span>
  );
}

function Stars({ rating }) {
  const { t } = useLanguage();
  return (
    <div className="flex gap-[3px]" role="img" aria-label={t("{rating} out of 5 stars", { rating })}>
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} fill={Math.max(0, Math.min(1, rating - i))} />
      ))}
    </div>
  );
}

function ProductCard({ product }) {
  const { name, image, width, height, discount, price, oldPrice, rating, reviews } = product;
  const { t } = useLanguage();
  const { has, toggle } = useWishlist();
  const { add } = useCart();
  const liked = has(product.id);
  const translatedName = t(name);

  return (
    <article className="w-full">
      <div className="group relative flex h-[250px] items-center justify-center overflow-hidden rounded bg-[#F5F5F5]">
        <span className="absolute left-3 top-3 rounded bg-[#DB4444] px-3 py-1 text-xs text-white">-{discount}%</span>

        <div className="absolute right-3 top-3 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => toggle(product.id)}
            aria-pressed={liked}
            aria-label={
              liked
                ? t("Remove {name} from wishlist", { name: translatedName })
                : t("Add {name} to wishlist", { name: translatedName })
            }
            className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white hover:bg-gray-100"
          >
            <svg width="18" height="16" viewBox="0 0 18 16" fill={liked ? "black" : "none"} stroke="black" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path
                d="M4.75 0.75C2.5412 0.75 0.75 2.48964 0.75 4.63594C0.75 6.36852 1.45 10.4805 8.3404 14.6373C8.46383 14.711 8.60552 14.75 8.75 14.75C8.89448 14.75 9.03617 14.711 9.1596 14.6373C16.05 10.4805 16.75 6.36852 16.75 4.63594C16.75 2.48964 14.9588 0.75 12.75 0.75C10.5412 0.75 8.75 3.10511 8.75 3.10511C8.75 3.10511 6.9588 0.75 4.75 0.75Z"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => {
              if (!liked) toggle(product.id);
              router.push("/whitelist");
            }}
            aria-label={t("Add {name} to wishlist", { name: translatedName })}
            className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white hover:bg-gray-100"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </button>
        </div>

        <Link
          href={`/products/${product.id}`}
          aria-label={t("View {name} details", { name: translatedName })}
          className="flex items-center justify-center"
        >
          <Image src={image} alt={translatedName} width={width} height={height} style={{ width, height }} className="max-w-none object-contain" />
        </Link>

        <button
          type="button"
          onClick={() => add(product)}
          className="absolute inset-x-0 bottom-0 h-10 translate-y-0 bg-black text-base font-medium text-white transition-transform duration-200 sm:translate-y-full sm:group-hover:translate-y-0 focus-visible:translate-y-0"
        >
          {t("Add To Cart")}
        </button>
      </div>

      <h3 className="mt-4 text-base font-medium text-black">
        <Link href={`/products/${product.id}`} className="hover:underline">
          {translatedName}
        </Link>
      </h3>
      <p className="mt-2 flex gap-3 text-base font-medium">
        <span className="text-[#DB4444]">${price}</span>
        <span className="text-black/50 line-through">${oldPrice}</span>
      </p>
      <div className="mt-2 flex items-center gap-2">
        <Stars rating={rating} />
        <span className="text-sm font-semibold text-black/50">({reviews})</span>
      </div>
    </article>
  );
}

function FlashSalesSection() {
  const { t } = useLanguage();
  const [left, setLeft] = useState(START_SECONDS);
  const [items, setItems] = useState(PRODUCTS);

  useEffect(() => {
    const id = setInterval(() => setLeft((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, []);

  const days = Math.floor(left / 86400);
  const hours = Math.floor((left % 86400) / 3600);
  const minutes = Math.floor((left % 3600) / 60);
  const seconds = left % 60;

  // Right arrow: first card goes to the end, the other cards move forward.
  const next = () => setItems((prev) => [...prev.slice(1), prev[0]]);
  // Left arrow: last card comes to the front, the other cards move back.
  const prevCard = () => setItems((prev) => [prev[prev.length - 1], ...prev.slice(0, -1)]);

  return (
    <section className="bg-white text-black">
      <div className="mx-auto max-w-[1170px] px-4 pb-16 pt-[165px]">
        <div className="flex items-center gap-4">
          <span className="h-10 w-5 rounded bg-[#DB4444]" />
          <span className="text-base font-semibold text-[#DB4444]">{t("Today’s")}</span>
        </div>

        <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-wrap items-end gap-8 md:gap-20">
            <h2 className={`${inter.className} text-4xl font-semibold tracking-wider text-black`}>{t("Flash Sales")}</h2>

            <div className="flex items-end gap-4" role="timer" aria-label={t("Time left for flash sales")}>
              <TimeBlock label="Days" value={days} />
              <Colon />
              <TimeBlock label="Hours" value={hours} />
              <Colon />
              <TimeBlock label="Minutes" value={minutes} />
              <Colon />
              <TimeBlock label="Seconds" value={seconds} />
            </div>
          </div>

          <div className="flex gap-2">
            <button type="button" onClick={prevCard} aria-label={t("Previous products")} className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[#F5F5F5] hover:bg-gray-200">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 12H4m6-6-6 6 6 6" />
              </svg>
            </button>
            <button type="button" onClick={next} aria-label={t("Next products")} className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[#F5F5F5] hover:bg-gray-200">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 12h16m-6-6 6 6-6 6" />
              </svg>
            </button>
          </div>
        </div>

        {/* Fixed grid: all 4 cards are always visible, nothing scrolls */}
        <div className="mt-10 grid grid-cols-1 gap-[30px] sm:grid-cols-2 lg:grid-cols-4">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            href="/products"
            className="flex h-14 w-[234px] items-center justify-center rounded bg-[#DB4444] text-base font-medium text-white transition-colors hover:bg-[#c33a3a]"
          >
            {t("View All Products")}
          </Link>
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------
// Categories section (Browse By Category)
// ---------------------------------------------------------------

const iconProps = {
  width: 56,
  height: 56,
  viewBox: "0 0 56 56",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

const ICONS = {
  Phones: (
    <svg {...iconProps}>
      <rect x="16" y="6" width="24" height="44" rx="3" />
      <path d="M24 10h8" />
      <circle cx="28" cy="45" r="0.8" fill="currentColor" />
    </svg>
  ),
  Computers: (
    <svg {...iconProps}>
      <rect x="6" y="9" width="44" height="29" rx="2" />
      <path d="M6 32h44M28 38v7M18 47h20" />
    </svg>
  ),
  SmartWatch: (
    <svg {...iconProps}>
      <rect x="16" y="15" width="24" height="26" rx="6" />
      <path d="M21 15V8h14v7M21 41v7h14v-7M24 26v8M28 24v10M32 28v6" />
    </svg>
  ),
  Camera: (
    <svg {...iconProps}>
      <rect x="6" y="17" width="44" height="30" rx="5" />
      <path d="M19 17l3-7h12l3 7" />
      <circle cx="28" cy="32" r="8" />
    </svg>
  ),
  HeadPhones: (
    <svg {...iconProps}>
      <path d="M9 34v-6a19 19 0 0 1 38 0v6" />
      <rect x="8" y="34" width="9" height="15" rx="4.5" />
      <rect x="39" y="34" width="9" height="15" rx="4.5" />
    </svg>
  ),
  Gaming: (
    <svg {...iconProps}>
      <rect x="5" y="16" width="46" height="26" rx="7" />
      <path d="M14 29h10M19 24v10" />
      <circle cx="36" cy="26" r="1" fill="currentColor" />
      <circle cx="42" cy="32" r="1" fill="currentColor" />
    </svg>
  ),
};

const CATEGORIES = ["Phones", "Computers", "SmartWatch", "Camera", "HeadPhones", "Gaming"];
const CATEGORY_LINKS = {
  Phones: "/products/electronics",
  Computers: "/products/electronics",
  SmartWatch: "/products/electronics",
  Camera: "/products/electronics",
  HeadPhones: "/products/electronics",
  Gaming: "/products/gaming",
};

function Categories() {
  const { t } = useLanguage();
  const [items, setItems] = useState(CATEGORIES);
  const [active, setActive] = useState("Camera");

  // Right arrow: first one goes to the end. Left arrow: last one comes to the front.
  const next = () => setItems((prev) => [...prev.slice(1), prev[0]]);
  const prev = () => setItems((p) => [p[p.length - 1], ...p.slice(0, -1)]);

  return (
    <section className="bg-white text-black">
      <div className="mx-auto max-w-[1170px] px-4">
        <div className="border-t border-black/30 pb-16 pt-20">
          <div className="flex items-center gap-4">
            <span className="h-10 w-5 rounded bg-[#DB4444]" />
            <span className="text-base font-semibold text-[#DB4444]">{t("Categories")}</span>
          </div>

          <div className="mt-6 flex items-end justify-between gap-6">
            <h2 className={`${inter.className} text-4xl font-semibold tracking-wider text-black`}>
              {t("Browse By Category")}
            </h2>

            <div className="flex gap-2">
              <button type="button" onClick={prev} aria-label={t("Previous categories")} className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[#F5F5F5] hover:bg-gray-200">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 12H4m6-6-6 6 6 6" />
                </svg>
              </button>
              <button type="button" onClick={next} aria-label={t("Next categories")} className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[#F5F5F5] hover:bg-gray-200">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 12h16m-6-6 6 6-6 6" />
                </svg>
              </button>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-[30px] sm:grid-cols-3 lg:grid-cols-6">
            {items.map((name) => {
              const selected = active === name;
              return (
                <Link
                  key={name}
                  href={CATEGORY_LINKS[name]}
                  onClick={() => setActive(name)}
                  aria-current={selected ? "page" : undefined}
                  className={`flex h-[145px] w-full flex-col items-center justify-center gap-4 rounded border transition-colors ${
                    selected
                      ? "border-[#DB4444] bg-[#DB4444] text-white"
                      : "border-black/30 bg-white text-black hover:border-[#DB4444]"
                  }`}
                >
                  {ICONS[name]}
                  <span className="text-base">{t(name)}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

// One file, two sections: Flash Sales + Browse By Category
export default function FlashSales() {
  return (
    <>
      <FlashSalesSection />
      <Categories />
    </>
  );
}