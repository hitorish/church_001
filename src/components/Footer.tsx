"use client";

import { useTranslations } from "next-intl";

export function Footer() {
  const t = useTranslations("footer");

  return (
    <footer className="border-t border-chalk py-8">
      <div className="max-w-3xl mx-auto px-5 text-center">
        <p className="text-sm text-ash">
          &copy; {new Date().getFullYear()} {t("churchName")}. {t("copyright")}
        </p>
      </div>
    </footer>
  );
}
