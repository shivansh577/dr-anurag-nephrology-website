import { useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import {
  Activity,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  HeartPulse,
  Droplets,
  ShieldCheck,
  Stethoscope,
  Microscope,
  Waves,
  HeartHandshake,
  CheckCircle2,
  Plus,
  Minus,
  Sparkles,
  Clock3,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { Navigation } from "../components/navigation"
import { Footer } from "../components/footer"
import dynamic from "next/dynamic"

const Kidney3DViewer = dynamic(
  () => import("../components/kidney-3d-viewer"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[420px] items-center justify-center rounded-3xl bg-[#0b2633] text-teal-200">
        Loading 3D kidney model...
      </div>
    ),
  }
)

const HumanKidneyViewer = dynamic(
  () => import("../components/human-kidney-viewer"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full min-h-[330px] items-center justify-center text-teal-200">
        Loading kidney anatomy...
      </div>
    ),
  }
)

const DualKidneyMiniViewer = dynamic(
  () => import("../components/dual-kidney-mini-viewer"),
  {
    ssr: false,
    loading: () => (
      <div className="h-[190px] w-[190px] animate-pulse rounded-3xl bg-[#092431] sm:h-[230px] sm:w-[230px]" />
    ),
  }
)

interface Treatment {
  id: number
  number: string
  title: string
  subtitle: string
  description: string
  details: string[]
  icon: LucideIcon
}

const treatments: Treatment[] = [
  {
    id: 1,
    number: "01",
    title: "Chronic Kidney Disease",
    subtitle: "Protecting kidney function",
    description:
      "Comprehensive assessment and ongoing management of chronic kidney disease, with a focus on slowing progression and protecting overall health.",
    details: [
      "Assessment of kidney function and disease progression",
      "Review of blood and urine investigations",
      "Management of contributing health conditions",
      "Individualized monitoring and follow-up planning",
    ],
    icon: Activity,
  },
  {
    id: 2,
    number: "02",
    title: "Acute Kidney Injury",
    subtitle: "Timely kidney care",
    description:
      "Evaluation and management of sudden changes in kidney function, including identifying possible causes and monitoring recovery.",
    details: [
      "Evaluation of changes in kidney function",
      "Assessment of possible underlying causes",
      "Review of fluid balance and relevant investigations",
      "Follow-up monitoring during recovery",
    ],
    icon: HeartPulse,
  },
  {
    id: 3,
    number: "03",
    title: "Kidney Transplant Care",
    subtitle: "Care before and after transplant",
    description:
      "Specialist nephrology care for people undergoing kidney transplantation, including assessment and long-term post-transplant monitoring.",
    details: [
      "Pre-transplant medical assessment",
      "Post-transplant kidney function monitoring",
      "Review of immunosuppressive treatment",
      "Monitoring for transplant-related complications",
    ],
    icon: ShieldCheck,
  },
  {
    id: 4,
    number: "04",
    title: "Dialysis Care",
    subtitle: "Supporting patients through dialysis",
    description:
      "Nephrology consultation and ongoing care planning for patients who require dialysis as part of their kidney treatment.",
    details: [
      "Assessment of dialysis-related needs",
      "Hemodialysis care planning",
      "Monitoring of relevant laboratory results",
      "Management of associated kidney-related concerns",
    ],
    icon: Droplets,
  },
  {
    id: 5,
    number: "05",
    title: "Hypertension & Kidney Health",
    subtitle: "Managing blood pressure",
    description:
      "Evaluation of the relationship between high blood pressure and kidney health, with individualized management and monitoring.",
    details: [
      "Assessment of blood pressure and kidney function",
      "Evaluation of possible kidney-related hypertension",
      "Review of treatment response",
      "Long-term monitoring and risk reduction",
    ],
    icon: HeartPulse,
  },
  {
    id: 6,
    number: "06",
    title: "Diabetic Kidney Disease",
    subtitle: "Protecting kidneys in diabetes",
    description:
      "Assessment and management of kidney complications associated with diabetes, with an emphasis on early detection and ongoing monitoring.",
    details: [
      "Kidney function assessment",
      "Urine albumin evaluation",
      "Review of diabetes and blood pressure management",
      "Monitoring for changes in kidney health",
    ],
    icon: Microscope,
  },
  {
    id: 7,
    number: "07",
    title: "Glomerular Diseases",
    subtitle: "Specialist kidney evaluation",
    description:
      "Evaluation and management of conditions affecting the kidney's filtering units, based on clinical findings and relevant investigations.",
    details: [
      "Assessment of blood and protein in urine",
      "Review of relevant laboratory investigations",
      "Evaluation of suspected glomerular disorders",
      "Ongoing monitoring and treatment review",
    ],
    icon: Waves,
  },
  {
    id: 8,
    number: "08",
    title: "Electrolyte Disorders",
    subtitle: "Restoring internal balance",
    description:
      "Evaluation of disturbances in important body minerals and electrolytes that can affect kidney function and general health.",
    details: [
      "Assessment of sodium and potassium abnormalities",
      "Review of calcium and other electrolyte levels",
      "Evaluation of possible underlying causes",
      "Monitoring and individualized management",
    ],
    icon: Activity,
  },
]

const carePrinciples = [
  {
    icon: Stethoscope,
    title: "Specialist assessment",
    description:
      "Understanding each patient's medical history, symptoms and kidney health.",
  },
  {
    icon: Microscope,
    title: "Evidence-based evaluation",
    description:
      "Using appropriate investigations to support clinical decisions.",
  },
  {
    icon: HeartHandshake,
    title: "Individualized care",
    description:
      "Considering each patient's condition, needs and treatment goals.",
  },
  {
    icon: Clock3,
    title: "Ongoing follow-up",
    description:
      "Monitoring progress and reviewing care as health needs change.",
  },
]

export default function TreatmentsPage() {
  const [locale, setLocale] = useState<"en" | "ne">("en")
  const [expanded, setExpanded] = useState<number | null>(null)
  const reduceMotion = useReducedMotion()

  const isNepali = locale === "ne"

  const fadeUp = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduceMotion ? 0 : 0.65 },
    },
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#f5faf9] text-[#102b35]">
      <Navigation locale={locale} setLocale={setLocale} />

      {/* HERO */}
      <section className="relative min-h-[680px] overflow-hidden bg-[#071e2b] pt-32 pb-24 text-white md:pt-40">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_35%,rgba(13,148,136,0.38),transparent_50%),radial-gradient(ellipse_at_15%_90%,rgba(16,185,129,0.20),transparent_45%)]" />

        <div className="absolute -right-32 top-10 h-[450px] w-[450px] rounded-full border border-teal-300/10" />
        <div className="absolute -right-20 top-20 h-[330px] w-[330px] rounded-full border border-teal-300/10" />
        <div className="absolute -left-40 bottom-0 h-[400px] w-[400px] rounded-full bg-teal-400/10 blur-[100px]" />

        <motion.div
          animate={reduceMotion ? undefined : { y: [0, -16, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-[12%] top-[22%] hidden h-72 w-72 rounded-full border border-teal-200/20 bg-teal-300/5 blur-[1px] lg:block"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="relative z-10"
          >
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-teal-200/25 bg-white/5 px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-teal-200 backdrop-blur-md">
              <Sparkles size={15} />
              {isNepali ? "विशेषज्ञ मिर्गौला उपचार" : "Specialist Kidney Care"}
            </div>

            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-teal-300">
              {isNepali ? "उपचार र हेरचाह" : "Treatment & Care"}
            </p>

            <h1 className="max-w-3xl text-5xl font-bold leading-[1.08] tracking-tight md:text-7xl">
              {isNepali ? (
                <>
                  तपाईंको मिर्गौला
                  <span className="block bg-gradient-to-r from-teal-300 to-emerald-400 bg-clip-text text-transparent">
                    स्वास्थ्य, हाम्रो प्राथमिकता
                  </span>
                </>
              ) : (
                <>
                  Advanced Kidney
                  <span className="block bg-gradient-to-r from-teal-300 via-emerald-300 to-teal-100 bg-clip-text text-transparent">
                    Care & Treatment
                  </span>
                </>
              )}
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 md:text-lg">
              {isNepali
                ? "मिर्गौला सम्बन्धी विभिन्न अवस्थाहरूको मूल्याङ्कन, उपचार योजना र निरन्तर विशेषज्ञ हेरचाह।"
                : "Comprehensive nephrology consultation, individualized treatment planning and ongoing care for a wide range of kidney conditions."}
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#treatment-options"
                className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-teal-400 to-emerald-500 px-7 py-4 font-semibold text-[#06242d] shadow-lg shadow-teal-500/20 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-teal-400/30"
              >
                {isNepali ? "उपचारहरू हेर्नुहोस्" : "Explore Treatments"}
                <ArrowDown size={18} className="transition-transform group-hover:translate-y-1" />
              </a>

              <a
                href="/#consultation-locations"
                className="inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/5 px-7 py-4 font-semibold text-white backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:bg-white/10"
              >
                {isNepali ? "परामर्श स्थानहरू" : "Consultation Locations"}
                <ArrowUpRight size={18} />
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-6 text-sm text-slate-300">
              {["Nephrology", "Transplant Care", "Kidney Health"].map((item) => (
                <span key={item} className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-teal-300" />
                  {item}
                </span>
              ))}
            </div>
          </motion.div>

          {/* INTERACTIVE KIDNEY HERO VISUAL */}
          <motion.div
            initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9 }}
            className="relative mx-auto w-full max-w-xl"
          >
            {/* Ambient glow */}
            <div className="absolute inset-10 rounded-full bg-teal-400/20 blur-[100px]" />

          

            {/* Scanning rings */}
            <div className="absolute inset-[8%] rounded-full border border-teal-200/15 animate-pulse" />
            <div className="absolute inset-[17%] rounded-full border border-dashed border-teal-200/20" />

            {/* Main glass panel */}
            <div className="relative overflow-hidden rounded-[2.5rem] border border-teal-200/20 bg-gradient-to-br from-white/10 to-white/[0.02] p-5 shadow-2xl backdrop-blur-xl">
              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#123e4a] via-[#0b303c] to-[#071e2b]">
                {/* Grid background */}
                <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.12)_1px,transparent_1px)] [background-size:35px_35px]" />

                {/* Heading */}
                <div className="relative z-10 px-5 pt-7 text-center">
                  <span className="inline-flex items-center gap-2 rounded-full border border-teal-200/20 bg-teal-300/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.22em] text-teal-200">
                    <Activity size={13} />
                    Understanding Kidney Health
                  </span>

                  <h2 className="mt-4 text-2xl font-bold text-white md:text-3xl">
                    Your Kidneys,
                    <span className="text-teal-300"> Explained.</span>
                  </h2>

                  <p className="mt-2 text-xs leading-6 text-slate-300">
                    Explore kidney anatomy through an interactive 3D model.
                  </p>
                </div>

                {/* Main single-kidney 3D model */}
               <div className="relative z-10 mx-auto my-2 h-[330px] w-full md:h-[370px]">
  <HumanKidneyViewer />
