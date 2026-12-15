"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ProductDesign from "@/components/ProductDesign";
import Breadcrumbs from "@/components/Breadcrumbs";
import { useLanguage } from "@/components/LanguageProvider";
import { UNIQUE_PRODUCTS } from "@/data/product-catalog";

export default function WishlistPage() {
  const { t } = useLanguage();
  const [ids, setIds] = useState([]);

  useEffect(() => {
    const loadWishlist = () => {
      const saved = window.localStorage.getItem("exclusive-wishlist");
      setIds(saved ? JSON.parse(saved) : []);
    };
    loadWishlist();
    window.addEventListener("exclusive-wishlist-change", loadWishlist);
    return () =>
      window.removeEventListener("exclusive-wishlist-change", loadWishlist);
  }, []);

  const products = UNIQUE_PRODUCTS.filter((product) => ids.includes(product.id));

  return (
    <main className="w-full flex-1 bg-white text-black">
      <section className="mx-auto max-w-[1170px] px-4 pb-20 pt-16">
        <Breadcrumbs />
        <h1 className="mt-10 text-3xl font-semibold">{t("My WishList")}</h1>

        {products.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-x-[30px] gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <ProductDesign key={product.id} {...product} />
            ))}
          </div>
        ) : (
          <div className="mt-16 flex flex-col items-center text-center">
            <h2 className="text-2xl font-medium">{t("Your wishlist is empty")}</h2>
            <p className="mt-4 text-base text-black/50">
              {t("Add products to your wishlist and they will appear here.")}
            </p>
            <Link
              href="/products"
              className="mt-8 flex h-12 items-center justify-center rounded bg-[#DB4444] px-8 font-medium text-white transition-colors hover:bg-[#c33a3a]"
            >
              {t("Return to shop")}
            </Link>
          </div>
        )}
      </section>
    </main>
  );
}
