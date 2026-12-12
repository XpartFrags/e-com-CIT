"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Poppins, Inter } from "next/font/google";

/* ---------- Images: add these files, or change the paths ---------- */
import heroImg from "@/assets/about-hero.png";
import tomImg from "@/assets/tom-cruise.png";
import emmaImg from "@/assets/emma-watson.png";
import willImg from "@/assets/will-smith.png";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500"], display: "swap" });
const inter = Inter({ subsets: ["latin"], weight: ["500", "600"], display: "swap" });

/* ---------- Breadcrumb: Home / About (built from the URL, slashes removed) ---------- */
function Breadcrumb() {
  const pathname = usePathname() || "/";
  const segments = pathname.split("/").filter(Boolean);

  const crumbs = [
    { label: "Home", href: "/" },
    ...segments.map((seg, i) => ({
      label: decodeURIComponent(seg).replace(/-/g, " ").replace(/^\w/, (c) => c.toUpperCase()),
      href: "/" + segments.slice(0, i + 1).join("/"),
    })),
  ];

  return (
    <nav aria-label="Breadcrumb" className="text-sm leading-[21px]">
      <ol className="flex items-center">
        {crumbs.map((crumb, i) => {
          const isLast = i === crumbs.length - 1;
          return (
            <li key={crumb.href} className="flex items-center">
              {isLast ? (
                <span aria-current="page" className="text-black">{crumb.label}</span>
              ) : (
                <>
                  <Link href={crumb.href} className="text-black/50 hover:text-black">{crumb.label}</Link>
                  <span className="mx-3 text-black/50" aria-hidden="true">/</span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/* ---------- Icons (inline SVG) ---------- */
function Svg({ size = 32, children }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

const icons = {
  store: (
    <Svg>
      <path d="M3 9l2-5h14l2 5" />
      <path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0" />
      <path d="M5 12v8h14v-8" />
      <path d="M10 20v-5h4v5" />
    </Svg>
  ),
  dollar: (
    <Svg>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 6v12M15 9.5c0-1-1.3-1.8-3-1.8s-3 .8-3 2 1.3 1.7 3 2 3 .8 3 2-1.3 2-3 2-3-.8-3-1.8" />
    </Svg>
  ),
  gift: (
    <Svg>
      <rect x="3" y="8" width="18" height="4" />
      <path d="M12 8v13M19 12v9H5v-9M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5" />
    </Svg>
  ),
  bag: (
    <Svg>
      <path d="M9 3h6l-1.5 3h-3zM8 8c-3 3-4 6-4 9a4 4 0 0 0 4 4h8a4 4 0 0 0 4-4c0-3-1-6-4-9z" />
      <path d="M12 12v6M14 13.5c-.5-.7-3.5-.7-3.5.8 0 1.700 3.500.7 3.500 2.300 0 1.400-3 1.500-3.500.7" />
    </Svg>
  ),
  truck: (
    <Svg>
      <path d="M2 6h11v10H2zM13 9h4l3 3v4h-7" />
      <circle cx="6" cy="18" r="2" />
      <circle cx="17" cy="18" r="2" />
    </Svg>
  ),
  headset: (
    <Svg>
      <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
      <rect x="3" y="14" width="4" height="6" rx="1" />
      <rect x="17" y="14" width="4" height="6" rx="1" />
    </Svg>
  ),
  shield: (
    <Svg>
      <path d="M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6z" />
      <path d="m8.500 12 2.500 2.500 4.500-5" />
    </Svg>
  ),
  twitter: (
    <Svg size={24}>
      <path d="M22 4s-.7 2.100-2 3.400c1.600 10-9.400 17.300-18 11.600 2.200.1 4.400-.6 6-2C3 15.500.5 9.600 3 5c2.200 2.600 5.600 4.100 9 4-.9-4.200 4-6.600 7-3.800 1.100 0 3-1.200 3-1.200z" />
    </Svg>
  ),
  instagram: (
    <Svg size={24}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.500" cy="6.500" r=".5" />
    </Svg>
  ),
};

/* ---------- Data ---------- */
const stats = [
  { icon: "store", value: "10.5k", label: "Sallers active our site" },
  { icon: "dollar", value: "33k", label: "Mopnthly Produduct Sale", active: true },
  { icon: "gift", value: "45.5k", label: "Customer active in our site" },
  { icon: "bag", value: "25k", label: "Anual gross sale in our site" },
];

const team = [
  { name: "Tom Cruise", role: "Founder & Chairman", img: tomImg },
  { name: "Emma Watson", role: "Managing Director", img: emmaImg },
  { name: "Will Smith", role: "Product Designer", img: willImg },
];

const services = [
  { icon: "truck", title: "FREE AND FAST DELIVERY", text: "Free delivery for all orders over $140" },
  { icon: "headset", title: "24/7 CUSTOMER SERVICE", text: "Friendly 24/7 customer support" },
  { icon: "shield", title: "MONEY BACK GUARANTEE", text: "We reurn money within 30 days" },
];

/* ---------- Small pieces ---------- */
function IconBadge({ name, active = false }) {
  return (
    <span className={`flex h-20 w-20 items-center justify-center rounded-full ${active ? "bg-white/30" : "bg-black/30"}`}>
      <span className={`flex h-[58px] w-[58px] items-center justify-center rounded-full ${active ? "bg-white text-black" : "bg-black text-white"}`}>
        {icons[name]}
      </span>
    </span>
  );
}

/* ---------- Page ---------- */
export default function About() {
  return (
    <main className={`${poppins.className} w-full overflow-x-hidden text-black`}>
      <div className="mx-auto max-w-[1170px] px-3 xl:px-0">
        <div className="pt-[80px]">
          <Breadcrumb />
        </div>

        {/* Our Story */}
        <section className="mt-[42px] flex flex-col items-center gap-10 lg:flex-row lg:gap-0">
          <div className="w-full lg:w-[525px] lg:shrink-0">
            <h1 className={`${inter.className} text-[54px] font-semibold leading-[64px] tracking-[0.06em]`}>
              Our Story
            </h1>
            <p className="mt-10 text-base leading-[26px]">
              Launced in 2015, Exclusive is South Asia’s premier online shopping makterplace with an active presense in
              Bangladesh. Supported by wide range of tailored marketing, data and service solutions, Exclusive has
              10,500 sallers and 300 brands and serves 3 millioons customers across the region.
            </p>
            <p className="mt-6 text-base leading-[26px]">
              Exclusive has more than 1 Million products to offer, growing at a very fast. Exclusive offers a diverse
              assotment in categories ranging from consumer.
            </p>
          </div>

          <div className="relative h-[609px] w-full overflow-hidden rounded-l-[4px] lg:ml-auto lg:mr-[-135px] lg:w-[705px]">
            <Image src={heroImg} alt="Two women holding shopping bags" fill priority className="object-cover" />
          </div>
        </section>

        {/* Stats */}
        <section className="mt-[140px] grid grid-cols-1 gap-[30px] sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div
              key={s.value}
              className={`flex h-[230px] flex-col items-center justify-center rounded-[4px] border text-center ${
                s.active
                  ? "border-[#DB4444] bg-[#DB4444] text-white shadow-[0px_2px_10px_rgba(0,0,0,0.25)]"
                  : "border-black/30 bg-white"
              }`}
            >
              <IconBadge name={s.icon} active={s.active} />
              <p className={`${inter.className} mt-6 text-[32px] font-semibold leading-[30px] tracking-[0.06em]`}>{s.value}</p>
              <p className="mt-3 text-base leading-6">{s.label}</p>
            </div>
          ))}
        </section>

        {/* Team */}
        <section className="mt-[140px] grid grid-cols-1 gap-[30px] md:grid-cols-3">
          {team.map((m) => (
            <article key={m.name}>
              <div className="relative h-[430px] w-full bg-[#F5F5F5]">
                <Image src={m.img} alt={m.name} fill className="object-contain object-bottom" />
              </div>
              <h3 className={`${inter.className} mt-8 text-[32px] font-medium leading-[30px] tracking-[0.06em]`}>{m.name}</h3>
              <p className="mt-3 text-base leading-6">{m.role}</p>
              <div className="mt-4 flex items-center gap-4">
                <a href="#" aria-label={`${m.name} on Twitter`}>{icons.twitter}</a>
                <a href="#" aria-label={`${m.name} on Instagram`}>{icons.instagram}</a>
                <a href="#" aria-label={`${m.name} on LinkedIn`} className="text-2xl leading-6">in</a>
              </div>
            </article>
          ))}
        </section>

        {/* Services */}
        <section className="mb-[70px] mt-[190px] grid grid-cols-1 justify-items-center gap-[88px] sm:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="flex flex-col items-center text-center">
              <IconBadge name={s.icon} />
              <h4 className="mt-6 text-xl font-semibold leading-7">{s.title}</h4>
              <p className="mt-2 text-sm leading-[21px]">{s.text}</p>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}