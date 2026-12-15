"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import star from "@/assets/star.png";
import { useWishlist } from "@/lib/wishlist-temp";
import { useCart } from "@/lib/cart-temp";
import { useLanguage } from "@/components/LanguageProvider";

/*
  ProductDesign = one product card (grey box, image, wishlist heart, quick view,
  "Add To Cart" on hover, name, price, stars).

  PROPS
  id             number | string   needed for the wishlist heart
  name           string
  image          imported image (or a url string with width + height)
  width, height  number            size of the picture inside the card (default 180 x 180)
  price          number
  oldPrice       number            optional, shown with a line through it
  discount       number            optional, shows the red "-40%" badge
  rating         number 0-5        optional, half stars work (4.5). Hidden if not given
  reviews        number            optional, shown as (88)
  currency       string            default "$"
  ratingInline   boolean           false = stars under the price (Flash Sales, Best Selling)
                                   true  = stars on the same line as the price (Explore)
  buttonLabel    string            default "Add To Cart"
  onAddToCart    function          called with { id, name, price } when the button is clicked
  onQuickView    function          called with { id, name } when the eye is clicked
  className      string            extra classes for the outside <article>

  USE
  <ProductDesign {...product} onAddToCart={(p) => console.log(p)} />
  {PRODUCTS.map((p) => <ProductDesign key={p.id} {...p} />)}
*/

// One star made from star.png. fill: 0 to 1 (0.5 = half star).
export function Star({ fill }) {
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

export function Stars({ rating, t = (text) => text }) {
  return (
    <div className="flex gap-[3px]" role="img" aria-label={t("{rating} out of 5 stars", { rating })}>
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} fill={Math.max(0, Math.min(1, rating - i))} />
      ))}
    </div>
  );
}

export default function ProductDesign({
  id,
  name,
  image,
  width = 180,
  height = 180,
  price,
  oldPrice,
  discount,
  rating,
  reviews,
  currency = "$",
  ratingInline = false,
  buttonLabel = "Add To Cart",
  onAddToCart,
  onQuickView,
  className = "",
}) {
  const { t } = useLanguage();
  const router = useRouter();
  const { has, toggle } = useWishlist();
  const { add } = useCart();
  const liked = has(id);
  const translatedName = t(name);

  const hasRating = typeof rating === "number";
  const hasReviews = reviews !== undefined && reviews !== null;

  const ratingBlock = (
    <>
      {hasRating && <Stars rating={rating} t={t} />}
      {hasReviews && <span className="text-sm font-semibold text-black/50">({reviews})</span>}
    </>
  );

  return (
    <article className={`w-full ${className}`}>
      <div className="group relative flex h-[250px] items-center justify-center overflow-hidden rounded bg-[#F5F5F5]">
        {discount ? (
          <span className="absolute left-3 top-3 rounded bg-[#DB4444] px-3 py-1 text-xs text-white">-{discount}%</span>
        ) : null}

        <div className="absolute right-3 top-3 z-20 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => toggle(id)}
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
              if (!liked) toggle(id);
              onQuickView?.({ id, name });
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

        <Image src={image} alt={translatedName} width={width} height={height} style={{ width, height }} className="relative z-0 max-w-none object-contain" />
        <Link
          href={`/products/${id}`}
          aria-label={t("View {name} details", { name: translatedName })}
          className="absolute inset-0 z-10"
        />

        <button
          type="button"
          onClick={() => {
            const item = { id, name, price, image };
            add(item);
            onAddToCart?.(item);
          }}
          className="absolute inset-x-0 bottom-0 z-20 h-10 translate-y-0 bg-black text-base font-medium text-white transition-transform duration-200 sm:translate-y-full sm:group-hover:translate-y-0 focus-visible:translate-y-0"
        >
          {t(buttonLabel)}
        </button>
      </div>

      <h3 className="mt-4 text-base font-medium text-black">
        <Link href={`/products/${id}`} className="hover:underline">
          {translatedName}
        </Link>
      </h3>

      {ratingInline ? (
        <div className="mt-2 flex items-center gap-2">
          <span className="text-base font-medium text-[#DB4444]">
            {currency}
            {price}
          </span>
          {oldPrice ? (
            <span className="text-base font-medium text-black/50 line-through">
              {currency}
              {oldPrice}
            </span>
          ) : null}
          {ratingBlock}
        </div>
      ) : (
        <>
          <p className="mt-2 flex gap-3 text-base font-medium">
            <span className="text-[#DB4444]">
              {currency}
              {price}
            </span>
            {oldPrice ? (
              <span className="text-black/50 line-through">
                {currency}
                {oldPrice}
              </span>
            ) : null}
          </p>
          {(hasRating || hasReviews) && <div className="mt-2 flex items-center gap-2">{ratingBlock}</div>}
        </>
      )}
    </article>
  );
}