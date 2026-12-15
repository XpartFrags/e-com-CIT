"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useLanguage } from "@/components/LanguageProvider";
import { UNIQUE_PRODUCTS } from "@/data/product-catalog";

export default function ProductSearch({ className = "", formClassName = "" }) {
  const { t } = useLanguage();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  const normalizedQuery = query.trim().toLowerCase();
  const matches = normalizedQuery
    ? UNIQUE_PRODUCTS.filter((product) =>
        t(product.name).toLowerCase().includes(normalizedQuery),
      ).slice(0, 6)
    : [];

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const submitSearch = (event) => {
    event.preventDefault();
    const value = query.trim();
    if (!value) return;
    setOpen(false);
    router.push(`/products?search=${encodeURIComponent(value)}`);
  };

  const selectProduct = (id) => {
    setOpen(false);
    setQuery("");
    router.push(`/products/${id}`);
  };

  return (
    <div ref={ref} className={`relative ${className}`}>
      <form
        onSubmit={submitSearch}
        role="search"
        className={formClassName}
      >
        <input
          type="search"
          role="combobox"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          placeholder={t("What are you looking for?")}
          aria-label={t("Search products")}
          aria-expanded={open && matches.length > 0}
          aria-controls="product-search-results"
          aria-autocomplete="list"
          className="h-full min-w-0 flex-1 bg-transparent text-xs text-black outline-none placeholder:text-black/50"
        />
        <button type="submit" aria-label={t("Search")} className="flex h-6 w-6 shrink-0 items-center justify-center">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
        </button>
      </form>

      {open && normalizedQuery && (
        <div
          id="product-search-results"
          role="listbox"
          aria-label={t("Search results")}
          className="absolute right-0 top-full z-50 mt-2 w-[300px] overflow-hidden rounded border border-black/10 bg-white shadow-[0_8px_24px_rgba(0,0,0,0.14)]"
        >
          {matches.length > 0 ? (
            matches.map((product) => (
              <button
                key={product.id}
                type="button"
                role="option"
                aria-selected="false"
                onClick={() => selectProduct(product.id)}
                className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-[#F5F5F5]"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded bg-[#F5F5F5]">
                  <Image src={product.image} alt="" width={40} height={40} className="h-10 w-10 object-contain" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium text-black">{t(product.name)}</span>
                  <span className="mt-1 block text-xs text-[#DB4444]">${product.price}</span>
                </span>
              </button>
            ))
          ) : (
            <p className="px-4 py-3 text-sm text-black/50">{t("No products found")}</p>
          )}
        </div>
      )}
    </div>
  );
}
