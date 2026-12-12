"use client";

import Image from "next/image";
import Link from "next/link";
import { Inter } from "next/font/google";
import BestSell1 from "@/assets/BestSell-1.png";
import BestSell2 from "@/assets/BestSell-2.png";
import BestSell3 from "@/assets/BestSell-3.png";
import BestSell4 from "@/assets/BestSell-4.png";
import star from "@/assets/star.png";
import { useWishlist } from "@/lib/wishlist-temp";
import { useCart } from "@/lib/cart-temp";

// Inter font for the title (loaded here, so no layout change is needed)
const inter = Inter({ subsets: ["latin"], weight: ["600", "700"] });

// width / height = size of the picture inside the card (change these to make a picture bigger or smaller)
const PRODUCTS = [
  { id: 5, name: "The north coat", image: BestSell1, width: 140, height: 146, price: 260, oldPrice: 360, rating: 5, reviews: 65 },
  { id: 6, name: "Gucci duffle bag", image: BestSell2, width: 180, height: 130, price: 960, oldPrice: 1160, rating: 4.5, reviews: 65 },
  { id: 7, name: "RGB liquid CPU Cooler", image: BestSell3, width: 200, height: 100, price: 160, oldPrice: 170, rating: 4.5, reviews: 65 },
  { id: 8, name: "Small BookSelf", image: BestSell4, width: 135, height: 180, price: 360, rating: 5, reviews: 65 },
];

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
  return (
    <div className="flex gap-[3px]" role="img" aria-label={`${rating} out of 5 stars`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} fill={Math.max(0, Math.min(1, rating - i))} />
      ))}
    </div>
  );
}

function ProductCard({ product }) {
  const { name, image, width, height, price, oldPrice, rating, reviews } = product;
  const { has, toggle } = useWishlist();
  const { add } = useCart();
  const liked = has(product.id);

  return (
    <article className="w-full">
      <div className="group relative flex h-[250px] items-center justify-center overflow-hidden rounded bg-[#F5F5F5]">
        <div className="absolute right-3 top-3 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => toggle(product.id)}
            aria-pressed={liked}
            aria-label={liked ? `Remove ${name} from wishlist` : `Add ${name} to wishlist`}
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
          <button type="button" aria-label={`Quick view ${name}`} className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white hover:bg-gray-100">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </button>
        </div>

        <Image src={image} alt={name} width={width} height={height} style={{ width, height }} className="max-w-none object-contain" />

        <button
          type="button"
          onClick={() => add(product)}
          className="absolute inset-x-0 bottom-0 h-10 translate-y-0 bg-black text-base font-medium text-white transition-transform duration-200 sm:translate-y-full sm:group-hover:translate-y-0 focus-visible:translate-y-0"
        >
          Add To Cart
        </button>
      </div>

      <h3 className="mt-4 text-base font-medium text-black">{name}</h3>
      <p className="mt-2 flex gap-3 text-base font-medium">
        <span className="text-[#DB4444]">${price}</span>
        {oldPrice ? <span className="text-black/50 line-through">${oldPrice}</span> : null}
      </p>
      <div className="mt-2 flex items-center gap-2">
        <Stars rating={rating} />
        <span className="text-sm font-semibold text-black/50">({reviews})</span>
      </div>
    </article>
  );
}

export default function BestSelles() {
  return (
    <section className="bg-white text-black">
      <div className="mx-auto max-w-[1170px] px-4">
        <div className="border-t border-black/30 pb-16" style={{ paddingTop: 70 }}>
          <div className="flex items-center gap-4">
            <span className="h-10 w-5 rounded bg-[#DB4444]" />
            <span className="text-base font-semibold text-[#DB4444]">This Month</span>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-6">
            <h2 className={`${inter.className} text-4xl font-semibold tracking-wider text-black`}>
              Best Selling Products
            </h2>
            <Link
              href="/products"
              className="flex h-14 w-[159px] items-center justify-center rounded bg-[#DB4444] text-base font-medium text-white transition-colors hover:bg-[#c33a3a]"
            >
              View All
            </Link>
          </div>

          <div className="mt-[60px] grid grid-cols-1 gap-[30px] sm:grid-cols-2 lg:grid-cols-4">
            {PRODUCTS.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}