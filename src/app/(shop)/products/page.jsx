import ProductsPage from '@/components/ProductsPage'
import React from 'react'

const page = async ({ searchParams }) => {
  const { search = "" } = await searchParams;
  return (
    <>
    <ProductsPage initialSearch={typeof search === "string" ? search : ""} />
    </>
  )
}

export default page