import Link from "next/link";
import "@/app/globals.css";

export const metadata = {
  title: "404 - Page Not Found",
  description: "The page you are looking for could not be found.",
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full bg-white text-black">
        <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
          <p className="text-[110px] font-medium leading-none text-[#DB4444]">
            404
          </p>
          <h1 className="mt-6 text-3xl font-medium">
            Page not found
          </h1>
          <p className="mt-4 max-w-md text-black/60">
            The page you are looking for doesn’t exist or may have moved.
          </p>
          <Link
            href="/"
            className="mt-10 flex h-14 w-[255px] items-center justify-center rounded bg-[#DB4444] text-base font-medium text-white transition-colors hover:bg-[#c33a3a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DB4444]"
          >
            Back to home page
          </Link>
        </main>
      </body>
    </html>
  );
}
