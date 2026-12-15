"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/lib/cart-temp";
import Breadcrumbs from "@/components/Breadcrumbs";
import { useLanguage } from "@/components/LanguageProvider";

const money = (amount) => `$${amount.toFixed(2).replace(/\.00$/, "")}`;

export default function CartPage() {
  const { t } = useLanguage();
  const { items, setQuantity, remove } = useCart();
  const [coupon, setCoupon] = useState("");
  const [couponMessage, setCouponMessage] = useState("");
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  const applyCoupon = (event) => {
    event.preventDefault();
    setCouponMessage(
      coupon.trim()
        ? "Coupon codes are not available yet."
        : "Enter a coupon code first.",
    );
  };

  return (
    <main className="w-full flex-1 bg-white text-black">
      <section className="mx-auto max-w-[1170px] px-4 pb-20 pt-20">
        <Breadcrumbs className="mb-12" />
        <h1 className="sr-only">{t("Shopping cart")}</h1>
        {items.length > 0 ? (
          <div className="space-y-10">
            <div className="space-y-8">
              <div className="grid grid-cols-[minmax(0,2fr)_0.8fr_1fr_0.8fr] items-center rounded bg-white px-6 py-6 shadow-[0_1px_13px_rgba(0,0,0,0.08)] max-sm:hidden">
                <span>{t("Product")}</span>
                <span>{t("Price")}</span>
                <span>{t("Quantity")}</span>
                <span className="text-right">{t("Subtotal")}</span>
              </div>

              {items.map((item) => (
                <div
                  key={item.id}
                  className="grid grid-cols-1 items-center gap-5 rounded bg-white px-6 py-6 shadow-[0_1px_13px_rgba(0,0,0,0.08)] sm:grid-cols-[minmax(0,2fr)_0.8fr_1fr_0.8fr]"
                >
                  <div className="relative flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => remove(item.id)}
                      aria-label={t("Remove {name} from cart", { name: t(item.name) })}
                      className="absolute -left-2 -top-2 z-10 flex h-4 w-4 items-center justify-center rounded-full bg-[#DB4444] text-xs leading-none text-white"
                    >
                      ×
                    </button>
                    <Link
                      href={`/products/${item.id}`}
                      aria-label={t("View {name} details", { name: t(item.name) })}
                      className="flex items-center gap-4 rounded transition-colors hover:text-[#DB4444]"
                    >
                      {item.image && (
                        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded hover:bg-[#F5F5F5]">
                          <Image
                            src={item.image}
                            alt=""
                            width={56}
                            height={56}
                            className="h-full w-full object-contain"
                          />
                        </span>
                      )}
                      <span className="font-medium">{t(item.name)}</span>
                    </Link>
                  </div>

                  <div className="flex justify-between sm:block">
                    <span className="sm:hidden">{t("Price")}</span>
                    <span>{money(item.price)}</span>
                  </div>

                  <div className="flex justify-between sm:block">
                    <label htmlFor={`quantity-${item.id}`} className="sm:hidden">
                      {t("Quantity")}
                    </label>
                    <input
                      id={`quantity-${item.id}`}
                      type="number"
                      aria-label={t("Quantity of {name}", { name: t(item.name) })}
                      min="1"
                      step="1"
                      value={item.qty}
                      onChange={(event) => {
                        const quantity = Number(event.target.value);
                        if (Number.isInteger(quantity) && quantity > 0) {
                          setQuantity(item.id, quantity);
                        }
                      }}
                      className="h-11 w-[72px] rounded border border-black/40 px-3 text-center outline-none focus:border-black"
                    />
                  </div>

                  <div className="flex justify-between sm:block sm:text-right">
                    <span className="sm:hidden">{t("Subtotal")}</span>
                    <span>{money(item.price * item.qty)}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col justify-between gap-6 sm:flex-row">
              <form onSubmit={applyCoupon} className="flex flex-wrap items-start gap-4">
                <label htmlFor="coupon" className="sr-only">
                  {t("Coupon code")}
                </label>
                <input
                  id="coupon"
                  value={coupon}
                  onChange={(event) => setCoupon(event.target.value)}
                  placeholder={t("Coupon Code")}
                  className="h-14 w-full max-w-[300px] rounded border border-black px-6 outline-none focus:border-[#DB4444]"
                />
                <button
                  type="submit"
                  className="h-14 rounded bg-[#DB4444] px-8 font-medium text-white transition-colors hover:bg-[#c33a3a]"
                >
                  {t("Apply Coupon")}
                </button>
                {couponMessage && (
                  <p role="status" className="w-full text-sm text-black/60">
                    {t(couponMessage)}
                  </p>
                )}
              </form>

              <section
                aria-label={t("Cart Total")}
                className="w-full rounded border border-black px-6 py-8 sm:max-w-[470px]"
              >
                <h2 className="text-xl font-medium">{t("Cart Total")}</h2>
                <div className="mt-6 flex justify-between border-b border-black/30 pb-4">
                  <span>{t("Subtotal:")}</span>
                  <span>{money(subtotal)}</span>
                </div>
                <div className="flex justify-between border-b border-black/30 py-4">
                  <span>{t("Shipping:")}</span>
                  <span>{t("Free")}</span>
                </div>
                <div className="flex justify-between pt-4 font-medium">
                  <span>{t("Total:")}</span>
                  <span>{money(subtotal)}</span>
                </div>
                <Link
                  href="/checkout"
                  className="mx-auto mt-6 flex h-14 items-center justify-center rounded bg-[#DB4444] px-8 font-medium text-white transition-colors hover:bg-[#c33a3a]"
                >
                  {t("Proceed to checkout")}
                </Link>
              </section>
            </div>
          </div>
        ) : (
          <div className="py-16 text-center">
            <h2 className="text-2xl font-medium">{t("Your cart is empty")}</h2>
            <p className="mt-3 text-black/60">
              {t("Add products to your cart and they will appear here.")}
            </p>
            <Link
              href="/products"
              className="mt-8 inline-flex h-14 items-center justify-center rounded bg-[#DB4444] px-8 font-medium text-white transition-colors hover:bg-[#c33a3a]"
            >
              {t("Return to shop")}
            </Link>
          </div>
        )}
      </section>
    </main>
  );
}
