"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/lib/cart-temp";

const money = (amount) => `$${amount.toFixed(2).replace(/\.00$/, "")}`;

export default function CartPage() {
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
        <h1 className="sr-only">Shopping cart</h1>
        {items.length > 0 ? (
          <div className="space-y-10">
            <div className="space-y-8">
              <div className="grid grid-cols-[minmax(0,2fr)_0.8fr_1fr_0.8fr] items-center rounded bg-white px-6 py-6 shadow-[0_1px_13px_rgba(0,0,0,0.08)] max-sm:hidden">
                <span>Product</span>
                <span>Price</span>
                <span>Quantity</span>
                <span className="text-right">Subtotal</span>
              </div>

              {items.map((item) => (
                <div
                  key={item.id}
                  className="grid grid-cols-1 items-center gap-5 rounded bg-white px-6 py-6 shadow-[0_1px_13px_rgba(0,0,0,0.08)] sm:grid-cols-[minmax(0,2fr)_0.8fr_1fr_0.8fr]"
                >
                  <div className="flex items-center gap-4">
                    {item.image && (
                      <div className="relative flex h-14 w-14 shrink-0 items-center justify-center">
                        <button
                          type="button"
                          onClick={() => remove(item.id)}
                          aria-label={`Remove ${item.name} from cart`}
                          className="absolute -left-2 -top-2 z-10 flex h-4 w-4 items-center justify-center rounded-full bg-[#DB4444] text-xs leading-none text-white"
                        >
                          ×
                        </button>
                        <Image
                          src={item.image}
                          alt=""
                          width={56}
                          height={56}
                          className="h-full w-full object-contain"
                        />
                      </div>
                    )}
                    <span className="font-medium">{item.name}</span>
                  </div>

                  <div className="flex justify-between sm:block">
                    <span className="sm:hidden">Price</span>
                    <span>{money(item.price)}</span>
                  </div>

                  <div className="flex justify-between sm:block">
                    <label htmlFor={`quantity-${item.id}`} className="sm:hidden">
                      Quantity
                    </label>
                    <input
                      id={`quantity-${item.id}`}
                      type="number"
                      aria-label={`Quantity of ${item.name}`}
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
                    <span className="sm:hidden">Subtotal</span>
                    <span>{money(item.price * item.qty)}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col justify-between gap-6 sm:flex-row">
              <form onSubmit={applyCoupon} className="flex flex-wrap items-start gap-4">
                <label htmlFor="coupon" className="sr-only">
                  Coupon code
                </label>
                <input
                  id="coupon"
                  value={coupon}
                  onChange={(event) => setCoupon(event.target.value)}
                  placeholder="Coupon Code"
                  className="h-14 w-full max-w-[300px] rounded border border-black px-6 outline-none focus:border-[#DB4444]"
                />
                <button
                  type="submit"
                  className="h-14 rounded bg-[#DB4444] px-8 font-medium text-white transition-colors hover:bg-[#c33a3a]"
                >
                  Apply Coupon
                </button>
                {couponMessage && (
                  <p role="status" className="w-full text-sm text-black/60">
                    {couponMessage}
                  </p>
                )}
              </form>

              <section
                aria-label="Cart total"
                className="w-full rounded border border-black px-6 py-8 sm:max-w-[470px]"
              >
                <h2 className="text-xl font-medium">Cart Total</h2>
                <div className="mt-6 flex justify-between border-b border-black/30 pb-4">
                  <span>Subtotal:</span>
                  <span>{money(subtotal)}</span>
                </div>
                <div className="flex justify-between border-b border-black/30 py-4">
                  <span>Shipping:</span>
                  <span>Free</span>
                </div>
                <div className="flex justify-between pt-4 font-medium">
                  <span>Total:</span>
                  <span>{money(subtotal)}</span>
                </div>
                <Link
                  href="/checkout"
                  className="mx-auto mt-6 flex h-14 items-center justify-center rounded bg-[#DB4444] px-8 font-medium text-white transition-colors hover:bg-[#c33a3a]"
                >
                  Proceed to checkout
                </Link>
              </section>
            </div>
          </div>
        ) : (
          <div className="py-16 text-center">
            <h2 className="text-2xl font-medium">Your cart is empty</h2>
            <p className="mt-3 text-black/60">
              Add products to your cart and they will appear here.
            </p>
            <Link
              href="/products"
              className="mt-8 inline-flex h-14 items-center justify-center rounded bg-[#DB4444] px-8 font-medium text-white transition-colors hover:bg-[#c33a3a]"
            >
              Return to shop
            </Link>
          </div>
        )}
      </section>
    </main>
  );
}
