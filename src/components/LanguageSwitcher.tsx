"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "next/navigation";

const locales = [
  { code: "ja", label: "JP" },
  { code: "en", label: "EN" },
  { code: "ko", label: "KR" },
];

export function LanguageSwitcher() {
  const currentLocale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  function switchLocale(newLocale: string) {
    const segments = pathname.split("/");
    segments[1] = newLocale;
    router.push(segments.join("/"));
  }

  return (
    <div className="flex items-center gap-0.5 bg-linen rounded-full px-1 py-0.5">
      {locales.map(({ code, label }) => (
        <button
          key={code}
          onClick={() => switchLocale(code)}
          className={`px-2.5 py-1 text-xs rounded-full transition-colors ${
            currentLocale === code
              ? "bg-white text-ink shadow-sm"
              : "text-ash hover:text-ink"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
