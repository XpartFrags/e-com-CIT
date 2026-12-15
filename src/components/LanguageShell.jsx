import { cookies } from "next/headers";
import { LanguageProvider } from "@/components/LanguageProvider";

const STORAGE_KEY = "exclusive-language";
const SUPPORTED_LANGUAGES = ["en", "bn", "fr"];

export default async function LanguageShell({ children }) {
  const cookieStore = await cookies();
  const savedLocale = cookieStore.get(STORAGE_KEY)?.value;
  const initialLocale = SUPPORTED_LANGUAGES.includes(savedLocale)
    ? savedLocale
    : "en";

  return (
    <LanguageProvider initialLocale={initialLocale}>
      {children}
    </LanguageProvider>
  );
}
