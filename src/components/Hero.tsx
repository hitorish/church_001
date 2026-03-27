"use client";

import { useTranslations } from "next-intl";

export function Hero() {
  const t = useTranslations("hero");

  return (
    <section className="bg-ink text-cream">
      <div className="max-w-3xl mx-auto px-5 py-24 md:py-36 text-center">
        <blockquote className="mb-10">
          <p className="text-xl md:text-3xl font-light leading-relaxed tracking-wider">
            {t("verse")}
          </p>
          <cite className="block mt-4 text-ash text-sm not-italic tracking-wide">
            {t("verseRef")}
          </cite>
        </blockquote>

        <div className="w-10 h-px bg-cream/20 mx-auto my-10" />

        <h1 className="text-2xl md:text-4xl font-medium mb-3 tracking-wide">
          {t("welcome")}
        </h1>
        <p className="text-base text-cream/50 mb-12">
          {t("subtitle")}
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href="#services"
            className="inline-block px-7 py-2.5 bg-cream text-ink text-sm tracking-wide rounded-lg hover:bg-linen transition-colors"
          >
            {t("ctaService")}
          </a>
          <a
            href="#first-visit"
            className="inline-block px-7 py-2.5 border border-cream/25 text-cream text-sm tracking-wide rounded-lg hover:bg-cream/10 transition-colors"
          >
            {t("ctaFirstVisit")}
          </a>
        </div>
      </div>
    </section>
  );
}
