import Image from "next/image"
import { motion, useReducedMotion } from "framer-motion"
import {
  GraduationCap,
  Activity,
  HeartPulse,
  Users,
  BookOpen,
  ShieldCheck,
  ArrowUpRight,
  Building2,
  Stethoscope,
  HeartHandshake,
  Droplets,
} from "lucide-react"

export interface WhyChooseSectionProps {
  locale: "en" | "ne"
}

export const WhyChooseSection: React.FC<WhyChooseSectionProps> = ({
  locale,
}) => {
  const reduceMotion = useReducedMotion()
  const isNepali = locale === "ne"

  const cards = [
    {
      icon: GraduationCap,
      title: "Specialist Qualifications",
      subtitle: "Advanced medical education",
      description:
        "MBBS, MD in Internal Medicine and DM in Nephrology, with specialist training in kidney diseases.",
      href: "/about",
    },
    {
      icon: Droplets,
      title: "Kidney Disease Expertise",
      subtitle: "Comprehensive nephrology care",
      description:
        "Clinical expertise in the assessment and management of acute and chronic kidney conditions.",
      href: "/expertise",
    },
    {
      icon: HeartPulse,
      title: "Dialysis & Transplant Care",
      subtitle: "Specialist kidney support",
      description:
        "Care involving dialysis, kidney transplantation assessment and pre- and post-transplant management.",
      href: "/expertise",
    },
    {
      icon: Users,
      title: "Patient-Centred Care",
      subtitle: "Individual attention",
      description:
        "A clinical approach focused on understanding individual patient needs and explaining care options.",
      href: "/#consultation-locations",
    },
    {
      icon: BookOpen,
      title: "Academic & Research Interests",
      subtitle: "Learning and contribution",
      description:
        "Involvement in medical teaching, scientific publications and kidney health education.",
      href: "/about",
    },
    {
      icon: ShieldCheck,
      title: "Evidence-Based Practice",
      subtitle: "Informed clinical decisions",
      description:
        "Clinical decisions guided by medical knowledge, appropriate investigations and individual patient circumstances.",
      href: "/expertise",
    },
  ]

  const highlights = [
    {
      icon: Building2,
      title: "Hospital-Based",
      second: "Consultations",
    },
    {
      icon: Droplets,
      title: "Kidney &",
      second: "Transplant Care",
    },
    {
      icon: Stethoscope,
      title: "Long-Term",
      second: "Kidney Management",
    },
    {
      icon: HeartHandshake,
      title: "Committed to",
      second: "Kidney Health",
    },
  ]

  return (
    <section
      id="why-choose"
      className="relative isolate overflow-hidden bg-[#061B27] py-20 sm:py-24 lg:py-28 text-white"
    >
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_20%,rgba(20,184,166,0.16),transparent_38%),radial-gradient(ellipse_at_90%_75%,rgba(16,185,129,0.12),transparent_35%)]" />

        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-teal-500/10 blur-[120px]" />
        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-emerald-400/10 blur-[120px]" />

        <div className="absolute inset-0 opacity-[0.045] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:55px_55px]" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Heading */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal-300/30 bg-teal-300/[0.08] px-5 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-teal-200">
            <Activity size={15} />
            {isNepali
              ? "डा. अनुराग प्रसाद सिंहलाई किन रोज्ने?"
              : "Why Choose Dr. Anurag Prasad Singh"}
          </div>

          <h2 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            {isNepali ? (
              <>
                विशेषज्ञता, अनुभव र{" "}
                <span className="text-teal-300">मिर्गौला हेरचाह</span>
              </>
            ) : (
              <>
                Expertise, Experience &{" "}
                <span className="bg-gradient-to-r from-teal-200 to-emerald-300 bg-clip-text text-transparent">
                  Compassionate Kidney Care
                </span>
              </>
            )}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
            {isNepali
              ? "विशेषज्ञ चिकित्सा शिक्षा, क्लिनिकल ज्ञान र मिर्गौला स्वास्थ्यप्रतिको प्रतिबद्धतामा आधारित बिरामी केन्द्रित सेवा।"
              : "A patient-centred approach built on specialist medical training, clinical expertise and a commitment to improving kidney health."}
          </p>
        </motion.div>

        {/* Main layout */}
        <div className="grid items-stretch gap-8 lg:grid-cols-[0.92fr_1.55fr] lg:gap-7">
          {/* Doctor profile card */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="group relative"
          >
            <div className="absolute -inset-[1px] rounded-[2rem] bg-gradient-to-br from-teal-300 via-emerald-400 to-cyan-500 opacity-70 blur-[2px] transition duration-500 group-hover:opacity-100" />

            <div className="relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-teal-200/40 bg-[#0B2B38] shadow-2xl shadow-black/30">
              {/* Portrait */}
              <div className="relative min-h-[390px] flex-1 overflow-hidden sm:min-h-[470px]">
                <Image
                  src="/image/dr-anurag-consulting.jpeg"
                  alt="Dr. Anurag Prasad Singh, Senior Nephrologist and Transplant Physician"
                  fill
                  priority={false}
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-top transition duration-700 group-hover:scale-[1.04]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#061B27] via-[#061B27]/20 to-transparent" />

                <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#06232D]/80 px-4 py-2 text-xs font-semibold text-white backdrop-blur-xl">
                  <span className="h-2 w-2 rounded-full bg-teal-300" />
                  {isNepali ? "वरिष्ठ मिर्गौला रोग विशेषज्ञ" : "Senior Nephrologist"}
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-7">
                  <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-teal-300">
                    {isNepali ? "तपाईंका विशेषज्ञ" : "Meet Your Specialist"}
                  </p>

                  <h3 className="text-2xl font-extrabold leading-tight text-white sm:text-3xl">
                    Dr. Anurag Prasad Singh
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-200">
                    Senior Nephrologist & Transplant Physician
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {["MBBS", "MD (Internal Medicine)", "DM Nephrology"].map(
                      (qualification) => (
                        <span
                          key={qualification}
                          className="rounded-full border border-teal-200/40 bg-teal-200/10 px-3 py-2 text-[11px] font-semibold text-teal-50 backdrop-blur-md"
                        >
                          {qualification}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>

              {/* Profile footer */}
              <a
                href="/about"
                className="flex items-center justify-between border-t border-white/10 bg-white/[0.04] px-6 py-5 transition hover:bg-teal-300/10"
              >
                <div>
                  <p className="text-sm font-bold text-white">
                    {isNepali ? "चिकित्सकको परिचय" : "Discover His Background"}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    {isNepali ? "शिक्षा र अनुभव" : "Education & experience"}
                  </p>
                </div>

                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-teal-300/40 text-teal-200 transition group-hover:bg-teal-300 group-hover:text-[#06232D]">
                  <ArrowUpRight size={20} />
                </span>
              </a>
            </div>
          </motion.div>

          {/* Interactive cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {cards.map((card, index) => {
              const Icon = card.icon

              return (
                <motion.a
                  key={card.title}
                  href={card.href}
                  initial={
                    reduceMotion ? false : { opacity: 0, y: 25 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.5,
                    delay: reduceMotion ? 0 : index * 0.08,
                  }}
                  whileHover={reduceMotion ? undefined : { y: -7 }}
                  className="group relative flex min-h-[235px] flex-col overflow-hidden rounded-2xl border border-teal-200/20 bg-gradient-to-br from-[#164453]/90 to-[#0B2A38]/90 p-5 shadow-lg shadow-black/10 transition duration-300 hover:border-teal-300/70 hover:shadow-[0_12px_40px_rgba(20,184,166,0.13)] sm:p-6"
                >
                  {/* Hover glow */}
                  <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-teal-300/0 blur-3xl transition duration-500 group-hover:bg-teal-300/20" />

                  <div className="relative flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-teal-200/30 bg-teal-300/10 text-teal-200 transition duration-300 group-hover:scale-110 group-hover:bg-teal-300 group-hover:text-[#06232D]">
                      <Icon size={24} strokeWidth={1.8} />
                    </div>

                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.07] text-teal-200 transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:bg-teal-300 group-hover:text-[#06232D]">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>

                  <div className="relative mt-5">
                    <h3 className="text-base font-bold leading-snug text-white sm:text-lg">
                      {isNepali ? card.title : card.title}
                    </h3>

                    <p className="mt-2 text-xs font-semibold tracking-wide text-teal-300">
                      {card.subtitle}
                    </p>

                    <p className="mt-3 text-sm leading-6 text-slate-300">
                      {card.description}
                    </p>
                  </div>

                  <div className="relative mt-auto flex items-center gap-2 pt-5 text-[11px] font-bold uppercase tracking-[0.13em] text-teal-200">
                    {isNepali ? "थप जानकारी" : "Explore Details"}
                    <span className="transition duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </div>
                </motion.a>
              )
            })}
          </div>
        </div>

        {/* Bottom highlights strip */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mt-9 grid grid-cols-2 overflow-hidden rounded-2xl border border-teal-200/20 bg-gradient-to-r from-[#123B49] via-[#164653] to-[#103541] shadow-xl shadow-black/20 lg:grid-cols-4"
        >
          {highlights.map((item, index) => {
            const Icon = item.icon

            return (
              <div
                key={item.title}
                className={`flex items-center gap-3 px-4 py-5 sm:px-6 ${
                  index % 2 === 0 ? "border-r border-white/10" : ""
                } ${
                  index < 2 ? "border-b border-white/10 lg:border-b-0" : ""
                } ${
                  index === 1 ? "lg:border-r" : ""
                } ${
                  index === 2 ? "lg:border-r" : ""
                }`}
              >
                <Icon
                  size={29}
                  strokeWidth={1.7}
                  className="shrink-0 text-teal-200"
                />

                <p className="text-xs font-semibold leading-5 text-slate-100 sm:text-sm">
                  {item.title}
                  <span className="block text-slate-300">{item.second}</span>
                </p>
              </div>
            )
          })}
        </motion.div>

        {/* Closing line */}
        <p className="mt-8 text-center text-xs tracking-wide text-slate-400 sm:text-sm">
          {isNepali
            ? "विशेषज्ञ चिकित्सा ज्ञान, विचारशील परामर्श र मिर्गौला स्वास्थ्यप्रतिको प्रतिबद्धता।"
            : "Specialist medical knowledge, thoughtful consultations and a commitment to kidney health."}
        </p>
      </div>
    </section>
  )
}