"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import HeroImage from "@/assets/Hero.png";
import { PRODUCT_CATEGORIES } from "@/data/product-categories";
import { useLanguage } from "@/components/LanguageProvider";

export default function Hero() {
  const { t } = useLanguage();
  const [openCategory, setOpenCategory] = useState(null);

  return (
    <section className="mx-auto flex max-w-[1170px] flex-col px-4 md:flex-row">
      {/* Category sidebar */}
      <aside className="hidden w-[217px] shrink-0 border-r border-black/30 pt-10 md:block">
        <ul className="space-y-4">
          {PRODUCT_CATEGORIES.map(({ slug, label, subcategories, stockOut }) => {
            const isOpen = openCategory === slug;

            return (
              <li
                key={slug}
                className="relative pr-6"
                onMouseEnter={() => subcategories.length && setOpenCategory(slug)}
                onMouseLeave={() => subcategories.length && setOpenCategory(null)}
              >
                <div className="flex items-center justify-between gap-2 text-base text-black">
                  <Link
                    href={`/products/${slug}`}
                    className={`hover:underline ${stockOut ? "text-black/40" : ""}`}
                  >
                    {t(label)}
                  </Link>
                  {stockOut && (
                    <span className="text-xs text-[#DB4444]">{t("Out of stock")}</span>
                  )}
                  {subcategories.length > 0 && (
                    <button
                      type="button"
                      aria-label={t("Show {category} subcategories", { category: t(label) })}
                      aria-expanded={isOpen}
                      aria-controls={`category-menu-${slug}`}
                      onClick={() => setOpenCategory(isOpen ? null : slug)}
                      className="flex h-6 w-6 items-center justify-center"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="m9 6 6 6-6 6" />
                      </svg>
                    </button>
                  )}
                </div>
                {isOpen && subcategories.length > 0 && (
                  <ul
                    id={`category-menu-${slug}`}
                    className="absolute left-full top-0 z-30 min-w-44 rounded bg-white py-2 shadow-lg"
                  >
                    {subcategories.map((subcategory) => (
                      <li key={subcategory.slug}>
                        <Link
                          href={`/products/${slug}/${subcategory.slug}`}
                          className="block px-4 py-2 text-sm text-black hover:bg-[#F5F5F5]"
                          onClick={() => setOpenCategory(null)}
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

      {/* Banner */}
      <div className="mt-6 flex-1 md:ml-11 md:mt-10">
        <div className="relative flex min-h-[344px] items-center overflow-hidden bg-black text-white">
          {/* Text */}
          <Link href="/products" >
            <Image src={HeroImage} alt="iPhone 14 Pro" />
          </Link>
        </div>
      </div>
    </section>
  );
}