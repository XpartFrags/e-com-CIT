import ProductsPage from '@/components/ProductsPage'
import React, { Suspense } from 'react'

const ProductsPageContent = async ({ searchParams }) => {
  const { search = "" } = await searchParams;
  return <ProductsPage initialSearch={typeof search === "string" ? search : ""} />;
}

const page = ({ searchParams }) => {
  return (
    <Suspense fallback={<main className="min-h-[558px] bg-white" role="status" aria-label="Loading products" />}>
      <ProductsPageContent searchParams={searchParams} />
    </Suspense>
  );
}

export default page