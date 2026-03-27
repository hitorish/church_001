"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Header() {
  const t = useTranslations("nav");
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { key: "home", href: "#" },
    { key: "about", href: "#about" },
    { key: "services", href: "#services" },
    { key: "sermons", href: "#sermons" },
    { key: "announcements", href: "#announcements" },
    { key: "gallery", href: "#gallery" },
    { key: "firstVisit", href: "#first-visit" },
    { key: "contact", href: "#contact" },
  ] as const;

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-chalk/70">
      <div className="max-w-5xl mx-auto px-5 flex items-center justify-between h-14">
        <a href="#" className="text-lg tracking-wide font-medium text-ink">
          Church Name
        </a>

        <nav className="hidden lg:flex items-center gap-0.5">
          {navItems.map(({ key, href }) => (
            <a
              key={key}
              href={href}
              className="px-3 py-1.5 text-[13px] text-stone rounded-md hover:text-ink hover:bg-linen transition-colors"
            >
              {t(key)}
            </a>
          ))}
          <div className="ml-3 pl-3 border-l border-chalk">
            <LanguageSwitcher />
          </div>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitcher />
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 text-stone hover:text-ink"
            aria-label="Toggle menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="lg:hidden border-t border-chalk/70 bg-white px-5 pb-3">
          {navItems.map(({ key, href }) => (
            <a
              key={key}
              href={href}
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 text-sm text-stone hover:text-ink transition-colors border-b border-chalk/40 last:border-0"
            >
              {t(key)}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
