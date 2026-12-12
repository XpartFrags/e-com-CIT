"use client";

import { useState } from "react";
import { Inter } from "next/font/google";
import ProductDesign from "@/components/ProductDesign";
import Product1 from "@/assets/FlashSales-2.png"; // keyboard
import Product2 from "@/assets/FlashSales-3.png"; // monitor
import Product3 from "@/assets/FlashSales-4.png"; // CPU cooler
import BestSell1 from "@/assets/BestSell-1.png";
import BestSell2 from "@/assets/BestSell-2.png";
import BestSell3 from "@/assets/BestSell-3.png";
import Explore1 from "@/assets/OurProduct-1.png";
import Explore2 from "@/assets/OurProduct-2.png";
import Explore3 from "@/assets/OurProduct-3.png";

const inter = Inter({ subsets: ["latin"], weight: ["600", "700"] });

const CATEGORIES = [
  "Woman’s Fashion",
  "Men’s Fashion",
  "Electronics",
  "Home & Lifestyle",
  "Medicine",
  "Sports & Outdoor",
  "Baby’s & Toys",
  "Groceries & Pets",
  "Health & Beauty",
];

// "Show :" choices. DEFAULT_PER_PAGE is selected at the start (9 = 3 rows of 3 cards).
const PER_PAGE_OPTIONS = [6, 9, 12];
const DEFAULT_PER_PAGE = 9;

// width / height = size of the picture inside the card (change to match your images)
const PAGE_1 = [
  { name: "AK-900 Wired Keyboard", image: Product1, width: 190, height: 101, category: "Electronics", discount: 35, price: 960, oldPrice: 1160, rating: 4, reviews: 75 },
  { name: "IPS LCD Gaming Monitor", image: Product2, width: 170, height: 129, category: "Electronics", discount: 30, price: 370, oldPrice: 400, rating: 5, reviews: 99 },
  { name: "RGB liquid CPU Cooler", image: Product3, width: 200, height: 100, category: "Electronics", price: 160, oldPrice: 170, rating: 4.5, reviews: 65 },
];

const PAGE_2 = [
  { name: "Best Seller 1", image: BestSell1, width: 190, height: 130, category: "Electronics", discount: 35, price: 960, oldPrice: 1160, rating: 4, reviews: 75 },
  { name: "Best Seller 2", image: BestSell2, width: 190, height: 130, category: "Electronics", discount: 30, price: 370, oldPrice: 400, rating: 5, reviews: 99 },
  { name: "Best Seller 3", image: BestSell3, width: 190, height: 130, category: "Electronics", price: 160, oldPrice: 170, rating: 4.5, reviews: 65 },
];

const PAGE_3 = [
  { name: "Explore Product 1", image: Explore1, width: 190, height: 130, category: "Electronics", discount: 35, price: 960, oldPrice: 1160, rating: 4, reviews: 75 },
  { name: "Explore Product 2", image: Explore2, width: 190, height: 130, category: "Electronics", discount: 30, price: 370, oldPrice: 400, rating: 5, reviews: 99 },
  { name: "Explore Product 3", image: Explore3, width: 190, height: 130, category: "Electronics", price: 160, oldPrice: 170, rating: 4.5, reviews: 65 },
];

// Each page = its 3 products repeated 3 times (9 cards), ids are all different (for the wishlist heart).
// Replace with your own products / data from your API.
const repeat9 = (set) => Array.from({ length: 9 }, (_, i) => set[i % set.length]);

const PRODUCTS = [...repeat9(PAGE_1), ...repeat9(PAGE_2), ...repeat9(PAGE_3)].map((p, i) => ({
  ...p,
  id: 100 + i,
}));

export default function ProductsPage() {
  const [category, setCategory] = useState(null); // null = all products
  const [perPage, setPerPage] = useState(DEFAULT_PER_PAGE);
  const [page, setPage] = useState(1);

  const filtered = category ? PRODUCTS.filter((p) => p.category === category) : PRODUCTS;
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const current = Math.min(page, totalPages);
  const visible = filtered.slice((current - 1) * perPage, current * perPage);

  const chooseCategory = (name) => {
    setCategory((prev) => (prev === name ? null : name)); // click again to clear
    setPage(1);
  };

  const changePerPage = (e) => {
    setPerPage(Number(e.target.value));
    setPage(1);
  };

  return (
    <section className="bg-white pb-[140px] pt-[140px] text-black">
      <div className="mx-auto grid max-w-[1170px] grid-cols-1 gap-x-[50px] gap-y-10 px-4 lg:grid-cols-[250px_minmax(0,1fr)]">
        {/* Sidebar */}
        <aside aria-label="Shop by category">
          <h2 className={`${inter.className} text-xl font-bold leading-7 text-black`}>Shop by Category</h2>
          <ul className="mt-4 flex flex-col gap-4">
            {CATEGORIES.map((name) => {
              const active = category === name;
              return (
                <li key={name}>
                  <button
                    type="button"
                    onClick={() => chooseCategory(name)}
                    aria-pressed={active}
                    className={`text-left text-base leading-6 transition-colors ${
                      active ? "text-[#DB4444]" : "text-black hover:text-[#DB4444]"
                    }`}
                  >
                    {name}
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>

        {/* Products */}
        <div>
          <div className="flex items-center justify-end gap-3">
            <label htmlFor="show" className="text-base">
              Show :
            </label>
            <select
              id="show"
              value={perPage}
              onChange={changePerPage}
              className="h-7 w-[97px] cursor-pointer appearance-none rounded border border-black/20 bg-white text-center text-base outline-none focus:border-black"
            >
              {PER_PAGE_OPTIONS.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>

          {visible.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-x-[30px] gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((p) => (
                <ProductDesign key={p.id} {...p} />
              ))}
            </div>
          ) : (
            <p className="mt-16 text-center text-base text-black/50">No products found in this category.</p>
          )}

          {totalPages > 1 && (
            <nav aria-label="Pages" className="mt-10 flex flex-wrap gap-[10px]">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => {
                const active = n === current;
                return (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setPage(n)}
                    aria-label={`Page ${n}`}
                    aria-current={active ? "page" : undefined}
                    className={`h-10 w-14 rounded-sm border border-black text-base transition-colors ${
                      active ? "bg-black text-white" : "bg-white text-black hover:bg-black hover:text-white"
                    }`}
                  >
                    {n}
                  </button>
                );
              })}
            </nav>
          )}
        </div>
      </div>
    </section>
  );
}