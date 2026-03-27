"use client";

import { useTranslations } from "next-intl";

export function Contact() {
  const t = useTranslations("contact");

  return (
    <section id="contact" className="py-20 md:py-28">
      <div className="max-w-3xl mx-auto px-5">
        <h2 className="text-2xl font-medium text-ink mb-10 tracking-wide">
          {t("title")}
        </h2>

        <div className="grid md:grid-cols-2 gap-14">
          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-xs tracking-wide text-ash uppercase mb-2">
                {t("name")}
              </label>
              <input
                type="text"
                className="w-full px-0 py-2 bg-transparent border-b border-chalk focus:border-ink focus:outline-none transition-colors text-ink"
              />
            </div>
            <div>
              <label className="block text-xs tracking-wide text-ash uppercase mb-2">
                {t("email")}
              </label>
              <input
                type="email"
                className="w-full px-0 py-2 bg-transparent border-b border-chalk focus:border-ink focus:outline-none transition-colors text-ink"
              />
            </div>
            <div>
              <label className="block text-xs tracking-wide text-ash uppercase mb-2">
                {t("message")}
              </label>
              <textarea
                rows={4}
                className="w-full px-0 py-2 bg-transparent border-b border-chalk focus:border-ink focus:outline-none transition-colors text-ink resize-none"
              />
            </div>
            <button
              type="submit"
              className="px-8 py-2.5 bg-ink text-cream text-sm tracking-wide hover:bg-stone transition-colors"
            >
              {t("send")}
            </button>
          </form>

          <div className="space-y-8">
            <div>
              <h4 className="text-xs tracking-widest text-ash uppercase mb-2">
                {t("address")}
              </h4>
              <p className="text-stone text-sm">〒000-0000 (Address placeholder)</p>
            </div>
            <div>
              <h4 className="text-xs tracking-widest text-ash uppercase mb-2">
                {t("phone")}
              </h4>
              <p className="text-stone text-sm">000-0000-0000</p>
            </div>
            <div>
              <h4 className="text-xs tracking-widest text-ash uppercase mb-2">
                {t("emailLabel")}
              </h4>
              <p className="text-stone text-sm">info@example.com</p>
            </div>

            <div className="aspect-[4/3] bg-chalk flex items-center justify-center text-ash mt-4">
              <span className="text-sm">Google Map</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
