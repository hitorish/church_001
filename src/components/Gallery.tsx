"use client";

import { useTranslations } from "next-intl";

const samplePhotos = [
  { title: "Sunday Worship" },
  { title: "Bible Study" },
  { title: "Fellowship" },
  { title: "Youth Group" },
  { title: "Easter" },
  { title: "Christmas" },
];

export function Gallery() {
  const t = useTranslations("gallery");

  return (
    <section id="gallery" className="py-20 md:py-28">
      <div className="max-w-3xl mx-auto px-5">
        <h2 className="text-2xl font-medium text-ink mb-10 tracking-wide">
          {t("title")}
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {samplePhotos.map((photo, i) => (
            <div
              key={i}
              className="aspect-[4/3] rounded-lg overflow-hidden cursor-pointer group relative bg-linen"
            >
              <div className="w-full h-full bg-chalk/60 transition-transform duration-300 group-hover:scale-105" />
              <div className="absolute inset-0 flex items-end opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-t from-ink/40 to-transparent">
                <span className="text-cream text-xs p-3 tracking-wide">
                  {photo.title}
                </span>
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
