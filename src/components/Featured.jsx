"use client";

import Image from "next/image";
import Link from "next/link";
import { Inter } from "next/font/google";
import { useLanguage } from "@/components/LanguageProvider";
// ↓↓↓ replace these with your own images (each one is a full card background) ↓↓↓
import PlayStation from "@/assets/FeaturedImg-1.png";
import Women from "@/assets/FeaturedImg-2.png";
import Speakers from "@/assets/FeaturedImg-3.png";
import Perfume from "@/assets/FeaturedImg-4.png";

const inter = Inter({ subsets: ["latin"], weight: ["500", "600"] });

const CARDS = [
  {
    title: "PlayStation 5",
    text: "Black and White version of the PS5 coming out on sale.",
    image: PlayStation,
    href: "/products",
    // grid position + size of the card on desktop
    className: "lg:col-span-2 lg:row-span-2 min-h-[420px]",
    pad: "p-8",
    textWidth: "max-w-[242px]",
  },
  {
    title: "Women’s Collections",
    text: "Featured woman collections that give you another vibe.",
    image: Women,
    href: "/products",
    className: "lg:col-span-2 min-h-[285px]",
    pad: "p-6",
    textWidth: "max-w-[242px]",
  },
  {
    title: "Speakers",
    text: "Amazon wireless speakers",
    image: Speakers,
    href: "/products",
    className: "min-h-[285px]",
    pad: "p-6",
    textWidth: "max-w-[242px]",
  },
  {
    title: "Perfume",
    text: "GUCCI INTENSE OUD EDP",
    image: Perfume,
    href: "/products",
    className: "min-h-[285px]",
    pad: "p-6",
    textWidth: "max-w-[242px]",
  },
];

function FeaturedCard({ card }) {
  const { t } = useLanguage();
  const { title, text, image, href, className, pad, textWidth } = card;
  return (
    <article className={`relative flex items-end overflow-hidden rounded bg-black ${className}`}>
      <Image
        src={image}
        alt=""
        fill
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="object-cover"
      />
      <div className={`relative z-10 text-white ${pad}`}>
        <h3 className={`${inter.className} text-2xl font-semibold tracking-wider`}>{t(title)}</h3>
        <p className={`mt-4 text-sm leading-[21px] ${textWidth}`}>{t(text)}</p>
        <Link
          href={href}
          className="mt-4 inline-block border-b border-white/50 text-base font-medium leading-6 transition-colors hover:border-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          {t("Shop Now")}
        </Link>
      </div>
    </article>
  );
}

const SERVICES = [
  {
    title: "FREE AND FAST DELIVERY",
    text: "Free delivery for all orders over $140",
    icon: (
      <>
        <path d="M2 6h11v9H2z" />
        <path d="M13 9h4l3 3v3h-7" />
        <circle cx="6.5" cy="17.5" r="2" />
        <circle cx="16.5" cy="17.5" r="2" />
        <path d="M0 9h3M0 12h2" />
      </>
    ),
  },
  {
    title: "24/7 CUSTOMER SERVICE",
    text: "Friendly 24/7 customer support",
    icon: (
      <>
        <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
        <rect x="3" y="14" width="4" height="6" rx="2" />
        <rect x="17" y="14" width="4" height="6" rx="2" />
        <path d="M19 20c0 1.5-2 2-5 2" />
      </>
    ),
  },
  {
    title: "MONEY BACK GUARANTEE",
    text: "We reurn money within 30 days",
    icon: (
      <>
        <path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5l8-3z" />
        <path d="M8.5 12l2.5 2.5 4.5-5" />
      </>
    ),
  },
];

function Service({ title, text, icon }) {
  const { t } = useLanguage();
  return (
    <div className="flex flex-col items-center text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-black/30">
        <div className="flex h-[58px] w-[58px] items-center justify-center rounded-full bg-black">
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {icon}
          </svg>
        </div>
      </div>
      <h3 className="mt-6 text-xl font-semibold leading-[28px] text-black">{t(title)}</h3>
      <p className="mt-2 text-sm text-black">{t(text)}</p>
    </div>
  );
}

export default function Featured() {
  const { t } = useLanguage();
  return (
    <section className="bg-white pt-[165px] text-black">
      <div className="mx-auto max-w-[1170px] px-4 pb-[70px]">
        <div className="flex items-center gap-4">
          <span className="h-10 w-5 rounded bg-[#DB4444]" />
          <span className="text-base font-semibold text-[#DB4444]">{t("Featured")}</span>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-[30px] sm:grid-cols-2 lg:mt-32 lg:grid-cols-4">
          {CARDS.map((card) => (
            <FeaturedCard key={card.title} card={card} />
          ))}
        </div>

        <div className="mt-20 flex flex-col items-center justify-center gap-12 sm:flex-row sm:gap-[88px] lg:mt-[140px]">
          {SERVICES.map((s) => (
            <Service key={s.title} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}