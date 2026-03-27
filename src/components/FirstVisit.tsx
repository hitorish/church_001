"use client";

import { useTranslations } from "next-intl";

export function FirstVisit() {
  const t = useTranslations("firstVisit");

  const steps = [t("step1"), t("step2"), t("step3"), t("step4")];

  const faqs = [
    { q: t("faq1q"), a: t("faq1a") },
    { q: t("faq2q"), a: t("faq2a") },
    { q: t("faq3q"), a: t("faq3a") },
  ];

  return (
    <section id="first-visit" className="py-20 md:py-28 bg-linen">
      <div className="max-w-3xl mx-auto px-5">
        <h2 className="text-2xl font-medium text-ink mb-3 tracking-wide">
          {t("title")}
        </h2>
        <p className="text-stone mb-2">{t("welcome")}</p>
        <p className="text-sm text-ash mb-14">{t("description")}</p>

        <h3 className="text-sm tracking-widest text-ash uppercase mb-6">
          {t("whatToExpect")}
        </h3>
        <ol className="space-y-4 mb-16">
          {steps.map((step, i) => (
            <li key={i} className="flex items-start gap-4">
              <span className="text-xs text-ash font-medium mt-0.5 shrink-0 w-5 text-right">
                {i + 1}.
              </span>
              <span className="text-stone">{step}</span>
            </li>
          ))}
        </ol>

        <h3 className="text-sm tracking-widest text-ash uppercase mb-6">
          {t("faq")}
        </h3>
        <div className="divide-y divide-chalk">
          {faqs.map((faq, i) => (
            <div key={i} className="py-5">
              <p className="font-medium text-ink mb-2">{faq.q}</p>
              <p className="text-sm text-stone leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
