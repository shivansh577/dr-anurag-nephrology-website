import React from "react"
import Image from "next/image"
import { motion, useReducedMotion } from "framer-motion"
import {
  Activity,
  Award,
  GraduationCap,
  ArrowRight,
} from "lucide-react"

export interface IntroductionSectionProps {
  locale: "en" | "ne"
}

export const IntroductionSection: React.FC<IntroductionSectionProps> = ({
  locale,
}) => {
  const shouldReduceMotion = useReducedMotion()
  const isNepali = locale === "ne"

  return (
    <section className="relative isolate overflow-hidden bg-white py-20 md:py-28">

    {/* Visible kidney-themed background */}
<div
  aria-hidden="true"
  className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
>
  <Image
    src="/image/kidney-technology.jpeg"
    alt=""
    fill
    priority
    sizes="100vw"
    className="object-cover object-center opacity-800"
  />

  {/* Keep the image visible without overpowering the content */}
  <div className="absolute inset-0 bg-white/35" />

  {/* Soft fade behind the text */}
  <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/45 to-white/90" />
</div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">

          {/* Doctor photograph */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: "easeOut" }}
            className="relative mx-auto w-full max-w-lg"
          >
            {/* Decorative corners */}
            <div className="absolute -left-5 -top-5 h-32 w-32 rounded-tl-[3rem] border-l-4 border-t-4 border-emerald-500/50" />

            <div className="absolute -bottom-5 -right-5 h-32 w-32 rounded-br-[3rem] border-b-4 border-r-4 border-teal-500/50" />

            <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-100 shadow-2xl shadow-[#102C3C]/15">

              <Image
                src="/image/doctor-profile.jpeg"
                alt="Dr. Anurag Prasad Singh, Nephrologist and Transplant Physician"
                width={500}
                height={600}
                priority
                className="h-auto w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                sizes="(max-width: 768px) 100vw, 50vw"
              />

              {/* Areas of expertise overlay */}
              <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/80 bg-white/95 p-4 shadow-xl backdrop-blur-md sm:bottom-5 sm:left-5 sm:right-5">
                <p className="mb-3 text-xs font-bold uppercase tracking-widest text-slate-600">
                  {isNepali ? "विशेषज्ञताको क्षेत्र" : "AREAS OF EXPERTISE"}
                </p>

                <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs font-semibold text-[#102C3C] sm:text-sm">
                  <span className="flex items-center gap-1.5">
                    <Activity size={14} className="text-emerald-700" />
                    Nephrology
                  </span>

                  <span className="flex items-center gap-1.5">
                    <Activity size={14} className="text-emerald-700" />
                    Transplantation
                  </span>

                  <span className="flex items-center gap-1.5">
                    <Activity size={14} className="text-emerald-700" />
                    CKD Care
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Doctor introduction */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.75,
              delay: 0.1,
              ease: "easeOut",
            }}
            className="relative"
          >

            {/* Section label */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-bold uppercase tracking-widest text-emerald-800">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              {isNepali ? "डाक्टरको परिचय" : "ABOUT THE DOCTOR"}
            </div>

            {/* Doctor name */}
            <h2 className="text-4xl font-extrabold leading-tight tracking-tight text-[#102C3C] sm:text-5xl md:text-6xl">
              {isNepali ? (
                "डा. अनुराग प्रसाद सिंह"
              ) : (
                <>
                  Dr. Anurag
                  <br />
                  <span className="bg-gradient-to-r from-[#102C3C] to-emerald-700 bg-clip-text text-transparent">
                    Prasad Singh
                  </span>
                </>
              )}
            </h2>

            <div className="mt-6 h-1.5 w-20 rounded-full bg-gradient-to-r from-emerald-600 to-teal-400" />

            {/* Professional designation */}
            <p className="mt-7 text-lg font-semibold leading-relaxed text-[#16745F] md:text-xl">
              {isNepali
                ? "वरिष्ठ मिर्गौला रोग विशेषज्ञ"
                : "Senior Nephrologist & Transplant Physician"}
            </p>

            {/* Description */}
            <p className="mt-5 max-w-xl text-base leading-8 text-slate-600 md:text-lg">
              {isNepali
                ? "मिर्गौला स्वास्थ्य तथा नेफ्रोलोजी परामर्शका लागि काठमाडौं र वीरगञ्जका विभिन्न अस्पतालहरूमा सेवा उपलब्ध छ।"
                : "Providing specialised kidney care and nephrology consultations at leading hospitals across Kathmandu and Birgunj, Nepal."}
            </p>

            {/* Professional qualifications */}
            <div className="mt-9 rounded-3xl border border-slate-200 bg-white/95 p-5 shadow-xl shadow-[#102C3C]/10 backdrop-blur-sm sm:p-6">

              <p className="mb-5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#102C3C]">
                {isNepali
                  ? "व्यावसायिक शैक्षिक योग्यता"
                  : "PROFESSIONAL QUALIFICATIONS"}
              </p>

              <div className="grid grid-cols-3 gap-3">

                {/* MBBS */}
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3 text-center transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:bg-emerald-50">
                  <Award
                    className="mx-auto mb-3 text-emerald-700"
                    size={25}
                  />
                  <p className="text-xl font-extrabold text-[#102C3C] sm:text-2xl">
                    MBBS
                  </p>
                  <p className="mt-1 text-[10px] font-medium text-slate-600 sm:text-xs">
                    Medical Degree
                  </p>
                </div>

                {/* MD */}
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3 text-center transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:bg-emerald-50">
                  <GraduationCap
                    className="mx-auto mb-3 text-emerald-700"
                    size={25}
                  />
                  <p className="text-xl font-extrabold text-[#102C3C] sm:text-2xl">
                    MD
                  </p>
                  <p className="mt-1 text-[10px] font-medium text-slate-600 sm:text-xs">
                    Internal Medicine
                  </p>
                </div>

                {/* DM */}
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3 text-center transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:bg-emerald-50">
                  <Activity
                    className="mx-auto mb-3 text-emerald-700"
                    size={25}
                  />
                  <p className="text-xl font-extrabold text-[#102C3C] sm:text-2xl">
                    DM
                  </p>
                  <p className="mt-1 text-[10px] font-medium text-slate-600 sm:text-xs">
                    Nephrology
                  </p>
                </div>

              </div>
            </div>

            {/* Discover more button */}
            <div className="mt-9">
              <motion.a
                href="/about"
                whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#102C3C] to-[#16876A] px-8 py-4 text-sm font-bold text-white shadow-lg shadow-[#102C3C]/20 transition-shadow duration-300 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-emerald-200"
              >
                {isNepali ? "थप जानकारी" : "Discover More"}
                <ArrowRight size={18} />
              </motion.a>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default IntroductionSection