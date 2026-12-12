"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import promoBanner from "@/assets/PromoBanner.png";
import { useLanguage } from "@/components/LanguageProvider";

// Countdown starts from this duration every time the page loads/refreshes
const DURATION_MS = (5 * 24 * 60 * 60 + 23 * 60 * 60 + 59 * 60 + 35) * 1000;

function getTimeLeft(ms) {
  const diff = Math.max(0, ms);
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

const pad = (n) => String(n).padStart(2, "0");

function TimeCircle({ value, label, t }) {
  return (
    <div className="flex h-[62px] w-[62px] flex-col items-center justify-center rounded-full bg-white text-black">
      <span className="text-base font-semibold leading-none">{pad(value)}</span>
      <span className="mt-1 text-[11px] font-normal leading-none">{t(label)}</span>
    </div>
  );
}

export default function PromoBanner({ href = "/shop" }) {
  const { t } = useLanguage();
  const [time, setTime] = useState(getTimeLeft(DURATION_MS));

  useEffect(() => {
    // Fresh start on every page load / refresh
    const end = Date.now() + DURATION_MS;
    const tick = () => setTime(getTimeLeft(end - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  // Order matches the design: Hours, Days, Minutes, Seconds
  const items = [
    { label: "Hours", value: time.hours },
    { label: "Days", value: time.days },
    { label: "Minutes", value: time.minutes },
    { label: "Seconds", value: time.seconds },
  ];

  return (
    // The whole banner is one link, so clicking anywhere on it navigates
    <Link
      href={href}
      aria-label={t("Enhance your music experience - Buy now")}
      className="group relative mx-auto block min-h-[500px] w-full max-w-[1170px] overflow-hidden bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00FF66]"
    >
      <Image
        src={promoBanner}
        alt=""
        fill
        priority
        sizes="(max-width: 1170px) 100vw, 1170px"
        className="object-cover object-right"
      />

      {/* keeps text readable on small screens where it overlaps the speaker */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent md:hidden"
      />

      <div className="relative flex min-h-[500px] flex-col items-start justify-center px-6 py-12 md:px-14">
        <span className="text-base font-semibold text-[#00FF66]">
          {t("Categories")}
        </span>

        <h2 className="mt-8 text-4xl font-semibold leading-[1.2] tracking-wide text-white md:text-[48px]">
          {t("Enhance Your")}
          <br />
          {t("Music Experience")}
        </h2>

        <div className="mt-8 flex flex-wrap gap-4" role="timer">
          {items.map((item) => (
            <TimeCircle key={item.label} {...item} t={t} />
          ))}
        </div>

        {/* span, not a button/anchor: the parent Link handles the click */}
        <span className="mt-10 inline-flex h-14 items-center justify-center rounded bg-[#00FF66] px-12 text-base font-medium text-white transition group-hover:brightness-110">
          {t("Buy Now!")}
        </span>
      </div>
    </Link>
  );
}