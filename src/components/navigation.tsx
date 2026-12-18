import Image from "next/image"
import { useState } from "react"
import type { FC } from "react"
import { Menu, X, ChevronDown, ArrowUpRight } from "lucide-react"

export interface NavigationProps {
  locale: "en" | "ne"
  setLocale: (locale: "en" | "ne") => void
}

export const Navigation: FC<NavigationProps> = ({ locale, setLocale }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navItems = [
    { href: "/", en: "Home", ne: "गृहपृष्ठ" },
    { href: "/about", en: "About Doctor", ne: "डाक्टरबारे" },
    { href: "/expertise", en: "Expertise", ne: "विशेषज्ञता" },
    { href: "/treatments", en: "Treatments", ne: "उपचारहरू" },
    { href: "/education", en: "Patient Education", ne: "रोगी शिक्षा" },
    { href: "/contact", en: "Contact", ne: "सम्पर्क" },
  ]

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] px-3 md:px-6 pt-3">
      <div className="max-w-7xl mx-auto">
        <div className="relative flex min-h-[72px] items-center justify-between rounded-2xl border border-white/70 bg-white/90 px-4 md:px-6 shadow-[0_8px_35px_rgba(15,50,60,0.09)] backdrop-blur-xl">

          {/* Brand */}
          <a
            href="/"
            onClick={closeMenu}
            className="flex items-center gap-3 shrink-0 group"
            aria-label="Go to homepage"
          >
            <div className="rounded-xl overflow-hidden ring-1 ring-emerald/20 shadow-sm">
              <Image
                src="/doctor-logo.jpeg"
                alt="Dr. Anurag Prasad Singh"
                width={44}
                height={44}
                className="h-11 w-11 object-cover"
              />
            </div>

            <div className="flex flex-col">
              <span className="text-navy font-bold text-sm md:text-lg tracking-tight leading-tight">
                Dr. Anurag Prasad Singh
              </span>
              <span className="hidden sm:block text-[10px] uppercase tracking-[0.17em] text-emerald font-semibold mt-1">
                Nephrology & Kidney Care
              </span>
            </div>
          </a>

          {/* Desktop navigation */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-7">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-2 text-[13px] font-semibold text-slate-600 hover:text-emerald transition-colors duration-200 group"
              >
                {locale === "ne" ? item.ne : item.en}
                <span className="absolute bottom-0 left-0 h-[2px] w-0 rounded-full bg-gradient-to-r from-emerald to-teal-400 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Language selector and mobile button */}
          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center rounded-full bg-slate-100/80 p-1 border border-slate-200/70">
              <button
                onClick={() => setLocale("en")}
                className={`px-3 py-2 rounded-full text-xs font-bold transition-all duration-200 ${
                  locale === "en"
                    ? "bg-navy text-white shadow-sm"
                    : "text-slate-500 hover:text-navy"
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLocale("ne")}
                className={`px-3 py-2 rounded-full text-xs font-bold transition-all duration-200 ${
                  locale === "ne"
                    ? "bg-navy text-white shadow-sm"
                    : "text-slate-500 hover:text-navy"
                }`}
              >
                नेपाली
              </button>
            </div>

            <button
              type="button"
              onClick={() => setIsMenuOpen((previous) => !previous)}
              className="lg:hidden flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-white hover:bg-emerald transition-colors"
              aria-label={isMenuOpen ? "Close mobile menu" : "Open mobile menu"}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="lg:hidden mt-2 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-2xl border border-white/70 bg-white/95 shadow-xl backdrop-blur-xl">
            <div className="flex flex-col p-4">
              {navItems.map((item, index) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-emerald/10 hover:text-emerald transition-colors"
                >
                  {locale === "ne" ? item.ne : item.en}
                  <ArrowUpRight size={15} className="opacity-40" />
                </a>
              ))}

              <div className="mt-3 flex items-center justify-center gap-3 border-t border-slate-200 pt-4">
                <button
                  onClick={() => setLocale("en")}
                  className={`px-5 py-2 rounded-full text-sm font-semibold ${
                    locale === "en"
                      ? "bg-navy text-white"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  English
                </button>
                <button
                  onClick={() => setLocale("ne")}
                  className={`px-5 py-2 rounded-full text-sm font-semibold ${
                    locale === "ne"
                      ? "bg-navy text-white"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  नेपाली
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}