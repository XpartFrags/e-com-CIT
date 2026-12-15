"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Inter } from "next/font/google";
import Breadcrumbs from "@/components/Breadcrumbs";
import { useLanguage } from "@/components/LanguageProvider";
// ↓↓↓ replace this with your own image ↓↓↓
import SignUpImage from "@/assets/SignUP.jpg";

const inter = Inter({ subsets: ["latin"], weight: ["500", "600"] });

const inputClass =
  "w-full border-0 border-b border-black/50 bg-transparent pb-2 text-base text-black outline-none transition-colors placeholder:text-black/40 focus:border-black";

function GoogleIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M23.5 12.27c0-.85-.08-1.67-.22-2.45H12v4.64h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.27-2.09 3.57-5.17 3.57-8.81z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.96-1.07 7.94-2.91l-3.87-3c-1.07.72-2.45 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.27v3.09A12 12 0 0 0 12 24z" />
      <path fill="#FBBC05" d="M5.27 14.28A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.37-2.28V6.63H1.27A12 12 0 0 0 0 12c0 1.94.46 3.77 1.27 5.37l4-3.09z" />
      <path fill="#EA4335" d="M12 4.76c1.76 0 3.34.61 4.59 1.8l3.43-3.43C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.27 6.63l4 3.09C6.22 6.87 8.87 4.76 12 4.76z" />
    </svg>
  );
}

export default function SignUpForm() {
  const { t } = useLanguage();
  const router = useRouter();
  const [form, setForm] = useState({ name: "", identifier: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      // saves the user in data/users.json and logs this browser in
      const res = await fetch("/api/signup", {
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

  const handleGoogle = () => {
    // put your own Google sign-up code here
  };

  return (
    // 60px gap on top, 140px gap on bottom
    <section className="bg-white pb-[140px] pt-[60px] text-black">
      <div className="mx-auto mb-8 max-w-[1170px] px-4">
        <Breadcrumbs />
      </div>
      <div className="grid w-full grid-cols-1 items-center xl:grid-cols-[805px_minmax(0,1fr)]">
        {/* Left image */}
        <div className="relative h-[320px] w-full overflow-hidden bg-[#CBE4E8] sm:h-[460px] xl:h-[781px] xl:rounded-r">
          <Image
            src={SignUpImage}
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
              {t("Create an account")}
            </h1>
            <p className="mt-6 text-base">{t("Enter your details below")}</p>

            <form onSubmit={handleSubmit} className="mt-12 flex flex-col">
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder={t("Name")}
                aria-label={t("Name")}
                autoComplete="name"
                required
                className={inputClass}
              />
              <input
                type="text"
                name="identifier"
                value={form.identifier}
                onChange={handleChange}
                placeholder={t("Email or Phone Number")}
                aria-label={t("Email or Phone Number")}
                autoComplete="username"
                required
                className={`${inputClass} mt-10`}
              />
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder={t("Password")}
                aria-label={t("Password")}
                autoComplete="new-password"
                required
                className={`${inputClass} mt-10`}
              />

              {error && (
                <p role="alert" className="mt-4 text-sm text-[#DB4444]">
                  {t(error)}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="mt-10 h-14 w-full rounded bg-[#DB4444] text-base font-medium text-white transition-colors hover:bg-[#c33a3a] disabled:opacity-60"
              >
                {loading ? t("Creating...") : t("Create Account")}
              </button>

              <button
                type="button"
                onClick={handleGoogle}
                className="mt-4 flex h-14 w-full items-center justify-center gap-4 rounded border border-black/40 bg-white text-base text-black transition-colors hover:bg-gray-50"
              >
                <GoogleIcon />
                {t("Sign up with Google")}
              </button>
            </form>

            <p className="mt-8 flex items-center justify-center gap-4 text-base text-black/70">
              {t("Already have account?")}{" "}
              <Link
                href="/login"
                className="border-b border-black/50 pb-1 text-black transition-colors hover:border-black"
              > 
                {t("Log In")}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}