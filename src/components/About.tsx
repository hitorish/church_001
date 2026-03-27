"use client";

import { useTranslations } from "next-intl";

export function About() {
  const t = useTranslations("about");

  return (
    <section id="about" className="py-20 md:py-28">
      <div className="max-w-3xl mx-auto px-5">
        <h2 className="text-2xl font-medium text-ink mb-10 tracking-wide">
          {t("title")}
        </h2>

        <p className="text-stone leading-[1.9] mb-14">
          {t("description")}
        </p>

        <div className="bg-white rounded-xl p-7 border border-chalk/70 mb-6">
          <h3 className="text-sm tracking-widest text-ash uppercase mb-3">
            {t("mission")}
          </h3>
          <p className="text-stone leading-relaxed">{t("missionText")}</p>
        </div>

        <div className="bg-white rounded-xl p-7 border border-chalk/70 mb-10">
          <h3 className="text-sm tracking-widest text-ash uppercase mb-5">
            {t("values")}
          </h3>
          <ul className="space-y-3">
            <li className="text-stone pl-4 border-l-2 border-sage/60">{t("value1")}</li>
            <li className="text-stone pl-4 border-l-2 border-sage/60">{t("value2")}</li>
            <li className="text-stone pl-4 border-l-2 border-sage/60">{t("value3")}</li>
          </ul>
        </div>

        <p className="text-xs text-ash">{t("disclaimer")}</p>
      </div>
    </section>
  );
}
