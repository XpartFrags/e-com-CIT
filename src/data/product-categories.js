export const PRODUCT_CATEGORIES = [
  {
    slug: "womens-fashion",
    label: "Woman’s Fashion",
    productCategories: ["Fashion"],
    subcategories: [
      { slug: "coats", label: "Coats" },
      { slug: "bags", label: "Bags" },
    ],
  },
  {
    slug: "mens-fashion",
    label: "Men’s Fashion",
    productCategories: ["Fashion"],
    subcategories: [
      { slug: "coats", label: "Coats" },
      { slug: "bags", label: "Bags" },
    ],
  },
  {
    slug: "electronics",
    label: "Electronics",
    productCategories: ["Electronics"],
    subcategories: [],
  },
  {
    slug: "gaming",
    label: "Gaming",
    productCategories: ["Gaming"],
    subcategories: [],
  },
  {
    slug: "home-lifestyle",
    label: "Home & Lifestyle",
    productCategories: ["Home & Lifestyle"],
    subcategories: [],
  },
  {
    slug: "medicine",
    label: "Medicine",
    productCategories: ["Health & Beauty"],
    stockOut: true,
    subcategories: [],
  },
  {
    slug: "sports-outdoor",
    label: "Sports & Outdoor",
    productCategories: ["Gaming"],
    stockOut: true,
    subcategories: [],
  },
  {
    slug: "babys-toys",
    label: "Baby’s & Toys",
    productCategories: ["Gaming"],
    stockOut: true,
    subcategories: [],
  },
  {
    slug: "health-beauty",
    label: "Health & Beauty",
    productCategories: ["Health & Beauty"],
    stockOut: true,
    subcategories: [],
  },
];

export function findProductCategory(slug) {
  return PRODUCT_CATEGORIES.find((category) => category.slug === slug);
}
