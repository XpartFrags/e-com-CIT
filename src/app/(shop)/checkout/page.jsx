"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/lib/cart-temp";

const money = (amount) => `$${amount.toFixed(2).replace(/\.00$/, "")}`;
const inputClass =
  "h-[50px] w-full rounded bg-[#F5F5F5] px-4 text-base text-black outline-none placeholder:text-black/50 focus:ring-2 focus:ring-[#DB4444]/40";

export default function CheckoutPage() {
  const { items } = useCart();
  const [paymentMethod, setPaymentMethod] = useState("bank");
  const [coupon, setCoupon] = useState("");
  const [couponMessage, setCouponMessage] = useState("");
  const [orderMessage, setOrderMessage] = useState("");
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleCoupon = (event) => {
    event.preventDefault();
    setCouponMessage(
      coupon.trim()
        ? "Coupon codes are not available yet."
        : "Enter a coupon code first.",
    );
  };

  const handlePlaceOrder = (event) => {
    event.preventDefault();
    setOrderMessage(
      "Order placement is not connected yet. Your cart has not been changed.",
    );
  };

  return (
    <main className="w-full flex-1 bg-white text-black">
      <section className="mx-auto max-w-[1170px] px-4 pb-20 pt-16">
        <nav aria-label="Breadcrumb" className="mb-16 text-sm text-black/50">
          <Link href="/" className="hover:text-black">
            Home
          </Link>
          <span className="mx-3" aria-hidden="true">
            /
          </span>
          <Link href="/cart" className="hover:text-black">
            Cart
          </Link>
          <span className="mx-3" aria-hidden="true">
            /
          </span>
          <span aria-current="page" className="text-black">
            Checkout
          </span>
        </nav>

        {items.length > 0 ? (
          <>
            <h1 className="text-3xl font-medium tracking-wide">Billing Details</h1>

            <div className="mt-12 grid grid-cols-1 gap-16 lg:grid-cols-[minmax(0,470px)_minmax(0,1fr)] lg:gap-28">
              <form
                id="checkout-form"
                onSubmit={handlePlaceOrder}
                className="flex flex-col gap-8"
              >
                <label className="flex flex-col gap-2 text-sm text-black/60">
                  First Name <span className="text-[#DB4444]">*</span>
                  <input
                    name="firstName"
                    autoComplete="given-name"
                    required
                    className={inputClass}
                  />
                </label>

                <label className="flex flex-col gap-2 text-sm text-black/60">
                  Company Name
                  <input
                    name="company"
                    autoComplete="organization"
                    className={inputClass}
                  />
                </label>

                <label className="flex flex-col gap-2 text-sm text-black/60">
                  Street Address <span className="text-[#DB4444]">*</span>
                  <input
                    name="address"
                    autoComplete="street-address"
                    required
                    className={inputClass}
                  />
                </label>

                <label className="flex flex-col gap-2 text-sm text-black/60">
                  Apartment, floor, etc. (optional)
                  <input
                    name="apartment"
                    autoComplete="address-line2"
                    className={inputClass}
                  />
                </label>

                <label className="flex flex-col gap-2 text-sm text-black/60">
                  Town / City <span className="text-[#DB4444]">*</span>
                  <input
                    name="city"
                    autoComplete="address-level2"
                    required
                    className={inputClass}
                  />
                </label>

                <label className="flex flex-col gap-2 text-sm text-black/60">
                  Phone Number <span className="text-[#DB4444]">*</span>
                  <input
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    className={inputClass}
                  />
                </label>

                <label className="flex flex-col gap-2 text-sm text-black/60">
                  Email Address <span className="text-[#DB4444]">*</span>
                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    className={inputClass}
                  />
                </label>

                <label className="flex items-center gap-3 text-sm text-black">
                  <input
                    name="saveInfo"
                    type="checkbox"
                    className="h-5 w-5 accent-[#DB4444]"
                  />
                  Save this information for faster check-out next time
                </label>
              </form>

              <section aria-label="Your order" className="w-full max-w-[500px]">
                <ul className="space-y-6">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between gap-5"
                    >
                      <div className="flex min-w-0 items-center gap-5">
                        {item.image && (
                          <Image
                            src={item.image}
                            alt=""
                            width={54}
                            height={54}
                            className="h-[54px] w-[54px] shrink-0 object-contain"
                          />
                        )}
                        <span className="truncate">{item.name}</span>
                        {item.qty > 1 && (
                          <span className="shrink-0 text-sm text-black/50">
                            × {item.qty}
                          </span>
                        )}
                      </div>
                      <span className="shrink-0">
                        {money(item.price * item.qty)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 space-y-4">
                  <div className="flex justify-between border-b border-black/30 pb-4">
                    <span>Subtotal:</span>
                    <span>{money(subtotal)}</span>
                  </div>
                  <div className="flex justify-between border-b border-black/30 pb-4">
                    <span>Shipping:</span>
                    <span>Free</span>
                  </div>
                  <div className="flex justify-between font-medium">
                    <span>Total:</span>
                    <span>{money(subtotal)}</span>
                  </div>
                </div>

                <fieldset className="mt-8 space-y-5">
                  <legend className="sr-only">Payment method</legend>
                  <label className="flex cursor-pointer items-center justify-between gap-4">
                    <span className="flex items-center gap-3">
                      <input
                        form="checkout-form"
                        type="radio"
                        name="paymentMethod"
                        value="bank"
                        checked={paymentMethod === "bank"}
                        onChange={() => setPaymentMethod("bank")}
                        className="h-4 w-4 accent-black"
                      />
                      Bank
                    </span>
                    <span className="flex items-center gap-2" aria-label="Card payments">
                      <span className="rounded bg-[#1A1F71] px-2 py-1 text-xs font-bold text-white">
                        VISA
                      </span>
                      <span className="flex h-6 w-9 items-center justify-center rounded bg-white">
                        <span className="h-4 w-4 rounded-full bg-[#EB001B]" />
                        <span className="-ml-2 h-4 w-4 rounded-full bg-[#F79E1B]/90" />
                      </span>
                    </span>
                  </label>

                  <label className="flex cursor-pointer items-center gap-3">
                    <input
                      form="checkout-form"
                      type="radio"
                      name="paymentMethod"
                      value="cash"
                      checked={paymentMethod === "cash"}
                      onChange={() => setPaymentMethod("cash")}
                      className="h-4 w-4 accent-black"
                    />
                    Cash on delivery
                  </label>
                </fieldset>

                <form onSubmit={handleCoupon} className="mt-8 flex gap-4">
                  <label htmlFor="checkout-coupon" className="sr-only">
                    Coupon code
                  </label>
                  <input
                    id="checkout-coupon"
                    value={coupon}
                    onChange={(event) => setCoupon(event.target.value)}
                    placeholder="Coupon Code"
                    className="h-14 min-w-0 flex-1 rounded border border-black px-5 outline-none focus:border-[#DB4444]"
                  />
                  <button
                    type="submit"
                    className="h-14 shrink-0 rounded bg-[#DB4444] px-6 font-medium text-white transition-colors hover:bg-[#c33a3a]"
                  >
                    Apply Coupon
                  </button>
                </form>
                {couponMessage && (
                  <p role="status" className="mt-2 text-sm text-black/60">
                    {couponMessage}
                  </p>
                )}

                <button
                  type="submit"
                  form="checkout-form"
                  className="mt-6 h-14 min-w-[150px] rounded bg-[#DB4444] px-8 font-medium text-white transition-colors hover:bg-[#c33a3a]"
                >
                  Place Order
                </button>
                {orderMessage && (
                  <p role="status" className="mt-4 text-sm text-black/60">
                    {orderMessage}
                  </p>
                )}
              </section>
            </div>
          </>
        ) : (
          <div className="py-16 text-center">
            <h1 className="text-2xl font-medium">Your cart is empty</h1>
            <p className="mt-3 text-black/60">
              Add products before proceeding to checkout.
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
