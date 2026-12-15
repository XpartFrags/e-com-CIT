import FlashSales1 from "@/assets/FlashSales-1.png";
import FlashSales2 from "@/assets/FlashSales-2.png";
import FlashSales3 from "@/assets/FlashSales-3.png";
import FlashSales4 from "@/assets/FlashSales-4.png";
import BestSell1 from "@/assets/BestSell-1.png";
import BestSell2 from "@/assets/BestSell-2.png";
import BestSell3 from "@/assets/BestSell-3.png";
import BestSell4 from "@/assets/BestSell-4.png";
import Explore1 from "@/assets/OurProduct-1.png";
import Explore2 from "@/assets/OurProduct-2.png";
import Explore3 from "@/assets/OurProduct-3.png";
import Explore4 from "@/assets/OurProduct-4.png";
import gamepadMain from "@/assets/gamepad-main.png";
import gamepadCharging from "@/assets/gamepad-charging.png";
import gamepadSide from "@/assets/gamepad-side.png";
import gamepadAngle from "@/assets/gamepad-angle.png";
import gamepadBack from "@/assets/gamepad-back.png";

const makeProduct = (product) => ({
  ...product,
  description:
    product.description ||
    `${product.name} is a quality ${product.category.toLowerCase()} product selected for everyday use.`,
});

export const FLASH_SALE_PRODUCTS = [
  makeProduct({
    id: 1,
    name: "HAVIT HV-G92 Gamepad",
    image: FlashSales1,
    gallery: [gamepadMain, gamepadCharging, gamepadSide, gamepadAngle, gamepadBack],
    width: 190,
    height: 180,
    discount: 40,
    price: 120,
    oldPrice: 160,
    rating: 5,
    reviews: 88,
    category: "Gaming",
  }),
  makeProduct({ id: 2, name: "AK-900 Wired Keyboard", image: FlashSales2, width: 190, height: 101, discount: 35, price: 960, oldPrice: 1160, rating: 4, reviews: 75, category: "Electronics" }),
  makeProduct({ id: 3, name: "IPS LCD Gaming Monitor", image: FlashSales3, width: 170, height: 129, discount: 30, price: 370, oldPrice: 400, rating: 5, reviews: 99, category: "Electronics" }),
  makeProduct({ id: 4, name: "S-Series Comfort Chair", image: FlashSales4, width: 107, height: 180, discount: 25, price: 375, oldPrice: 400, rating: 4.5, reviews: 99, category: "Home & Lifestyle" }),
];

export const BEST_SELLER_PRODUCTS = [
  makeProduct({ id: 5, name: "The north coat", image: BestSell1, width: 140, height: 146, price: 260, oldPrice: 360, rating: 5, reviews: 65, category: "Fashion", subcategory: "coats" }),
  makeProduct({ id: 6, name: "Gucci duffle bag", image: BestSell2, width: 180, height: 130, price: 960, oldPrice: 1160, rating: 4.5, reviews: 65, category: "Fashion", subcategory: "bags" }),
  makeProduct({ id: 7, name: "RGB liquid CPU Cooler", image: BestSell3, width: 200, height: 100, price: 160, oldPrice: 170, rating: 4.5, reviews: 65, category: "Electronics" }),
  makeProduct({ id: 8, name: "Small BookSelf", image: BestSell4, width: 135, height: 180, price: 360, rating: 5, reviews: 65, category: "Home & Lifestyle" }),
];

