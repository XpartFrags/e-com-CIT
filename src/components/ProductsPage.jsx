"use client";

import { useState } from "react";
import { Inter } from "next/font/google";
import Link from "next/link";
import ProductDesign from "@/components/ProductDesign";
import {
  SHOP_PRODUCTS,
  UNIQUE_PRODUCTS,
} from "@/data/product-catalog";
import { PRODUCT_CATEGORIES } from "@/data/product-categories";
import Breadcrumbs from "@/components/Breadcrumbs";
import { useLanguage } from "@/components/LanguageProvider";

const inter = Inter({ subsets: ["latin"], weight: ["600", "700"] });

// "Show :" choices. DEFAULT_PER_PAGE is selected at the start (9 = 3 rows of 3 cards).
const PER_PAGE_OPTIONS = [6, 9, 12];
const DEFAULT_PER_PAGE = 9;

export default function ProductsPage({
  initialCategory = null,
  initialSubcategory = null,
  initialSearch = "",
}) {
  const { t } = useLanguage();
  const [perPage, setPerPage] = useState(DEFAULT_PER_PAGE);
  const [page, setPage] = useState(1);

  const productSource = initialSearch
    ? UNIQUE_PRODUCTS
    : initialCategory
    ? UNIQUE_PRODUCTS
    : SHOP_PRODUCTS;
  const filtered = initialCategory?.stockOut
    ? []
    : initialSearch
    ? productSource.filter((product) =>
        t(product.name).toLowerCase().includes(initialSearch.toLowerCase()),
      )
    : initialCategory
      ? productSource.filter(
        (product) =>
          initialCategory.productCategories.includes(product.category) &&
          (!initialSubcategory ||
            product.subcategory === initialSubcategory.slug),
      )
      : productSource;
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const current = Math.min(page, totalPages);
  const visible = filtered.slice((current - 1) * perPage, current * perPage);

  const changePerPage = (e) => {
    setPerPage(Number(e.target.value));
    setPage(1);
  };

  return (
    <section className="bg-white pb-[140px] pt-[80px] text-black">
      <div className="mx-auto mb-12 max-w-[1170px] px-4">
        <Breadcrumbs />
      </div>
      <div className="mx-auto grid max-w-[1170px] grid-cols-1 gap-x-[50px] gap-y-10 px-4 lg:grid-cols-[250px_minmax(0,1fr)]">
        {/* Sidebar */}
        <aside aria-label={t("Shop by Category")}>
          <h2 className={`${inter.className} text-xl font-bold leading-7 text-black`}>{t("Shop by Category")}</h2>
          <ul className="mt-4 flex flex-col gap-4">
            <li>
              <Link
                href="/products"
                aria-current={!initialCategory ? "page" : undefined}
                className={`text-left text-base leading-6 transition-colors ${
                  !initialCategory ? "text-[#DB4444]" : "text-black hover:text-[#DB4444]"
                }`}
              >
                {t("All Products")}
              </Link>
            </li>
            {PRODUCT_CATEGORIES.map((category) => {
              const active = initialCategory?.slug === category.slug;
              return (
                <li key={category.slug}>
                  <Link
                    href={`/products/${category.slug}`}
                    aria-current={active && !initialSubcategory ? "page" : undefined}
                    className={`text-left text-base leading-6 transition-colors ${
                      active ? "text-[#DB4444]" : "text-black hover:text-[#DB4444]"
                    }`}
                  >
                    {t(category.label)}
                  </Link>
                  {active && category.subcategories.length > 0 && (
                    <ul className="mt-2 flex flex-col gap-2 pl-4">
                      {category.subcategories.map((subcategory) => (
                        <li key={subcategory.slug}>
                          <Link
                            href={`/products/${category.slug}/${subcategory.slug}`}
                            aria-current={
                              initialSubcategory?.slug === subcategory.slug
                                ? "page"
                                : undefined
                            }
                            className="text-sm text-black/70 hover:text-[#DB4444]"
                          >
                            {t(subcategory.label)}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </aside>

        {/* Products */}
        <div>
          <h1 className="mb-6 text-2xl font-semibold">
            {initialSearch
              ? t('Search results for "{query}"', { query: initialSearch })
              : t(initialSubcategory?.label || initialCategory?.label || "All Products")}
          </h1>
          <div className="flex items-center justify-end gap-3">
            <label htmlFor="show" className="text-base">
              {t("Show")}:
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
            <div className="mt-16 flex flex-col items-center text-center">
              <h2 className="text-2xl font-medium">{t("No products found")}</h2>
              <p className="mt-4 max-w-[420px] text-base text-black/50">
                {t("This category is currently out of stock. Try another category or clear your filters.")}
              </p>
              <Link
                href="/products"
                className="mt-8 flex h-12 items-center justify-center rounded bg-[#DB4444] px-8 font-medium text-white transition-colors hover:bg-[#c33a3a]"
              >
                {t("Clear Filters")}
              </Link>
            </div>
          )}

          {totalPages > 1 && (
            <nav aria-label={t("Pages")} className="mt-10 flex flex-wrap gap-[10px]">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => {
                const active = n === current;
                return (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setPage(n)}
                    aria-label={t("Page {page}", { page: n })}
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