</div>

                {/* Bottom label */}
                <div className="relative z-10 border-t border-white/10 px-5 py-4 text-center">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-teal-200">
                    Interactive 3D Anatomy
                  </p>
                  <p className="mt-1 text-xs text-slate-300">
                    Drag to rotate · Scroll to zoom
                  </p>
                </div>
              </div>
            </div>

            {/* Floating information cards */}
            <motion.div
              animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -left-3 top-[23%] z-20 hidden rounded-2xl border border-white/20 bg-white/95 p-3 shadow-xl sm:block"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-teal-50 p-3 text-teal-700">
                  <Activity size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#102b35]">Kidney Function</p>
                  <p className="text-[10px] text-slate-500">Function assessment</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={reduceMotion ? undefined : { y: [0, 8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity }}
              className="absolute -right-3 top-[40%] z-20 hidden rounded-2xl border border-white/20 bg-white/95 p-3 shadow-xl sm:block"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-emerald-50 p-3 text-emerald-700">
                  <Droplets size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#102b35]">Blood & Urine</p>
                  <p className="text-[10px] text-slate-500">Diagnostic evaluation</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={reduceMotion ? undefined : { y: [0, -7, 0] }}
              transition={{ duration: 4.2, repeat: Infinity }}
              className="absolute -left-3 bottom-[18%] z-20 hidden rounded-2xl border border-white/20 bg-white/95 p-3 shadow-xl sm:block"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-sky-50 p-3 text-sky-700">
                  <HeartPulse size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#102b35]">Blood Pressure</p>
                  <p className="text-[10px] text-slate-500">Kidney health monitoring</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={reduceMotion ? undefined : { y: [0, 8, 0] }}
              transition={{ duration: 4.7, repeat: Infinity }}
              className="absolute -right-3 bottom-[12%] z-20 hidden rounded-2xl border border-white/20 bg-white/95 p-3 shadow-xl sm:block"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-indigo-50 p-3 text-indigo-700">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#102b35]">Transplant Care</p>
                  <p className="text-[10px] text-slate-500">Specialist monitoring</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="relative overflow-hidden bg-white px-6 py-24">
        <div className="absolute -right-40 top-0 h-80 w-80 rounded-full bg-teal-100/50 blur-[100px]" />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="relative mx-auto max-w-4xl text-center"
        >
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-teal-700">
            A thoughtful approach to kidney health
          </span>
          <h2 className="mt-5 text-3xl font-bold leading-tight text-[#102b35] md:text-5xl">
            Every kidney condition deserves
            <span className="text-teal-600"> careful attention.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-slate-600">
            Kidney conditions can affect people differently. Care begins with
            understanding the individual condition, reviewing relevant
            investigations and discussing appropriate treatment options.
            The goal is to support kidney health through informed clinical
            decisions and continued monitoring.
          </p>
        </motion.div>
      </section>

      {/* TREATMENT CARDS */}
      <section
        id="treatment-options"
        className="relative overflow-hidden bg-[#eef7f5] px-6 py-24"
      >
        <div className="absolute -left-40 top-40 h-96 w-96 rounded-full bg-teal-200/30 blur-[110px]" />
        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-emerald-200/30 blur-[110px]" />

        <div className="relative mx-auto max-w-7xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-teal-700">
                Areas of treatment
              </p>
              <h2 className="mt-4 text-4xl font-bold text-[#102b35] md:text-5xl">
                Specialized Kidney Care
              </h2>
              <p className="mt-4 max-w-xl leading-7 text-slate-600">
                Explore the kidney conditions and treatment areas covered
                through specialist nephrology consultation.
              </p>
            </div>
            <span className="text-sm font-semibold text-teal-800">
              08 Areas of Care
            </span>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {treatments.map((treatment, index) => {
              const Icon = treatment.icon
              const isExpanded = expanded === treatment.id

              return (
                <motion.article
                  key={treatment.id}
                  initial={{ opacity: 0, y: reduceMotion ? 0 : 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: index * 0.06 }}
                  whileHover={reduceMotion ? undefined : { y: -8 }}
                  className={`group relative overflow-hidden rounded-[1.8rem] border bg-white p-7 shadow-sm transition-all duration-300 ${
                    isExpanded
                      ? "border-teal-400 shadow-xl shadow-teal-900/10"
                      : "border-teal-900/5 hover:border-teal-300 hover:shadow-xl hover:shadow-teal-900/10"
                  }`}
                >
                  <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-teal-100/50 blur-2xl transition-all duration-500 group-hover:bg-teal-200/70" />

                  <div className="relative">
                    <div className="flex items-start justify-between">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#e1f7f3] to-[#c8eee6] text-teal-800 transition duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-teal-500/20">
                        <Icon size={27} strokeWidth={1.7} />
                      </div>
                      <span className="text-sm font-bold tracking-widest text-slate-300">
                        {treatment.number}
                      </span>
                    </div>

                    <h3 className="mt-7 text-xl font-bold text-[#102b35]">
                      {treatment.title}
                    </h3>
                    <p className="mt-2 text-sm font-semibold text-teal-700">
                      {treatment.subtitle}
                    </p>
                    <p className="mt-4 min-h-[96px] text-sm leading-7 text-slate-600">
                      {treatment.description}
                    </p>

                    <button
                      type="button"
                      onClick={() => setExpanded(isExpanded ? null : treatment.id)}
                      aria-expanded={isExpanded}
                      className="mt-5 flex w-full items-center justify-between border-t border-slate-100 pt-5 text-sm font-bold text-teal-800 transition-colors hover:text-emerald-700"
                    >
                      {isExpanded ? "Show less" : "Explore care details"}
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-50 transition group-hover:bg-teal-100">
                        {isExpanded ? <Minus size={17} /> : <Plus size={17} />}
                      </span>
                    </button>

                    <motion.div
                      initial={false}
                      animate={{
                        height: isExpanded ? "auto" : 0,
                        opacity: isExpanded ? 1 : 0,
                      }}
                      transition={{ duration: reduceMotion ? 0 : 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-teal-100 pt-5">
                        <p className="mb-4 text-xs font-bold uppercase tracking-widest text-slate-500">
                          Care may include
                        </p>
                        <ul className="space-y-3">
                          {treatment.details.map((detail) => (
                            <li
                              key={detail}
                              className="flex items-start gap-2 text-sm leading-6 text-slate-600"
                            >
                              <CheckCircle2 size={17} className="mt-1 shrink-0 text-teal-600" />
                              {detail}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>

      {/* INTERACTIVE 3D KIDNEY MODEL */}
      <section className="relative overflow-hidden bg-[#071e2b] px-6 py-24 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(13,148,136,0.20),transparent_65%)]" />

        <div className="relative mx-auto max-w-7xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mx-auto mb-12 max-w-3xl text-center"
          >
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-teal-300">
              Explore kidney anatomy
            </p>
            <h2 className="mt-5 text-4xl font-bold md:text-5xl">
              Discover the kidney in
              <span className="text-teal-300"> 3D.</span>
            </h2>
            <p className="mt-5 leading-8 text-slate-300">
              Explore an interactive three-dimensional kidney model to get a
              closer look at kidney anatomy and its important structures.
            </p>
          </motion.div>

          <div className="overflow-hidden rounded-[2rem] border border-teal-300/20 bg-[#0b2633] p-3 shadow-2xl shadow-teal-950/30 md:p-6">
            <Kidney3DViewer />
          </div>

          <p className="mt-5 text-center text-xs leading-6 text-slate-400">
            Educational visualization only. The model is intended to help
            explain kidney anatomy and is not a diagnostic tool.
          </p>
        </div>
      </section>

      {/* CARE APPROACH */}
      <section className="relative overflow-hidden bg-[#092431] px-6 py-24 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(13,148,136,0.25),transparent_60%)]" />

        <div className="relative mx-auto max-w-7xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mx-auto mb-16 max-w-3xl text-center"
          >
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-teal-300">
              Our approach
            </p>
            <h2 className="mt-5 text-4xl font-bold md:text-5xl">
              Care that looks at
              <span className="text-teal-300"> the whole picture.</span>
            </h2>
            <p className="mt-5 leading-8 text-slate-300">
              Good kidney care involves more than treating a single test
              result. It requires understanding the patient and monitoring
              their health over time.
            </p>
          </motion.div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {carePrinciples.map((principle, index) => {
              const Icon = principle.icon

              return (
                <motion.div
                  key={principle.title}
                  initial={{ opacity: 0, y: reduceMotion ? 0 : 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={reduceMotion ? undefined : { y: -7 }}
                  className="rounded-3xl border border-white/10 bg-white/[0.06] p-7 backdrop-blur-md transition-colors hover:border-teal-300/40 hover:bg-white/[0.10]"
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-300/10 text-teal-300">
                    <Icon size={27} />
                  </div>
                  <h3 className="text-lg font-bold">{principle.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300">
                    {principle.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CONSULTATION CTA */}
      <section className="relative overflow-hidden bg-white px-6 py-24">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#0b3441] via-[#075b60] to-[#087e68] px-7 py-14 text-center text-white shadow-2xl shadow-teal-900/15 md:px-16 md:py-20">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10">
              <Stethoscope size={30} className="text-teal-100" />
            </div>

            <h2 className="mt-7 text-3xl font-bold md:text-5xl">
              Take the next step towards better kidney health.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl leading-8 text-teal-50/80">
              Find consultation locations and hospital schedules for
              Dr. Anurag Prasad Singh across Kathmandu and Birgunj.
            </p>

            <a
              href="/#consultation-locations"
              className="group mt-9 inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 font-bold text-[#075b60] shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              View Consultation Locations
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* DISCLAIMER */}
      <section className="bg-[#f5faf9] px-6 py-8">
        <div className="mx-auto flex max-w-5xl items-start gap-3 rounded-2xl border border-slate-200 bg-white p-5">
          <ShieldCheck className="mt-1 shrink-0 text-teal-700" size={21} />
          <p className="text-xs leading-6 text-slate-500">
            The information on this page is for general educational purposes
            and does not replace an individual medical consultation.
            Treatment decisions depend on clinical assessment and the
            patient's specific medical condition.
          </p>
        </div>
      </section>

      <Footer locale={locale} />
    </main>
  )
}