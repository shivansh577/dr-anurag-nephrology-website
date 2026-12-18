import React from "react"
import {
  ArrowUpRight,
  MapPin,
  Stethoscope,
  Heart,
  ArrowRight,
} from "lucide-react"

export interface FooterProps {
  locale: "en" | "ne"
}

export const Footer: React.FC<FooterProps> = ({ locale }) => {
  const isNepali = locale === "ne"

  const quickLinks = [
    { label: isNepali ? "गृहपृष्ठ" : "Home", href: "/" },
    { label: isNepali ? "विशेषज्ञता" : "Expertise", href: "/expertise" },
    {
      label: isNepali ? "रोगी शिक्षा" : "Patient Education",
      href: "/#kidney-education",
    },
    {
      label: isNepali ? "परामर्श स्थानहरू" : "Consultation Locations",
      href: "/#consultation-locations",
    },
  ]

  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-[#102C3C] via-[#104B55] to-[#087F70] text-white">

      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-emerald-400/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-cyan-300/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6">

        {/* Main footer */}
        <div className="grid gap-14 py-16 md:grid-cols-2 lg:grid-cols-3 lg:gap-20">

          {/* Doctor information */}
          <div>
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/10">
                <Stethoscope size={25} className="text-emerald-300" />
              </div>

              <div>
                <h3 className="text-lg font-bold tracking-tight">
                  Dr. Anurag Prasad Singh
                </h3>
                <p className="mt-1 text-xs text-white/60">
                  {isNepali
                    ? "वरिष्ठ मिर्गौला रोग विशेषज्ञ"
                    : "Nephrologist & Transplant Physician"}
                </p>
              </div>
            </div>

            <p className="max-w-sm text-sm leading-7 text-white/70">
              {isNepali
                ? "काठमाडौं र वीरगञ्जमा विशेषज्ञ मिर्गौला उपचार तथा परामर्श सेवा।"
                : "Dedicated kidney care, nephrology consultation and transplant-related care across Kathmandu and Birgunj, Nepal."}
            </p>

            <div className="mt-6 flex items-center gap-2 text-sm text-emerald-200">
              <MapPin size={16} />
              <span>Kathmandu · Birgunj · Nepal</span>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="mb-6 text-sm font-bold uppercase tracking-[0.18em] text-emerald-200">
              {isNepali ? "द्रुत लिङ्कहरू" : "Explore"}
            </h4>

            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-white/75 transition hover:text-emerald-200"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight
                      size={14}
                      className="opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Consultation CTA */}
          <div>
            <h4 className="mb-6 text-sm font-bold uppercase tracking-[0.18em] text-emerald-200">
              {isNepali ? "परामर्श जानकारी" : "Consultation"}
            </h4>

            <p className="mb-6 text-sm leading-7 text-white/70">
              {isNepali
                ? "काठमाडौं र वीरगञ्जका अस्पतालहरूमा उपलब्ध परामर्श समय र स्थानहरू हेर्नुहोस्।"
                : "Find consultation locations and hospital schedules in Kathmandu and Birgunj."}
            </p>
<a
  href="/#consultation-locations"
  className="group inline-flex items-center justify-center gap-3 rounded-full border border-emerald-200/60 bg-gradient-to-r from-[#34D399] via-[#22C58B] to-[#10B981] px-7 py-4 text-sm font-extrabold text-[#073B35] shadow-[0_8px_28px_rgba(16,185,129,0.28)] transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-[0_12px_35px_rgba(16,185,129,0.42)]"
>
  {isNepali
    ? "परामर्श स्थानहरू हेर्नुहोस्"
    : "View Consultation Locations"}
  <ArrowRight
    size={18}
    className="transition-transform duration-300 group-hover:translate-x-1"
  />
</a>
          </div>
        </div>

        {/* Credentials strip */}
        <div className="border-t border-white/15 py-7">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs font-medium tracking-wide text-white/65 sm:justify-start">
            <span>MBBS</span>
            <span className="hidden text-white/30 sm:inline">•</span>
            <span>MD (Internal Medicine)</span>
            <span className="hidden text-white/30 sm:inline">•</span>
            <span>DM Nephrology</span>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/15 py-7 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-white/60">
            © {new Date().getFullYear()} Dr. Anurag Prasad Singh.
            {isNepali ? " सर्वाधिकार सुरक्षित।" : " All rights reserved."}
          </p>

          <p className="flex items-center gap-1.5 text-xs text-white/60">
            {isNepali ? "स्वास्थ्य सेवाप्रति समर्पित" : "Dedicated to better kidney health"}
            <Heart size={13} className="fill-emerald-300 text-emerald-300" />
          </p>
        </div>

      </div>
    </footer>
  )
}

export default Footer