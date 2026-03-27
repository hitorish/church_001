"use client";

import { useTranslations } from "next-intl";

const sampleSermons = [
  { date: "2026-03-22", title: "The Power of Faith", speaker: "Pastor Kim" },
  { date: "2026-03-15", title: "Walking in Grace", speaker: "Pastor Kim" },
  { date: "2026-03-08", title: "Hope in Trials", speaker: "Pastor Kim" },
];

export function Sermons() {
  const t = useTranslations("sermons");

  return (
    <section id="sermons" className="py-20 md:py-28">
      <div className="max-w-3xl mx-auto px-5">
        <h2 className="text-2xl font-medium text-ink mb-2 tracking-wide">
          {t("title")}
        </h2>
        <p className="text-sm text-ash mb-10">{t("latest")}</p>

        <div className="space-y-3">
          {sampleSermons.map((sermon, i) => (
            <div key={i} className="bg-white rounded-xl p-5 border border-chalk/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-4">
                <time className="text-xs text-ash tabular-nums pt-0.5 shrink-0">{sermon.date}</time>
                <div>
                  <p className="font-medium text-ink">{sermon.title}</p>
                  <p className="text-xs text-ash mt-0.5">{sermon.speaker}</p>
                </div>
              </div>
              <div className="flex gap-2 sm:shrink-0">
                <button className="px-4 py-1.5 text-xs text-white bg-ink rounded-lg hover:bg-stone transition-colors">
                  {t("listen")}
                </button>
                <button className="px-4 py-1.5 text-xs text-ink border border-chalk rounded-lg hover:border-stone transition-colors">
                  {t("watch")}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8">
          <button className="text-sm text-stone hover:text-ink transition-colors underline underline-offset-4 decoration-chalk hover:decoration-stone">
            {t("viewAll")}
          </button>
        </div>
      </div>
    </section>
  );
}
