"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

/* ---------- Breadcrumb: Home / Contact (built from the URL, slashes removed) ---------- */
function Breadcrumb() {
  const pathname = usePathname() || "/";

  // "/contact" -> ["contact"]  (the "/" characters are stripped out)
  const segments = pathname.split("/").filter(Boolean);

  const crumbs = [
    { label: "Home", href: "/" },
    ...segments.map((seg, i) => ({
      label: decodeURIComponent(seg)
        .replace(/-/g, " ")
        .replace(/^\w/, (c) => c.toUpperCase()),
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
                <span aria-current="page" className="text-black">
                  {crumb.label}
                </span>
              ) : (
                <>
                  <Link href={crumb.href} className="text-black/50 hover:text-black">
                    {crumb.label}
                  </Link>
                  <span className="mx-3 text-black/50" aria-hidden="true">
                    /
                  </span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/* ---------- Icons ---------- */
function PhoneIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="1" />
      <path d="m2 5 10 8 10-8" />
    </svg>
  );
}

/* ---------- Page ---------- */
const inputClass =
  "h-[50px] w-full rounded bg-[#F5F5F5] px-4 text-base text-black outline-none placeholder:text-black/50 focus:ring-2 focus:ring-[#DB4444]/40";

function Field({ name, type = "text", placeholder }) {
  return (
    <div className="relative">
      <input
        name={name}
        type={type}
        required
        placeholder=" "
        aria-label={placeholder}
        className={`peer ${inputClass} placeholder-transparent`}
      />
      {/* Placeholder with red asterisk, hidden once the user types */}
      <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-base text-black/50 peer-[:not(:placeholder-shown)]:hidden">
        {placeholder} <span className="text-[#DB4444]/70">*</span>
      </span>
    </div>
  );
}

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    console.log(data); // TODO: send to your API route
    setSent(true);
    e.currentTarget.reset();
  };

  return (
    <main className={`${poppins.className} mx-auto w-full max-w-[1170px] px-3 text-black xl:px-0`}>
      <div className="min-h-[558px]">
        <div className="pt-0">
          <Breadcrumb />
        </div>

        <div className="mt-[76px] flex flex-col gap-[30px] lg:flex-row">
          {/* Left card */}
          <aside className="w-full shrink-0 rounded bg-white px-[35px] py-10 shadow-[0px_1px_13px_rgba(0,0,0,0.08)] lg:h-[458px] lg:w-[340px]">
            <div className="flex items-center gap-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#DB4444]">
                <PhoneIcon />
              </span>
              <h2 className="text-base font-medium">Call To Us</h2>
            </div>
            <p className="mt-6 text-sm leading-[21px]">We are available 24/7, 7 days a week.</p>
            <p className="mt-4 text-sm leading-[21px]">Phone: +8801611112222</p>

            <hr className="my-8 border-t border-black/60" />

            <div className="flex items-center gap-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#DB4444]">
                <MailIcon />
              </span>
              <h2 className="text-base font-medium">Write To US</h2>
            </div>
            <p className="mt-6 text-sm leading-[21px]">
              Fill out our form and we will contact you within 24 hours.
            </p>
            <p className="mt-4 text-sm leading-[21px]">Emails: customer@exclusive.com</p>
            <p className="mt-4 text-sm leading-[21px]">Emails: support@exclusive.com</p>
          </aside>

          {/* Right card */}
          <form
            onSubmit={handleSubmit}
            className="w-full rounded bg-white px-[31px] py-10 shadow-[0px_1px_13px_rgba(0,0,0,0.08)] lg:h-[458px] lg:w-[800px]"
          >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <Field name="name" placeholder="Your Name" />
              <Field name="email" type="email" placeholder="Your Email" />
              <Field name="phone" type="tel" placeholder="Your Phone" />
            </div>

            <textarea
              name="message"
              placeholder="Your Massage"
              aria-label="Your Massage"
              required
              className="mt-8 h-[207px] w-full resize-none rounded bg-[#F5F5F5] p-4 text-base text-black outline-none placeholder:text-black/50 focus:ring-2 focus:ring-[#DB4444]/40"
            />

            <div className="mt-8 flex items-center justify-end gap-4">
              {sent && (
                <span role="status" className="text-sm text-black/60">
                  Message sent. We will contact you within 24 hours.
                </span>
              )}
              <button
                type="submit"
                className="h-14 w-[215px] rounded bg-[#DB4444] text-base font-medium text-white transition-colors hover:bg-[#c23a3a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DB4444] focus-visible:ring-offset-2"
              >
                Send Massage
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}