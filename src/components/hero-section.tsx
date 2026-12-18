import React from "react"
import Image from "next/image"
import { motion, useReducedMotion } from "framer-motion"
import {
  ArrowRight,
  Activity,
  Award,
  GraduationCap,
  MapPin,
  Stethoscope,
} from "lucide-react"

interface HeroSectionProps {
  locale: "en" | "ne"
}

export const HeroSection: React.FC<HeroSectionProps> = ({ locale }) => {
  const reduceMotion = useReducedMotion()
  const isNepali = locale === "ne"

  return (
    <section className="relative isolate min-h-[760px] overflow-hidden bg-[#DDF3EF]">

      {/* KIDNEY MEDICAL BACKGROUND */}
      <div className="absolute inset-0 -z-20">
        <Image
          src="/image/kidney-hero-bg.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Balanced overlay: preserves the image while improving readability */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#DDF3EF]/35 via-[#B8E6DC]/25 to-[#063B45]/55" />
      <div className="absolute inset-0 -z-10 bg-[#087F72]/10 mix-blend-multiply" />

      {/* Soft ambient lighting */}
      <div className="pointer-events-none absolute -left-32 top-20 -z-10 h-96 w-96 rounded-full bg-emerald-300/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 -z-10 h-96 w-96 rounded-full bg-teal-300/20 blur-3xl" />

      <div className="relative mx-auto grid min-h-[760px] max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:gap-16">

        {/* DOCTOR IMAGE */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: -35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto w-full max-w-[480px]"
        >
          {/* Layered decorative frame */}
          <div className="absolute -inset-4 rounded-[3rem] border border-white/80 bg-white/25 shadow-2xl shadow-[#063B45]/20 backdrop-blur-sm" />

          <div className="absolute -left-7 top-12 h-32 w-32 rounded-full border border-emerald-400/40" />
          <div className="absolute -bottom-8 -right-8 h-40 w-40 rounded-full border border-teal-400/40" />

          <div className="relative overflow-hidden rounded-[2.5rem] border-[5px] border-white/95 bg-white shadow-[0_25px_70px_rgba(6,59,69,0.28)]">

            <div className="relative h-[500px] sm:h-[580px]">
              <Image
                src="/image/dr-anurag-portrait.jpeg"
                alt="Dr. Anurag Prasad Singh"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 440px"
                className="object-contain object-bottom"
              />
            </div>

            {/* Expertise label */}
            <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/90 bg-white/95 p-4 shadow-xl backdrop-blur-md">
              <p className="mb-3 text-[10px] font-extrabold uppercase tracking-[0.2em] text-slate-500">
                {isNepali ? "विशेषज्ञताको क्षेत्र" : "AREAS OF EXPERTISE"}
              </p>

              <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs font-bold text-[#102C3C]">
                <span className="flex items-center gap-1.5">
                  <Activity size={14} className="text-emerald-600" />
                  Nephrology
                </span>

                <span className="flex items-center gap-1.5">
                  <Stethoscope size={14} className="text-emerald-600" />
                  Transplantation
                </span>

                <span className="flex items-center gap-1.5">
                  <Activity size={14} className="text-emerald-600" />
                  CKD Care
                </span>
              </div>
            </div>
          </div>

          {/* Floating specialist badge */}
          <div className="absolute -right-5 top-8 hidden items-center gap-3 rounded-2xl border border-white/90 bg-white/95 px-4 py-3 shadow-xl shadow-[#063B45]/15 backdrop-blur-md sm:flex">
            <div className="rounded-xl bg-emerald-100 p-2 text-emerald-700">
              <Stethoscope size={22} />
            </div>
            <div>
              <p className="text-xs font-extrabold text-[#102C3C]">
                {isNepali ? "वरिष्ठ विशेषज्ञ" : "Senior Specialist"}
              </p>
              <p className="text-[10px] text-slate-500">
                DM Nephrology
              </p>
            </div>
          </div>
        </motion.div>

        {/* INTRODUCTION */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: 35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative z-10 rounded-[2rem] p-2 sm:p-4"
        >

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/90 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-emerald-900 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            {isNepali ? "मिर्गौला स्वास्थ्य तथा नेफ्रोलोजी" : "NEPHROLOGY & KIDNEY CARE"}
          </div>

          <p className="mb-3 text-sm font-extrabold uppercase tracking-[0.2em] text-[#164C4B]">
            {isNepali ? "तपाईंको विशेषज्ञ चिकित्सक" : "MEET YOUR SPECIALIST"}
          </p>

          <h1 className="max-w-2xl text-4xl font-black leading-[1.12] tracking-tight text-[#082F3C] sm:text-5xl lg:text-[3.8rem]">
            {isNepali ? (
              "डा. अनुराग प्रसाद सिंह"
            ) : (
              <>
                Dr. Anurag Prasad
                <span className="block text-[#087F62]">
                  Singh
                </span>
              </>
            )}
          </h1>

          <div className="mt-6 inline-flex items-center gap-3 rounded-xl border border-white/80 bg-white/90 px-4 py-3 shadow-md shadow-[#063B45]/10">
            <div className="rounded-lg bg-emerald-100 p-2 text-emerald-700">
              <Activity size={21} />
            </div>

            <p className="font-bold leading-relaxed text-[#16745F]">
              {isNepali
                ? "वरिष्ठ मिर्गौला रोग विशेषज्ञ तथा प्रत्यारोपण चिकित्सक"
                : "Senior Nephrologist & Transplant Physician"}
            </p>
          </div>

          <p className="mt-6 max-w-xl text-base font-medium leading-8 text-[#153C49] sm:text-lg">
            {isNepali
              ? "काठमाडौं र वीरगञ्जका विभिन्न अस्पतालहरूमा विशेषज्ञ मिर्गौला उपचार तथा नेफ्रोलोजी परामर्श सेवा उपलब्ध।"
              : "Specialist kidney care, diagnosis and treatment, with consultation services at hospitals across Kathmandu and Birgunj, Nepal."}
          </p>

          {/* QUALIFICATIONS */}
          <div className="mt-8 grid max-w-xl grid-cols-3 gap-3">

            <div className="rounded-2xl border border-emerald-100 bg-white/95 p-4 text-center shadow-lg shadow-[#063B45]/10 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-emerald-400 hover:shadow-xl">
              <Award className="mx-auto mb-2 text-emerald-700" size={23} />
              <p className="text-lg font-black text-[#102C3C]">MBBS</p>
              <p className="mt-1 text-[10px] font-medium text-slate-600 sm:text-xs">
                Medical Degree
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-100 bg-white/95 p-4 text-center shadow-lg shadow-[#063B45]/10 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-emerald-400 hover:shadow-xl">
              <GraduationCap className="mx-auto mb-2 text-emerald-700" size={23} />
              <p className="text-lg font-black text-[#102C3C]">MD</p>
              <p className="mt-1 text-[10px] font-medium text-slate-600 sm:text-xs">
                Internal Medicine
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-100 bg-white/95 p-4 text-center shadow-lg shadow-[#063B45]/10 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-emerald-400 hover:shadow-xl">
              <Activity className="mx-auto mb-2 text-emerald-700" size={23} />
              <p className="text-lg font-black text-[#102C3C]">DM</p>
              <p className="mt-1 text-[10px] font-medium text-slate-600 sm:text-xs">
                Nephrology
              </p>
            </div>

          </div>

          {/* BUTTONS */}
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">

            <motion.a
              href="#consultation-locations"
              whileHover={reduceMotion ? undefined : { y: -3 }}
              whileTap={reduceMotion ? undefined : { scale: 0.97 }}
              className="inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#102C3C] to-[#16876A] px-7 py-4 text-sm font-bold text-white shadow-xl shadow-emerald-900/25 transition hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-emerald-200"
            >
              {isNepali ? "परामर्श स्थानहरू हेर्नुहोस्" : "View Consultation Locations"}
              <ArrowRight size={18} />
            </motion.a>

            <motion.a
              href="/expertise"
              whileHover={reduceMotion ? undefined : { y: -3 }}
              className="inline-flex items-center justify-center gap-3 rounded-full border-2 border-[#102C3C]/30 bg-white/95 px-7 py-4 text-sm font-bold text-[#102C3C] shadow-md transition hover:border-emerald-600 hover:bg-emerald-50"
            >
              {isNepali ? "विशेषज्ञता हेर्नुहोस्" : "Explore Expertise"}
              <ArrowRight size={17} />
            </motion.a>

          </div>

          {/* LOCATION */}
          <div className="mt-7 flex flex-wrap items-center gap-3 text-xs font-bold text-[#164C4B]">
            <MapPin size={16} className="text-emerald-800" />
            <span>Kathmandu</span>
            <span className="text-emerald-700/50">•</span>
            <span>Birgunj</span>
            <span className="text-emerald-700/50">•</span>
            <span>Nepal</span>
          </div>


        </motion.div>
      </div>
    </section>
  )
}