export const EXPLORE_PRODUCTS = [
  makeProduct({ id: 9, name: "Breed Dry Dog Food", image: Explore1, width: 115, height: 180, price: 100, rating: 3, reviews: 35, category: "Groceries & Pets" }),
  makeProduct({ id: 10, name: "CANON EOS DSLR Camera", image: Explore2, width: 140, height: 140, price: 360, rating: 4, reviews: 95, category: "Electronics" }),
  makeProduct({ id: 11, name: "ASUS FHD Gaming Laptop", image: Explore3, width: 170, height: 190, price: 700, rating: 5, reviews: 325, category: "Electronics" }),
  makeProduct({ id: 12, name: "Curology Product Set", image: Explore4, width: 170, height: 130, price: 500, rating: 4, reviews: 145, category: "Health & Beauty" }),
  makeProduct({ id: 13, name: "Breed Dry Dog Food", image: Explore1, width: 115, height: 180, price: 100, rating: 3, reviews: 35, category: "Groceries & Pets" }),
  makeProduct({ id: 14, name: "CANON EOS DSLR Camera", image: Explore2, width: 140, height: 140, price: 360, rating: 4, reviews: 95, category: "Electronics" }),
  makeProduct({ id: 15, name: "ASUS FHD Gaming Laptop", image: Explore3, width: 170, height: 190, price: 700, rating: 5, reviews: 325, category: "Electronics" }),
  makeProduct({ id: 16, name: "Curology Product Set", image: Explore4, width: 170, height: 130, price: 500, rating: 4, reviews: 145, category: "Health & Beauty" }),
];

const SHOP_PAGE_PRODUCTS = [
  [
    makeProduct({ name: "AK-900 Wired Keyboard", image: FlashSales2, width: 190, height: 101, discount: 35, price: 960, oldPrice: 1160, rating: 4, reviews: 75, category: "Electronics" }),
    makeProduct({ name: "IPS LCD Gaming Monitor", image: FlashSales3, width: 170, height: 129, discount: 30, price: 370, oldPrice: 400, rating: 5, reviews: 99, category: "Electronics" }),
    makeProduct({ name: "RGB liquid CPU Cooler", image: BestSell3, width: 200, height: 100, price: 160, oldPrice: 170, rating: 4.5, reviews: 65, category: "Electronics" }),
  ],
  [
    makeProduct({ name: "The north coat", image: BestSell1, width: 140, height: 146, discount: 35, price: 260, oldPrice: 360, rating: 5, reviews: 65, category: "Fashion", subcategory: "coats" }),
    makeProduct({ name: "Gucci duffle bag", image: BestSell2, width: 180, height: 130, discount: 30, price: 960, oldPrice: 1160, rating: 4.5, reviews: 65, category: "Fashion", subcategory: "bags" }),
    makeProduct({ name: "The north coat", image: BestSell1, width: 140, height: 146, price: 260, oldPrice: 360, rating: 5, reviews: 65, category: "Fashion", subcategory: "coats" }),
  ],
  [
    makeProduct({ name: "Breed Dry Dog Food", image: Explore1, width: 115, height: 180, discount: 35, price: 100, rating: 3, reviews: 35, category: "Groceries & Pets" }),
    makeProduct({ name: "CANON EOS DSLR Camera", image: Explore2, width: 140, height: 140, discount: 30, price: 360, oldPrice: 400, rating: 4, reviews: 95, category: "Electronics" }),
    makeProduct({ name: "ASUS FHD Gaming Laptop", image: Explore3, width: 170, height: 190, price: 700, rating: 5, reviews: 325, category: "Electronics" }),
    makeProduct({ name: "Curology Product Set", image: Explore4, width: 170, height: 130, price: 500, rating: 4, reviews: 145, category: "Health & Beauty" }),
  ],
];

export const SHOP_PRODUCTS = SHOP_PAGE_PRODUCTS.flatMap((pageProducts, pageIndex) =>
  Array.from({ length: 9 }, (_, index) => ({
    ...pageProducts[index % pageProducts.length],
    id: 100 + pageIndex * 9 + index,
  })),
);

export const ALL_PRODUCTS = [
  ...FLASH_SALE_PRODUCTS,
  ...BEST_SELLER_PRODUCTS,
  ...EXPLORE_PRODUCTS,
  ...SHOP_PRODUCTS,
];

export const UNIQUE_PRODUCTS = Array.from(
  new Map(
    ALL_PRODUCTS.map((product) => [
      `${product.category}:${product.subcategory || ""}:${product.name}`,
      product,
    ]),
  ).values(),
);

export const RELATED_PRODUCTS = SHOP_PRODUCTS.slice(0, 4);

export function findProduct(id) {
  return ALL_PRODUCTS.find((product) => String(product.id) === id);
}
