import Image from "next/image";
import Link from "next/link";
import HeroImage from "@/assets/Hero.png";

const CATEGORIES = [
  { label: "Woman’s Fashion", href: "/category/womens-fashion", hasSub: true },
  { label: "Men’s Fashion", href: "/category/mens-fashion", hasSub: true },
  { label: "Electronics", href: "/category/electronics" },
  { label: "Home & Lifestyle", href: "/category/home-lifestyle" },
  { label: "Medicine", href: "/category/medicine" },
  { label: "Sports & Outdoor", href: "/category/sports-outdoor" },
  { label: "Baby’s & Toys", href: "/category/babys-toys" },
  { label: "Groceries & Pets", href: "/category/groceries-pets" },
  { label: "Health & Beauty", href: "/category/health-beauty" },
];

export default function Hero() {
  return (
    <section className="mx-auto flex max-w-[1170px] flex-col px-4 md:flex-row">
      {/* Category sidebar */}
      <aside className="hidden w-[217px] shrink-0 border-r border-black/30 pt-10 md:block">
        <ul className="space-y-4">
          {CATEGORIES.map(({ label, href, hasSub }) => (
            <li key={label}>
              <Link
                href={href}
                className="flex items-center justify-between pr-6 text-base text-black hover:underline"
              >
                {label}
                {hasSub && (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m9 6 6 6-6 6" />
                  </svg>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </aside>

      {/* Banner */}
      <div className="mt-6 flex-1 md:ml-11 md:mt-10">
        <div className="relative flex min-h-[344px] items-center overflow-hidden bg-black text-white">
          {/* Text */}
          <Link href="/products" >
            <Image src={HeroImage} alt="iPhone 14 Pro" />
          </Link>
        </div>
      </div>
    </section>
  );
}