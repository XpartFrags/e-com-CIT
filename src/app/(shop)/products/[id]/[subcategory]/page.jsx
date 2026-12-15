import { notFound } from "next/navigation";
import ProductsPage from "@/components/ProductsPage";
import { PRODUCT_CATEGORIES, findProductCategory } from "@/data/product-categories";

export function generateStaticParams() {
  return PRODUCT_CATEGORIES.flatMap((category) =>
    category.subcategories.map((subcategory) => ({
      id: category.slug,
      subcategory: subcategory.slug,
    })),
  );
}

export default async function ProductSubcategoryPage({ params }) {
  const { id, subcategory: subcategorySlug } = await params;
  const category = findProductCategory(id);
  const subcategory = category?.subcategories.find(
    (item) => item.slug === subcategorySlug,
  );

  if (!category || !subcategory) {
    notFound();
  }

  return (
    <ProductsPage
      initialCategory={category}
      initialSubcategory={subcategory}
    />
  );
}
