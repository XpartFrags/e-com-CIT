"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Inter } from "next/font/google";
import Breadcrumbs from "@/components/Breadcrumbs";
import { useLanguage } from "@/components/LanguageProvider";
// ↓↓↓ replace this with your own image ↓↓↓
import LoginImage from "@/assets/SignUP.jpg";

const inter = Inter({ subsets: ["latin"], weight: ["500", "600"] });

const inputClass =
  "w-full border-0 border-b border-black/50 bg-transparent pb-2 text-base text-black outline-none transition-colors placeholder:text-black/40 focus:border-black";

export default function LoginForm() {
  const { t } = useLanguage();
  const router = useRouter();
  const [form, setForm] = useState({ identifier: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [resetMessage, setResetMessage] = useState(false);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Something went wrong");
        return;
      }
      router.push("/user");
      router.refresh();
    } catch {
      setError("Could not connect. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-white pb-[140px] pt-[60px] text-black">
      <div className="mx-auto mb-8 max-w-[1170px] px-4">
        <Breadcrumbs />
      </div>
      <div className="grid w-full grid-cols-1 items-center xl:grid-cols-[805px_minmax(0,1fr)]">
        {/* Left image */}
        <div className="relative h-[320px] w-full overflow-hidden bg-[#CBE4E8] sm:h-[460px] xl:h-[781px] xl:rounded-r">
          <Image
            src={LoginImage}
            alt={t("Shopping cart, phone and shopping bags")}
            fill
            priority
            sizes="(min-width: 1024px) 805px, 100vw"
            className="object-cover"
          />
        </div>

        {/* Right form */}
        <div className="px-6 py-12 xl:py-0 xl:pl-[129px] xl:pr-8">
          <div className="mx-auto w-full max-w-[370px] xl:mx-0">
            <h1 className={`${inter.className} text-4xl font-medium tracking-wider text-black`}>
              {t("Log in to Exclusive")}
            </h1>
            <p className="mt-6 text-base">{t("Enter your details below")}</p>

            <form onSubmit={handleSubmit} className="mt-12 flex flex-col">
              <input
                type="text"
                name="identifier"
                value={form.identifier}
                onChange={handleChange}
                placeholder={t("Email or Phone Number")}
                aria-label={t("Email or Phone Number")}
                autoComplete="username"
                required
                className={inputClass}
              />
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder={t("Password")}
                aria-label={t("Password")}
                autoComplete="current-password"
                required
                className={`${inputClass} mt-10`}
              />

              {error && (
                <p role="alert" className="mt-4 text-sm text-[#DB4444]">
                  {t(error)}
                </p>
              )}

              <div className="mt-10 flex items-center justify-between">
                <button
                  type="submit"
                  disabled={loading}
                  className="h-14 w-[143px] rounded bg-[#DB4444] text-base font-medium text-white transition-colors hover:bg-[#c33a3a] disabled:opacity-60"
                >
                  {loading ? t("Logging in...") : t("Log In")}
                </button>
                <button
                  type="button"
                  onClick={() => setResetMessage(true)}
                  className="text-base text-[#DB4444] hover:underline"
                >
                  {t("Forget Password?")}
                </button>
              </div>
              {resetMessage && (
                <p
                  role="status"
                  className="mt-6 rounded border border-[#F1D48A] bg-[#FFF9E6] px-4 py-3 text-sm leading-6 text-[#5C4818]"
                >
                  {t("Password reset will be available once the site is connected to a server.")}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}