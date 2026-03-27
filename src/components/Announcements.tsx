"use client";

import { useTranslations } from "next-intl";

const sampleAnnouncements = [
  { date: "2026-03-24", title: "Weekly Bulletin - March 4th Week" },
  { date: "2026-03-17", title: "Weekly Bulletin - March 3rd Week" },
  { date: "2026-03-10", title: "Easter Celebration Announcement" },
  { date: "2026-03-03", title: "Weekly Bulletin - March 1st Week" },
];

export function Announcements() {
  const t = useTranslations("announcements");

  return (
    <section id="announcements" className="py-20 md:py-28 bg-linen">
      <div className="max-w-3xl mx-auto px-5">
        <h2 className="text-2xl font-medium text-ink mb-10 tracking-wide">
          {t("title")}
        </h2>

        <div className="bg-white rounded-xl border border-chalk/70 overflow-hidden">
          {sampleAnnouncements.map((item, i) => (
            <a
              key={i}
              href="#"
              className="px-6 py-4 flex items-center justify-between gap-4 group border-b border-chalk/40 last:border-0 hover:bg-cream transition-colors"
            >
              <div className="flex items-baseline gap-4">
                <time className="text-xs text-ash tabular-nums shrink-0">
                  {item.date}
                </time>
                <span className="text-ink group-hover:text-stone transition-colors">
                  {item.title}
                </span>
              </div>
              <span className="text-xs text-ash shrink-0 group-hover:translate-x-0.5 transition-transform">
                →
              </span>
            </a>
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
