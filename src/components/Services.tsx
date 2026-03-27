"use client";

import { useTranslations } from "next-intl";

export function Services() {
  const t = useTranslations("services");

  const schedules = [
    { name: t("sundayWorship"), time: t("sundayWorshipTime") },
    { name: t("sundayEvening"), time: t("sundayEveningTime") },
    { name: t("prayerMeeting"), time: t("prayerMeetingTime") },
    { name: t("bibleStudy"), time: t("bibleStudyTime") },
  ];

  return (
    <section id="services" className="py-20 md:py-28 bg-linen">
      <div className="max-w-3xl mx-auto px-5">
        <h2 className="text-2xl font-medium text-ink mb-10 tracking-wide">
          {t("title")}
        </h2>

        <div className="grid sm:grid-cols-2 gap-4">
          {schedules.map((s, i) => (
            <div key={i} className="bg-white rounded-xl p-6 border border-chalk/70">
              <p className="font-medium text-ink mb-1">{s.name}</p>
              <p className="text-sm text-stone">{s.time}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
