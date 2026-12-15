"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import ProductDesign, { Stars } from "@/components/ProductDesign";
import Breadcrumbs from "@/components/Breadcrumbs";
import { useLanguage } from "@/components/LanguageProvider";
import { useCart } from "@/lib/cart-temp";
import { RELATED_PRODUCTS } from "@/data/product-catalog";

const money = (amount) => `$${amount.toFixed(2).replace(/\.00$/, "")}`;

export default function ProductDetail({ product }) {
  const { t, translateProductDescription } = useLanguage();
  const router = useRouter();
  const { add } = useCart();
  const [quantity, setQuantity] = useState(1);
  const images = product.gallery?.length ? product.gallery : [product.image];
  const [selectedImage, setSelectedImage] = useState(images[0]);

  const addSelectedToCart = () => {
    add(
      {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
      },
      quantity,
    );
  };

  const buyNow = () => {
    addSelectedToCart();
    router.push("/checkout");
  };

  return (
    <main className="w-full flex-1 bg-white text-black">
      <section className="mx-auto max-w-[1202px] px-4 pb-20 pt-16">
        <Breadcrumbs />

        <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-[minmax(0,1fr)_minmax(320px,0.85fr)] lg:gap-10 xl:grid-cols-[700px_400px] xl:gap-[70px]">
          <div className="grid grid-cols-[80px_minmax(0,1fr)] gap-4 sm:grid-cols-[100px_minmax(0,1fr)] sm:gap-[30px] xl:grid-cols-[100px_570px]">
            <div className="flex flex-col gap-4">
              {images.map((image, index) => (
                <button
                  key={`${product.id}-image-${index}`}
                  type="button"
                  onClick={() => setSelectedImage(image)}
                  aria-label={t("View {name} image {number}", {
                    name: t(product.name),
                    number: index + 1,
                  })}
                  aria-pressed={selectedImage === image}
                  className={`flex h-20 items-center justify-center rounded bg-[#F5F5F5] p-2 sm:h-[100px] xl:h-[138px] ${
                    selectedImage === image ? "ring-2 ring-[#DB4444]" : ""
                  }`}
                >
                  <Image
                    src={image}
                    alt=""
                    width={80}
                    height={80}
                    className="h-full w-full object-contain"
                  />
                </button>
              ))}
            </div>

            <div className="flex min-h-[340px] items-center justify-center rounded bg-[#F5F5F5] p-6 sm:min-h-[450px] sm:p-10 xl:min-h-[600px]">
              <Image
                src={selectedImage}
                alt={t(product.name)}
                width={520}
                height={520}
                priority
                className="max-h-[520px] w-full object-contain"
              />
            </div>
          </div>

          <section
            aria-label={t("{name} details", { name: t(product.name) })}
            className="pt-2"
          >
            <h1 className="text-2xl font-semibold tracking-wide">{t(product.name)}</h1>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              {product.rating !== undefined && <Stars rating={product.rating} t={t} />}
              {product.reviews !== undefined && (
                <span className="text-sm text-black/50">
                  {t("Reviews ({count})", { count: product.reviews })}
                </span>
              )}
              <span className="h-5 border-l border-black/30" aria-hidden="true" />
              <span className="text-sm text-[#00A650]">{t("In Stock")}</span>
            </div>

            <p className="mt-5 text-2xl">{money(product.price)}</p>
            <p className="mt-6 border-b border-black/30 pb-6 text-sm leading-6">
              {translateProductDescription(product)}
            </p>

            <div className="mt-6 flex items-center gap-4">
              <span className="text-xl">{t("Quantity:")}</span>
              <div className="flex h-11 items-center rounded border border-black/40">
                <button
                  type="button"
                  onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                  aria-label={t("Decrease quantity")}
                  className="flex h-full w-10 items-center justify-center text-xl hover:bg-[#DB4444] hover:text-white"
                >
                  −
                </button>
                <output
                  aria-label={t("Quantity")}
                  className="min-w-10 text-center tabular-nums"
                >
                  {quantity}
                </output>
                <button
                  type="button"
                  onClick={() => setQuantity((current) => Math.min(99, current + 1))}
                  aria-label={t("Increase quantity")}
                  className="flex h-full w-10 items-center justify-center text-xl hover:bg-[#DB4444] hover:text-white"
                >
                  +
                </button>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={buyNow}
                className="h-12 flex-1 rounded bg-[#DB4444] px-8 font-medium text-white transition-colors hover:bg-[#c33a3a] sm:flex-none sm:w-[165px]"
              >
                {t("Buy Now")}
              </button>
              <button
                type="button"
                onClick={addSelectedToCart}
                className="h-12 flex-1 rounded border border-black/40 px-8 font-medium transition-colors hover:border-[#DB4444] hover:text-[#DB4444] sm:flex-none sm:w-[165px]"
              >
                {t("Add To Cart")}
              </button>
            </div>

            <div className="mt-8 rounded border border-black/30">
              <div className="flex items-center gap-4 border-b border-black/30 p-5">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M3 8h17v15H3zM20 13h5l4 4v6h-9" />
                  <circle cx="9" cy="25" r="2" />
                  <circle cx="24" cy="25" r="2" />
                </svg>
                <div>
                  <h2 className="font-medium">{t("Free Delivery")}</h2>
                  <p className="mt-1 text-xs text-black/70">
                    {t("Delivery options are shown at checkout.")}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-5">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M16 3 26 7v8c0 6-4 11-10 14C10 26 6 21 6 15V7l10-4Z" />
                  <path d="m11 16 3 3 7-7" />
                </svg>
                <div>
                  <h2 className="font-medium">{t("Return Delivery")}</h2>
                  <p className="mt-1 text-xs text-black/70">
                    {t("30 days return policy.")}
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>

        <section className="mt-24" aria-labelledby="related-products-heading">
          <div className="flex items-center gap-4">
            <span className="h-10 w-5 rounded bg-[#DB4444]" />
            <h2
              id="related-products-heading"
              className="text-base font-semibold text-[#DB4444]"
            >
              {t("Related Items")}
            </h2>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-[30px] sm:grid-cols-2 lg:grid-cols-4">
            {RELATED_PRODUCTS.map((relatedProduct) => (
              <ProductDesign key={relatedProduct.id} {...relatedProduct} />
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}
