"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Empty until the logged-in user's data is loaded from /api/me
const INITIAL_PROFILE = {
  firstName: "",
  lastName: "",
  email: "",
  address: "",
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
};

// Sidebar groups. Change the paths to match your routes.
const SIDEBAR = [
  {
    title: "Manage My Account",
    links: [
      { label: "My Profile", href: "/settings" },
      { label: "Address Book", href: "/settings/address" },
      { label: "My Payment Options", href: "/settings/payment" },
    ],
  },
  {
    title: "My Orders",
    links: [
      { label: "My Returns", href: "/returns" },
      { label: "My Cancellations", href: "/cancellations" },
    ],
  },
  { title: "My WishList", href: "/wishlist", links: [] },
];

const labelClass = "mb-2 block text-base font-medium text-black";
const inputClass =
  "h-[50px] w-full rounded bg-[#F5F5F5] px-4 text-base text-black/80 outline-none transition-shadow placeholder:text-black/50 focus:ring-1 focus:ring-black/30";

function Field({ label, name, value, onChange, type = "text", placeholder, autoComplete }) {
  return (
    <div>
      {label && (
        <label htmlFor={name} className={labelClass}>
          {label}
        </label>
      )}
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-label={label ? undefined : placeholder}
        className={inputClass}
      />
    </div>
  );
}

export default function Settings() {
  const pathname = usePathname();
  const [initial, setInitial] = useState(INITIAL_PROFILE);
  const [form, setForm] = useState(INITIAL_PROFILE);
  const [userName, setUserName] = useState("");
  const [message, setMessage] = useState({ type: "", text: "" });
  const [saving, setSaving] = useState(false);

  // who is logged in on this browser? (from the cookie, via /api/me)
  useEffect(() => {
    fetch("/api/me")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        const user = data?.user;
        if (!user) return;
        const [firstName, ...rest] = user.name.split(" ");
        const profile = {
          ...INITIAL_PROFILE,
          firstName,
          lastName: rest.join(" "),
          email: user.email,
          address: user.address,
        };
        setUserName(user.name);
        setInitial(profile);
        setForm(profile);
      })
      .catch(() => {});
  }, []);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: "", text: "" });
    setSaving(true);
    try {
      const res = await fetch("/api/me", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setMessage({ type: "error", text: data.error || "Something went wrong" });
        return;
      }
      const user = data.user;
      const [firstName, ...rest] = user.name.split(" ");
      const profile = {
        ...INITIAL_PROFILE,
        firstName,
        lastName: rest.join(" "),
        email: user.email,
        address: user.address,
      };
      setUserName(user.name);
      setInitial(profile);
      setForm(profile); // also clears the password boxes
      setMessage({ type: "success", text: "Your changes were saved" });
    } catch {
      setMessage({ type: "error", text: "Could not connect. Try again." });
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setForm(initial);
    setMessage({ type: "", text: "" });
  };

  return (
    <section className="bg-white pb-[140px] pt-20 text-black">
      <div className="mx-auto max-w-[1170px] px-4">
        {/* breadcrumb + welcome */}
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm">
          <nav aria-label="Breadcrumb" className="flex items-center gap-3">
            <Link href="/" className="text-black/50 transition-colors hover:text-black">
              Home
            </Link>
            <span className="text-black/50" aria-hidden="true">
              /
            </span>
            <span aria-current="page">My Account</span>
          </nav>
          <p>
            Welcome!{" "}
            <span className="text-[#DB4444]">{userName}</span>
          </p>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_870px] lg:gap-0">
          {/* sidebar */}
          <aside aria-label="Account menu" className="flex flex-col gap-6">
            {SIDEBAR.map((group) => (
              <div key={group.title}>
                {group.href ? (
                  <Link href={group.href} className="text-base font-medium text-black">
                    {group.title}
                  </Link>
                ) : (
                  <h2 className="text-base font-medium text-black">{group.title}</h2>
                )}
                {group.links.length > 0 && (
                  <ul className="ml-9 mt-4 flex flex-col gap-2">
                    {group.links.map(({ label, href }) => {
                      const active = pathname === href;
                      return (
                        <li key={href}>
                          <Link
                            href={href}
                            aria-current={active ? "page" : undefined}
                            className={`text-base transition-colors ${
                              active ? "text-[#DB4444]" : "text-black/50 hover:text-black"
                            }`}
                          >
                            {label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            ))}
          </aside>

          {/* edit profile card */}
          <form
            onSubmit={handleSubmit}
            className="rounded bg-white px-6 py-10 shadow-[0px_1px_13px_rgba(0,0,0,0.1)] sm:px-20"
          >
            <h1 className="text-xl font-medium text-[#DB4444]">Edit Your Profile</h1>

            <div className="mt-4 grid grid-cols-1 gap-x-[50px] gap-y-6 sm:grid-cols-2">
              <Field label="First Name" name="firstName" value={form.firstName} onChange={handleChange} autoComplete="given-name" />
              <Field label="Last Name" name="lastName" value={form.lastName} onChange={handleChange} autoComplete="family-name" />
              <Field label="Email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="Add your email" autoComplete="email" />
              <Field label="Address" name="address" value={form.address} onChange={handleChange} placeholder="Add your address" autoComplete="street-address" />
            </div>

            <fieldset className="mt-6">
              <legend className={labelClass}>Password Changes</legend>
              <div className="flex flex-col gap-4">
                <Field name="currentPassword" type="password" value={form.currentPassword} onChange={handleChange} placeholder="Current Passwod" autoComplete="current-password" />
                <Field name="newPassword" type="password" value={form.newPassword} onChange={handleChange} placeholder="New Passwod" autoComplete="new-password" />
                <Field name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} placeholder="Confirm New Passwod" autoComplete="new-password" />
              </div>
            </fieldset>

            {message.text && (
              <p
                role="alert"
                className={`mt-6 text-right text-sm ${
                  message.type === "error" ? "text-[#DB4444]" : "text-green-600"
                }`}
              >
                {message.text}
              </p>
            )}

            <div className="mt-8 flex items-center justify-end gap-8">
              <button type="button" onClick={handleCancel} className="text-base text-black transition-opacity hover:opacity-60">
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="h-14 w-[214px] rounded bg-[#DB4444] text-base font-medium text-white transition-colors hover:bg-[#c33a3a] disabled:opacity-60"
              >
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}