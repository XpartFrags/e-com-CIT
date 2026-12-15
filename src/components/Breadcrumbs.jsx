"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { findProduct } from "@/data/product-catalog";
import { findProductCategory } from "@/data/product-categories";
import { useLanguage } from "@/components/LanguageProvider";

const LABELS = {
  about: "About",
  cart: "Cart",
  checkout: "Checkout",
  contact: "Contact",
  login: "Log In",
  products: "Products",
  settings: "My Account",
  signup: "Sign Up",
  user: "My Account",
};

function formatLabel(segment, index, segments, t) {
  if (segments[0] === "products" && index === 1) {
    return t(
      findProductCategory(segment)?.label ||
        findProduct(segment)?.name ||
        "Product",
    );
  }

  if (segments[0] === "products" && index === 2) {
    return t(
      findProductCategory(segments[1])?.subcategories.find(
          (subcategory) => subcategory.slug === segment,
        )?.label || "Category",
    );
  }

  return t(
    LABELS[segment] ||
      decodeURIComponent(segment)
        .replace(/-/g, " ")
        .replace(/^\w/, (character) => character.toUpperCase()),
  );
}

export default function Breadcrumbs({ className = "" }) {
  const { t } = useLanguage();
  const pathname = usePathname() || "/";
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length === 0) {
    return null;
  }

  const crumbs = [{ label: t("Home"), href: "/" }];

  segments.forEach((segment, index) => {
    if (segment === "checkout" && index === 0) {
      crumbs.push({ label: t("Cart"), href: "/cart" });
    }

    crumbs.push({
      label: formatLabel(segment, index, segments, t),
      href: `/${segments.slice(0, index + 1).join("/")}`,
    });
  });

  return (
    <nav
      aria-label={t("Breadcrumb")}
      className={`text-sm leading-[21px] text-black/50 ${className}`}
    >
      <ol className="flex flex-wrap items-center">
        {crumbs.map((crumb, index) => {
          const isCurrent = index === crumbs.length - 1;

          return (
            <li key={crumb.href} className="flex items-center">
              {isCurrent ? (
                <span aria-current="page" className="text-black">
                  {crumb.label}
                </span>
              ) : (
                <>
                  <Link href={crumb.href} className="hover:text-black">
                    {crumb.label}
                  </Link>
                  <span className="mx-3" aria-hidden="true">
                    /
                  </span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
