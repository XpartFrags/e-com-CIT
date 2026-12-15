"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Inter } from "next/font/google";
// ↓↓↓ replace these with your own images ↓↓↓
import star from "@/assets/star.png";
import { useWishlist } from "@/lib/wishlist-temp";
import { useCart } from "@/lib/cart-temp";
import { EXPLORE_PRODUCTS as PRODUCTS } from "@/data/product-catalog";
import { useLanguage } from "@/components/LanguageProvider";

const inter = Inter({ subsets: ["latin"], weight: ["600", "700"] });

// How many products show per page (2 rows x 4). The arrows move between pages.
const PER_PAGE = 8;

// width / height = size of the picture inside the card (change these to make a picture bigger or smaller)
// One star made from star.png. fill: 0 to 1 (0.5 = half star).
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
  const router = useRouter();
  return (
    <div className="flex gap-[3px]" role="img" aria-label={t("{rating} out of 5 stars", { rating })}>
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} fill={Math.max(0, Math.min(1, rating - i))} />
      ))}
    </div>
  );
}

function ProductCard({ product }) {
  const { name, image, width, height, price, oldPrice, rating, reviews } = product;
  const { t } = useLanguage();
  const { has, toggle } = useWishlist();
  const { add } = useCart();
  const liked = has(product.id);
  const translatedName = t(name);

  return (
    <article className="w-full">
      <div className="group relative flex h-[250px] items-center justify-center overflow-hidden rounded bg-[#F5F5F5]">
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
      <div className="mt-2 flex items-center gap-2">
        <span className="text-base font-medium text-[#DB4444]">${price}</span>
        {oldPrice ? <span className="text-base font-medium text-black/50 line-through">${oldPrice}</span> : null}
        <Stars rating={rating} />
        <span className="text-sm font-semibold text-black/50">({reviews})</span>
      </div>
    </article>
  );
}

function ArrowButton({ direction, onClick, disabled }) {
  const { t } = useLanguage();
  const isLeft = direction === "left";
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={t(isLeft ? "Previous products" : "Next products")}
      className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[#F5F5F5] transition-colors hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-[#F5F5F5]"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {isLeft ? <path d="M19 12H5M11 6l-6 6 6 6" /> : <path d="M5 12h14M13 6l6 6-6 6" />}
      </svg>
    </button>
  );
}

export default function ExploreProducts() {
  const { t } = useLanguage();
  const [page, setPage] = useState(0);
  const totalPages = Math.max(1, Math.ceil(PRODUCTS.length / PER_PAGE));
  const visible = PRODUCTS.slice(page * PER_PAGE, page * PER_PAGE + PER_PAGE);

  return (
    <section className="bg-white pt-[71px] text-black">
      <div className="mx-auto max-w-[1170px] px-4 pb-16">
        <div className="flex items-center gap-4">
          <span className="h-10 w-5 rounded bg-[#DB4444]" />
          <span className="text-base font-semibold text-[#DB4444]">{t("Our Products")}</span>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-6">
          <h2 className={`${inter.className} text-4xl font-semibold tracking-wider text-black`}>
            {t("Explore Our Products")}
          </h2>
          <div className="flex gap-2">
            <ArrowButton direction="left" onClick={() => setPage((p) => Math.max(0, p - 1))} disabled={page === 0} />
            <ArrowButton direction="right" onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))} disabled={page >= totalPages - 1} />
          </div>
        </div>

        <div className="mt-[60px] grid grid-cols-1 gap-x-[30px] gap-y-[60px] sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        <div className="mt-[60px] flex justify-center">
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