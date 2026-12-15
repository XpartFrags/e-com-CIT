import { Suspense } from "react";
import { notFound } from "next/navigation";
import ProductDetail from "@/components/ProductDetail";
import ProductsPage from "@/components/ProductsPage";
import { findProduct } from "@/data/product-catalog";
import { findProductCategory } from "@/data/product-categories";

async function ProductPageContent({ params }) {
  const { id } = await params;
  const category = findProductCategory(id);
  if (category) {
    return <ProductsPage initialCategory={category} />;
  }

  const product = findProduct(id);

  if (!product) {
    notFound();
  }

  return <ProductDetail product={product} />;
}

export default function ProductPage({ params }) {
  return (
    <Suspense
      fallback={
        <main className="mx-auto min-h-[558px] w-full max-w-[1170px] px-4 py-16">
          <p role="status">Loading product…</p>
        </main>
      }
    >
      <ProductPageContent params={params} />
    </Suspense>
  );
}
