import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  GraduationCap,
  HeartPulse,
  Microscope,
  ShieldCheck,
  Stethoscope,
  Globe2,
  Activity,
  Users,
  MapPin,
  Sparkles,
} from "lucide-react";
import { Navigation } from "../components/navigation";
import { Footer } from "../components/footer";
import { useState } from "react";
import {Presentation} from "lucide-react"
const education = [
  {
    degree: "DM in Nephrology",
    institution:
      "Bir Hospital, National Academy of Medical Sciences",
    period: "2020 – 2023",
  },
  {
    degree: "MD in Internal Medicine",
    institution:
      "National Medical College and Teaching Hospital, Tribhuvan University",
    period: "2015 – 2018",
  },
  {
    degree: "MBBS",
    institution:
      "Kathmandu Medical College, Kathmandu University",
    period: "2004 – 2009",
  },
];

const experience = [
  {
    role: "Consultant Nephrologist",
    hospital:
      "Shahid Dharmabhakta National Transplant Center, Bhaktapur",
    period: "2025 – Present",
    details: [
      "Inpatient and outpatient nephrology care",
      "Pre- and post-kidney transplant management",
      "Transplant assessment and kidney biopsies",
      "Dialysis catheter procedures and peritoneal dialysis care",
    ],
  },
  {
    role: "Consultant Nephrologist",
    hospital: "Narayani Hospital, Birgunj",
    period: "December 2023 – January 2025",
    details: [
      "Managed acute and chronic kidney diseases",
      "Supervised hemodialysis services",
      "Served as the first nephrologist at the centre",
    ],
  },
  {
    role: "Lecturer",
    hospital: "College of Medical Sciences – Teaching Hospital",
    period: "2018 – 2020",
    details: [
      "Clinical care and medical education",
      "Teaching and mentorship of medical students",
      "Dialysis unit supervision",
    ],
  },
];

const expertise = [
  "Kidney transplantation and pre-/post-transplant care",
  "Peritoneal dialysis",
  "Hemodialysis and renal replacement therapy",
  "Chronic Kidney Disease (CKD)",
  "Acute Kidney Injury (AKI)",
  "Kidney biopsy and related procedures",
  "Transplant immunologic assessment",
  "HLA typing, DSA and crossmatch interpretation",
];

const publications = [
  {
    title:
      "Profile of Acute Kidney Injury in Patients with COVID-19 Infection",
    journal: "Journal of Chitwan Medical College",
    year: "2023",
    detail: "Volume 13, Issue 2, Issue 44",
  },
  {
    title:
      "Acute Kidney Injury in Patients Using Polyethylene Glycol as Bowel Cleansing Agent for Colonoscopy",
    journal: "Nepalese Medical Journal",
    year: "2022",
    detail: "Volume 5, pages 571–576",
  },
];

const memberships = [
  "Nepal Medical Association (NMA) — Lifetime Member",
  "Nepal Society of Nephrology (NSN) — Lifetime Member",
  "International Society of Nephrology (ISN) — Member",
  "International Society for Peritoneal Dialysis (ISPD) — Member",
];

const fellowshipImages = [
  {
    src: "/image/fellowship-colleagues.jpeg",
    title: "International Collaboration",
    description:
      "Professional interactions and academic exchange during fellowship training in Thailand.",
  },
  {
    src: "/image/fellowship-procedure%20(1).jpeg",
    title: "Clinical Training",
    description:
      "Clinical learning and procedural exposure in a specialist medical environment.",
  },
  {
    src: "/image/fellowship-team.jpeg",
    title: "Fellowship Team",
    description:
      "Learning and collaboration with the international medical team.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

export default function AboutPage() {
  const [locale, setLocale] = useState<"en" | "ne">("en");
  const reduceMotion = useReducedMotion();

  const reveal = reduceMotion
    ? {}
    : {
        initial: "hidden",
        whileInView: "visible",
        viewport: { once: true, amount: 0.12 },
        variants: fadeUp,
        transition: { duration: 0.65, ease: "easeOut" as const },
      };

 return (
  <main className="overflow-hidden bg-[#f5f9f8] text-[#102c3c]">
    <Navigation locale={locale} setLocale={setLocale} />
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#061b29] text-white">
        {/* Kidney technology background image */}
        <div className="absolute inset-0 -z-20">
          <Image
            src="/image/kidney-technology.jpeg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-45"
          />
        </div>

        {/* Dark overlays keep the background visible but protect readability */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#061b29]/95 via-[#082638]/85 to-[#061b29]/55" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#061b29] via-transparent to-[#061b29]/30" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_75%_35%,rgba(33,196,145,0.24),transparent_35%)]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 sm:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:px-12 lg:py-28">
          <motion.div {...reveal} className="relative z-10">
            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-emerald-200/30 bg-emerald-300/10 px-5 py-3 text-xs font-bold uppercase tracking-[0.18em] text-emerald-100 backdrop-blur-md">
              <Stethoscope size={16} />
              About the Specialist
            </div>

            <p className="mb-3 text-lg font-medium text-emerald-300">
              Meet
            </p>

            <h1 className="max-w-[14ch] text-5xl font-extrabold leading-[1.06] tracking-tight sm:text-6xl lg:text-7xl">
              Dr. Anurag
              <span className="mt-1 block text-emerald-300">
                Prasad Singh
              </span>
            </h1>

            <p className="mt-8 text-xl font-semibold text-white sm:text-2xl">
              Nephrologist &amp; Transplant Physician
            </p>

            <p className="mt-5 max-w-xl text-base leading-8 text-slate-200 sm:text-lg">
              Dedicated to kidney health, transplant care and
              improving access to renal replacement therapy in
              Nepal.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {["MBBS", "MD Internal Medicine", "DM Nephrology"].map(
                (item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm font-semibold text-white shadow-lg backdrop-blur-md"
                  >
                    <ShieldCheck
                      size={17}
                      className="text-emerald-300"
                    />
                    {item}
                  </div>
                )
              )}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#research"
                className="inline-flex items-center gap-3 rounded-full bg-emerald-500 px-6 py-4 font-semibold text-white shadow-xl shadow-emerald-950/40 transition duration-300 hover:-translate-y-1 hover:bg-emerald-400"
              >
                <BookOpen size={19} />
                View Research
                <ArrowRight size={17} />
              </a>

              <a
                href="#professional-journey"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-4 font-semibold text-white transition hover:bg-white/10"
              >
                Discover more
                <ArrowDown size={17} />
              </a>
            </div>
          </motion.div>

          {/* Portrait */}
          <motion.div
            {...reveal}
            transition={{ duration: 0.8, delay: 0.12 }}
            className="relative mx-auto w-full max-w-[430px]"
          >
            <div className="absolute -inset-5 rounded-[2.5rem] bg-emerald-400/25 blur-3xl" />

            <div className="absolute -right-5 -top-5 h-28 w-28 rounded-full border border-emerald-300/30 bg-emerald-300/10 blur-sm" />
<div className="relative overflow-hidden rounded-[2rem] border border-white/20 bg-white p-3 shadow-2xl shadow-black/30">
  <div className="relative h-[560px] overflow-hidden rounded-[1.5rem] bg-[#edf2f0] sm:h-[610px]">
    <Image
      src="/image/dr-anurag-portrait.jpeg"
      alt="Dr. Anurag Prasad Singh, Nephrologist and Transplant Physician"
      fill
      priority
      sizes="(max-width: 768px) 100vw, 470px"
      className="object-cover object-[center_15%]"
    />
  </div>


              <div className="px-5 pb-5 pt-5 text-[#102c3c]">
                <p className="text-xl font-extrabold">
                  Dr. Anurag Prasad Singh
                </p>
                <p className="mt-1 text-sm font-medium text-slate-500">
                  MBBS · MD · DM Nephrology
                </p>
              </div>
            </div>

            <div className="absolute bottom-24 -left-5 flex items-center gap-3 rounded-2xl border border-white/15 bg-[#103c4b] px-5 py-4 text-white shadow-xl sm:-left-10">
              <div className="rounded-xl bg-emerald-400/15 p-3">
                <HeartPulse
                  size={25}
                  className="text-emerald-300"
                />
              </div>
              <div>
                <p className="font-bold">Specialist Care</p>
                <p className="text-xs text-slate-300">
                  Kidney &amp; Transplant
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-300/70 to-transparent" />
      </section>

     {/* INTRODUCTION */}
<section className="relative isolate overflow-hidden bg-[#071d2b] py-24 text-white sm:py-28">
  <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_15%_30%,rgba(22,135,106,0.2),transparent_40%)]" />
  <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.05] [background-image:linear-gradient(rgba(255,255,255,0.4)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.4)_1px,transparent_1px)] [background-size:50px_50px]" />

  <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
    <motion.div {...reveal}>
      <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-300/25 bg-emerald-300/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-emerald-200">
        <HeartPulse size={16} />
        Professional Profile
      </div>

      <div className="grid items-end gap-8 lg:grid-cols-[1fr_0.8fr]">
        <h2 className="max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
          Advancing Kidney Care Through
          <span className="block text-emerald-300">
            Expertise &amp; Compassion.
          </span>
        </h2>

        <p className="max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
          A professional journey shaped by clinical nephrology,
          transplant medicine, medical education and research,
          with a commitment to improving kidney care in Nepal.
        </p>
      </div>
    </motion.div>

    {/* THREE IMAGE BACKGROUND CARDS */}
    <div className="mt-16 grid gap-5 md:grid-cols-3">
      {[
        {
          image: "/image/clinical-bg.jpeg",
          number: "01",
          title: "Clinical Nephrology",
          description:
            "Experience in caring for patients with complex kidney conditions and supporting them through different stages of kidney care.",
          icon: <Stethoscope size={27} />,
        },
        {
          image: "/image/transplant-bg.jpeg",
          number: "02",
          title: "Transplant Medicine",
          description:
            "Specialist focus on kidney transplantation, including assessment and care before and after transplantation.",
          icon: <HeartPulse size={27} />,
        },
        {
          image: "/image/research-bg.jpeg",
          number: "03",
          title: "Research & Education",
          description:
            "Professional involvement in medical education, research and the development of nephrology practice.",
          icon: <Microscope size={27} />,
        },
      ].map((item, index) => (
        <motion.div
          key={item.title}
          {...reveal}
          transition={{
            duration: 0.55,
            delay: reduceMotion ? 0 : index * 0.12,
          }}
          className="group relative isolate min-h-[320px] overflow-hidden rounded-3xl border border-white/20 shadow-xl transition duration-500 hover:-translate-y-2 hover:border-emerald-300/60 hover:shadow-2xl"
        >
          <Image
            src={item.image}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="absolute inset-0 -z-20 object-cover transition duration-700 group-hover:scale-110"
          />

         <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#041722]/95 via-[#082638]/65 to-[#082638]/45 transition duration-500 group-hover:from-[#041722]/85 group-hover:via-[#082638]/55" />

          <div className="absolute right-6 top-5 text-5xl font-black text-white/25">
            {item.number}
          </div>

          <div className="relative flex h-full min-h-[320px] flex-col justify-end p-7 sm:p-8">
            <div className="mb-7 inline-flex w-fit rounded-2xl border border-white/30 bg-white/10 p-4 text-emerald-200 backdrop-blur-md transition group-hover:bg-emerald-400 group-hover:text-[#071d2b]">
              {item.icon}
            </div>

            <h3 className="text-xl font-bold text-white sm:text-2xl">
              {item.title}
            </h3>

            <p className="mt-4 text-sm leading-7 text-slate-200">
              {item.description}
            </p>

            <div className="mt-6 h-1 w-12 rounded-full bg-emerald-400 transition-all duration-500 group-hover:w-20" />
          </div>
        </motion.div>
      ))}
    </div>

    {/* FOURTH WIDE IMAGE BACKGROUND BOX */}
    <motion.div
      {...reveal}
      className="group relative isolate mt-8 overflow-hidden rounded-3xl border border-emerald-200/40 shadow-2xl"
    >
      <Image
        src="/image/kidney-technology.jpeg"
        alt=""
        fill
        sizes="100vw"
        className="absolute inset-0 -z-20 object-cover transition duration-700 group-hover:scale-105"
      />

      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#07534e]/95 via-[#103b49]/90 to-[#102d40]/75" />

      <div className="relative grid gap-7 p-8 sm:p-10 lg:grid-cols-[auto_1fr] lg:items-center lg:p-12">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-emerald-200 backdrop-blur-md">
          <Globe2 size={32} />
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-200">
            A Focus on Kidney Care in Nepal
          </p>

          <h3 className="mt-3 max-w-4xl text-2xl font-bold leading-snug text-white sm:text-3xl">
            Expanding access to peritoneal dialysis and strengthening
            kidney replacement therapy services.
          </h3>

          <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-200 sm:text-base">
            Dr. Singh is particularly interested in sustainable
            peritoneal dialysis programmes and improving access to
            renal replacement therapy in resource-limited settings
            across Nepal.
          </p>
        </div>
      </div>
    </motion.div>
  </div>
</section>

    {/* PROFESSIONAL JOURNEY */}
<section
  id="professional-journey"
  className="relative isolate overflow-hidden bg-[#f3f7f6] py-24 sm:py-28"
>
  {/* Medical technology background */}
  <div className="absolute inset-0 -z-20">
    <Image
      src="/image/medical-tech-bg.jpeg"
      alt="Medical technology background"
      fill
      sizes="100vw"
      className="object-cover opacity-50"
    />
  </div>

  {/* Soft overlay for readability */}
  <div className="absolute inset-0 -z-10 bg-white/20" />

  <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-emerald-100/40 blur-3xl" />
  <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-cyan-100/40 blur-3xl" />
  

  <div className="relative mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">

    {/* SECTION INTRO */}
    <motion.div {...reveal} className="mb-14">
      <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-emerald-800 shadow-sm">
        <GraduationCap size={15} />
        Career &amp; Education
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr] lg:items-end">
        <h2 className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight text-[#102c3c] sm:text-5xl">
          A journey built on
          <span className="block text-emerald-700">
            knowledge &amp; experience.
          </span>
        </h2>

        <p className="max-w-xl text-base leading-8 text-slate-600 lg:pb-2">
          From medical education to specialist nephrology practice,
          each stage has contributed to a commitment to better kidney
          care and transplant medicine.
        </p>
      </div>
    </motion.div>

    {/* EDUCATION AND EXPERIENCE */}
    <div className="grid items-start gap-6 lg:grid-cols-2 lg:gap-8">

      {/* EDUCATION PANEL */}
      <motion.div
        {...reveal}
        className="relative overflow-hidden rounded-[2rem] bg-[#102c3c] p-7 text-white shadow-[0_24px_70px_rgba(16,44,60,0.16)] sm:p-9"
      >
        <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full border border-white/10" />

        <div className="relative">
          <div className="mb-9 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-emerald-400/15 p-3 text-emerald-300">
                <GraduationCap size={25} />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-300">
                  Academic Foundation
                </p>
                <h3 className="mt-1 text-2xl font-bold">Education</h3>
              </div>
            </div>
            <span className="text-4xl font-black text-white/10">01</span>
          </div>

          <div className="space-y-4">
            {education.map((item, index) => (
              <div
                key={item.degree}
                className="group relative rounded-2xl border border-white/10 bg-white/[0.055] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300/50 hover:bg-white/[0.10]"
              >
                <div className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-400/15 text-xs font-bold text-emerald-300">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="min-w-0 flex-1">
                    <h4 className="text-lg font-bold text-white">
                      {item.degree}
                    </h4>

                    <p className="mt-2 text-sm leading-6 text-slate-300">
                      {item.institution}
                    </p>

                    <span className="mt-4 inline-flex rounded-full border border-emerald-300/25 bg-emerald-300/10 px-3 py-1 text-xs font-semibold text-emerald-200">
                      {item.period}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-7 border-t border-white/10 pt-5">
            <p className="text-xs font-medium leading-6 text-slate-400">
              Academic training in medicine and specialised nephrology.
            </p>
          </div>
        </div>
      </motion.div>

      {/* EXPERIENCE TIMELINE */}
      <motion.div
        {...reveal}
        className="relative overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white p-7 shadow-[0_24px_70px_rgba(16,44,60,0.07)] sm:p-9"
      >
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-emerald-50/80 blur-2xl" />

        <div className="relative">
          <div className="mb-10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-emerald-50 p-3 text-emerald-700">
                <Briefcase size={25} />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-700">
                  Clinical Practice
                </p>
                <h3 className="mt-1 text-2xl font-bold text-[#102c3c]">
                  Experience
                </h3>
              </div>
            </div>
            <span className="text-4xl font-black text-slate-100">02</span>
          </div>

          <div className="relative space-y-9">
            {/* Timeline line */}
            <div className="absolute bottom-6 left-[19px] top-5 w-px bg-gradient-to-b from-emerald-400 via-emerald-200 to-slate-100" />

            {experience.map((item, index) => (
              <motion.div
                key={`${item.hospital}-${index}`}
                {...reveal}
                transition={{
                  duration: 0.5,
                  delay: reduceMotion ? 0 : index * 0.08,
                }}
                className="group relative pl-14"
              >
                {/* Timeline marker */}
                <div className="absolute left-0 top-0 z-10 flex h-10 w-10 items-center justify-center rounded-xl border-4 border-white bg-[#102c3c] text-[11px] font-bold text-emerald-200 shadow-md transition-colors duration-300 group-hover:bg-emerald-600">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="rounded-2xl border border-slate-100 bg-[#f8fbfa] p-5 transition-all duration-300 group-hover:border-emerald-200 group-hover:bg-white group-hover:shadow-lg">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-700">
                      {index === 0
                        ? "Current Position"
                        : "Previous Experience"}
                    </p>

                    {index === 0 && (
                      <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-800">
                        Present
                      </span>
                    )}
                  </div>

                  <h4 className="mt-3 text-lg font-bold leading-snug text-[#102c3c]">
                    {item.role}
                  </h4>

                  <p className="mt-2 text-sm font-medium leading-6 text-slate-600">
                    {item.hospital}
                  </p>

                  <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-white px-3 py-1.5 text-xs font-semibold text-emerald-800">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    {item.period}
                  </div>

                  <ul className="mt-5 space-y-2.5 border-t border-slate-200 pt-4">
                    {item.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex gap-3 text-sm leading-6 text-slate-600"
                      >
                        <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>

    {/* CLOSING STATEMENT */}
    <motion.div
      {...reveal}
      className="mt-8 flex flex-col gap-4 rounded-3xl border border-emerald-200/80 bg-gradient-to-r from-emerald-50 via-white to-cyan-50 p-6 sm:flex-row sm:items-center sm:p-8"
    >
      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#102c3c] text-emerald-300">
        <HeartPulse size={27} />
      </div>

      <div>
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">
          The Purpose Behind the Practice
        </p>
        <h3 className="mt-2 text-xl font-bold leading-snug text-[#102c3c] sm:text-2xl">
          Advancing kidney care through clinical expertise,
          education and compassionate care.
        </h3>
      </div>
    </motion.div>

  </div>
</section>

   {/* CLINICAL EXPERTISE */}
<section className="relative overflow-hidden bg-[#102c3c] py-24 text-white sm:py-28">
  <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-emerald-400/10 blur-3xl" />
  <div className="pointer-events-none absolute -bottom-40 -left-40 h-[450px] w-[450px] rounded-full bg-cyan-400/10 blur-3xl" />

  <div className="relative mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
    <motion.div
      {...reveal}
      className="mb-14 grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-end"
    >
      <div>
        <p className="mb-5 inline-flex items-center gap-3 rounded-full border border-emerald-300/30 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-emerald-200">
          <span className="h-2 w-2 rounded-full bg-emerald-300" />
          Areas of Practice
        </p>
        <h2 className="max-w-2xl text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
          Specialised care for every stage of{" "}
          <span className="text-emerald-300">kidney health.</span>
        </h2>
      </div>

      <p className="max-w-lg pb-2 text-base leading-8 text-slate-300">
        Clinical expertise spanning kidney transplantation, dialysis
        therapies and the diagnosis and management of complex kidney
        conditions.
      </p>
    </motion.div>

    <div className="grid auto-rows-[minmax(170px,auto)] gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {expertise.map((item, index) => (
        <motion.div
          key={item}
          {...reveal}
          transition={{
            duration: 0.5,
            delay: reduceMotion ? 0 : index * 0.06,
          }}
          className={`group relative flex min-h-[190px] flex-col justify-between overflow-hidden rounded-[24px] border border-white/15 bg-white/[0.055] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-emerald-300/60 hover:bg-white/[0.10] hover:shadow-[0_20px_60px_rgba(0,0,0,0.2)] ${
            index === 0
              ? "lg:col-span-2 lg:row-span-2 lg:min-h-[390px] lg:p-9"
              : ""
          }`}
        >
          <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full border border-white/10 transition-transform duration-700 group-hover:scale-125" />

          <div className="relative flex items-start justify-between">
            <div className="rounded-xl border border-emerald-200/20 bg-emerald-300/10 p-3 text-emerald-200 transition-colors duration-300 group-hover:bg-emerald-300 group-hover:text-[#102c3c]">
              <Activity size={22} />
            </div>
            <span className="text-3xl font-light tracking-tight text-white/35">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          <div className="relative mt-8">
            <h3
              className={`max-w-sm font-bold leading-snug text-white ${
                index === 0 ? "text-2xl sm:text-3xl" : "text-lg"
              }`}
            >
              {item}
            </h3>
            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-200/60">
              {index === 0 ? "Transplant medicine" : "Clinical speciality"}
            </p>
          </div>
        </motion.div>
      ))}
    </div>

    <motion.div
      {...reveal}
      className="mt-8 flex flex-col gap-4 rounded-[24px] border border-emerald-200/20 bg-emerald-300/[0.08] p-6 sm:flex-row sm:items-center sm:p-8"
    >
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-300/15 text-emerald-200">
        <HeartPulse size={24} />
      </div>
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-200">
          A patient-centred approach
        </p>
        <p className="mt-2 text-lg font-semibold leading-relaxed text-white sm:text-xl">
          Personalised kidney care, guided by clinical expertise and a
          commitment to better outcomes.
        </p>
      </div>
    </motion.div>
  </div>
</section>

      {/* FELLOWSHIP */}
      <section className="relative overflow-hidden bg-[#071d2b] py-20 text-white sm:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_90%_10%,rgba(22,135,106,0.22),transparent_35%)]" />
        <div className="relative mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
          <motion.div {...reveal} className="mb-12">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-300/25 bg-emerald-300/10 px-4 py-2 text-sm font-semibold text-emerald-200">
              <Globe2 size={17} />
              International Training
            </div>

            <h2 className="text-3xl font-extrabold sm:text-4xl">
              Fellowship Training in Thailand
            </h2>

            <p className="mt-4 max-w-3xl leading-8 text-slate-300">
              ISPD Fellowship Training at King Chulalongkorn
              Memorial Hospital, Thailand, providing an
              opportunity for international clinical learning
              and professional collaboration.
            </p>
          </motion.div>

          <motion.div
            {...reveal}
            className="mb-10 flex flex-col gap-5 rounded-2xl border border-white/10 bg-white/[0.07] p-6 shadow-xl backdrop-blur-sm sm:flex-row sm:items-center sm:p-8"
          >
            <div className="rounded-2xl bg-emerald-400/15 p-4 text-emerald-300">
              <Award size={32} />
            </div>
            <div>
              <h3 className="text-xl font-bold">
                King Chulalongkorn Memorial Hospital
              </h3>
              <p className="mt-2 text-sm text-slate-300">
                Bangkok, Thailand · ISPD Fellowship Training
              </p>
            </div>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-3">
            {fellowshipImages.map((item, index) => (
              <motion.div
                key={item.title}
                {...reveal}
                transition={{
                  duration: 0.6,
                  delay: reduceMotion ? 0 : index * 0.1,
                }}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.06] shadow-lg transition duration-300 hover:-translate-y-2 hover:border-emerald-300/40 hover:shadow-2xl"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071d2b]/70 via-transparent to-transparent" />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

     {/* RESEARCH & PUBLICATIONS */}
<section
  id="research"
  className="relative overflow-hidden bg-[#f3f7f6] py-24 sm:py-28"
>
  <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-emerald-100/60 blur-3xl" />
  <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-cyan-100/40 blur-3xl" />

  <div className="relative mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
    <motion.div {...reveal} className="mb-14">
      <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-emerald-800 shadow-sm">
        <Microscope size={15} />
        Academic Work
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr] lg:items-end">
        <div>
          <h2 className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight text-[#102c3c] sm:text-5xl">
            Research that
            <span className="block text-emerald-700">
              advances kidney care.
            </span>
          </h2>
        </div>

        <p className="max-w-xl text-base leading-8 text-slate-600 lg:pb-2">
          Academic contributions, clinical research and
          professional interests focused on improving
          nephrology practice and kidney care.
        </p>
      </div>
    </motion.div>

    {/* PUBLICATIONS */}
    <div className="mb-16">
      <div className="mb-6 flex items-center justify-between">
        <h3 className="text-2xl font-bold text-[#102c3c]">
          Selected Publications
        </h3>
        <span className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">
          Published Research
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {publications.map((item, index) => (
          <motion.article
            key={item.title}
            {...reveal}
            transition={{
              duration: 0.5,
              delay: reduceMotion ? 0 : index * 0.1,
            }}
            className="group relative overflow-hidden rounded-[1.75rem] border border-white bg-[#102c3c] p-7 text-white shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl sm:p-9"
          >
            <div className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full border border-white/10 transition duration-500 group-hover:scale-110" />
            <div className="pointer-events-none absolute -right-7 -top-7 h-32 w-32 rounded-full border border-white/10" />

            <div className="relative">
              <div className="mb-9 flex items-center justify-between">
                <span className="rounded-full border border-emerald-300/30 bg-emerald-300/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-emerald-200">
                  Publication 0{index + 1}
                </span>

                <div className="rounded-xl bg-white/10 p-3 text-emerald-300">
                  <BookOpen size={22} />
                </div>
              </div>

              <h4 className="max-w-xl text-xl font-bold leading-8 text-white sm:text-2xl">
                {item.title}
              </h4>

              <div className="mt-8 border-t border-white/15 pt-6">
                <p className="font-semibold text-emerald-300">
                  {item.journal}
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  {item.year} <span className="px-2 text-emerald-400">•</span>
                  {item.detail}
                </p>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>

    {/* RESEARCH INTERESTS + MEMBERSHIPS */}
    <div className="grid gap-8 lg:grid-cols-2">
      <motion.div
        {...reveal}
        className="rounded-[1.75rem] border border-slate-200 bg-white p-7 shadow-sm sm:p-9"
      >
        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">
              Areas of Focus
            </p>
            <h3 className="mt-2 text-2xl font-bold text-[#102c3c]">
              Research Interests
            </h3>
          </div>

          <div className="rounded-2xl bg-emerald-50 p-3 text-emerald-700">
            <Microscope size={24} />
          </div>
        </div>

        <div className="space-y-3">
          {[
            "Peritoneal dialysis outcomes",
            "Infection prevention in dialysis",
            "Sustainable peritoneal dialysis programmes in resource-limited regions of Nepal",
            "Long-term contribution to a PD-First approach in Nepal",
          ].map((item, index) => (
            <div
              key={item}
              className="flex items-start gap-4 rounded-xl bg-[#f3f7f6] p-4 transition duration-300 hover:bg-emerald-50"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#102c3c] text-xs font-bold text-emerald-200">
                0{index + 1}
              </span>
              <p className="pt-1 text-sm font-medium leading-6 text-slate-700">
                {item}
              </p>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div
        {...reveal}
        className="relative overflow-hidden rounded-[1.75rem] bg-[#102c3c] p-7 text-white shadow-xl sm:p-9"
      >
        <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full border border-white/10" />

        <div className="relative">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-300">
                Professional Associations
              </p>
              <h3 className="mt-2 text-2xl font-bold">
                Memberships
              </h3>
            </div>

            <div className="rounded-2xl bg-emerald-300/10 p-3 text-emerald-300">
              <ShieldCheck size={24} />
            </div>
          </div>

          <div className="space-y-3">
            {memberships.map((item, index) => (
              <div
                key={item}
                className="flex items-start gap-4 rounded-xl border border-white/10 bg-white/[0.06] p-4 transition duration-300 hover:border-emerald-300/40 hover:bg-white/10"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-300/15 text-emerald-200">
                  <ShieldCheck size={16} />
                </div>

                <p className="pt-1 text-sm font-medium leading-6 text-slate-200">
                  {item}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-7 border-t border-white/10 pt-6">
            <p className="text-sm leading-7 text-slate-300">
              Professional engagement in national and
              international nephrology communities.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  </div>
</section>
   {/* ACADEMIC CONTRIBUTIONS */}
<section className="relative overflow-hidden bg-[#102c3c] py-24 sm:py-28">
  {/* Background accents */}
  <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-cyan-400/10 blur-3xl" />
  <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-emerald-400/10 blur-3xl" />

  <div className="relative mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
    <motion.div
      {...reveal}
      className="mb-14 grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-end"
    >
      <div>
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-emerald-200">
          <Users size={15} />
          Beyond Clinical Practice
        </div>

        <h2 className="max-w-2xl text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
          Contributing beyond
          <span className="block text-emerald-300">
            clinical practice.
          </span>
        </h2>
      </div>

      <p className="max-w-xl text-base leading-8 text-slate-300 lg:pb-2">
        Engagement in medical education, scientific conferences
        and professional activities supporting the nephrology
        community.
      </p>
    </motion.div>

    <div className="grid gap-5 md:grid-cols-3">
      {/* CARD 1 */}
      <motion.article
        {...reveal}
        className="group relative flex min-h-[370px] flex-col overflow-hidden rounded-[2rem] border border-white/20 bg-gradient-to-br from-[#286579] to-[#174354] p-7 shadow-xl transition duration-300 hover:-translate-y-2 hover:border-emerald-200/70 hover:shadow-2xl sm:p-8"
      >
        <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full border border-white/15 transition duration-500 group-hover:scale-110" />

        <div className="relative flex items-start justify-between">
          <div className="rounded-2xl border border-white/40 bg-white/10 p-3 text-white">
            <GraduationCap size={25} />
          </div>
          <span className="text-4xl font-black text-white/40">01</span>
        </div>

        <div className="relative mt-9">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-200">
            2022
          </p>
          <h3 className="mt-4 text-2xl font-extrabold text-white">
            CME Speaker
          </h3>

          <div className="my-5 h-px bg-white/20" />

          <p className="text-sm leading-7 text-slate-100">
            Nepal Society of Nephrology — Laboratory Assessment
            of Glomerular Filtration Rate.
          </p>
        </div>

        <div className="relative mt-auto pt-8">
          <span className="inline-flex rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-emerald-100">
            Medical Education
          </span>
        </div>
      </motion.article>

      {/* CARD 2 */}
      <motion.article
        {...reveal}
        className="group relative flex min-h-[370px] flex-col overflow-hidden rounded-[2rem] border border-white/20 bg-gradient-to-br from-[#286579] to-[#174354] p-7 shadow-xl transition duration-300 hover:-translate-y-2 hover:border-emerald-200/70 hover:shadow-2xl sm:p-8"
      >
        <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full border border-white/15 transition duration-500 group-hover:scale-110" />

        <div className="relative flex items-start justify-between">
          <div className="rounded-2xl border border-white/40 bg-white/10 p-3 text-white">
            <Users size={25} />
          </div>
          <span className="text-4xl font-black text-white/40">02</span>
        </div>

        <div className="relative mt-9">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-200">
            March 2025
          </p>
          <h3 className="mt-4 text-2xl font-extrabold text-white">
            Conference Contribution
          </h3>

          <div className="my-5 h-px bg-white/20" />

          <p className="text-sm leading-7 text-slate-100">
            Conference Logistics Management Team, 5th Conference
            of Nepal Society of Nephrology, Kathmandu.
          </p>
        </div>

        <div className="relative mt-auto pt-8">
          <span className="inline-flex rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-emerald-100">
            Professional Contribution
          </span>
        </div>
      </motion.article>

      {/* CARD 3 */}
      <motion.article
        {...reveal}
        className="group relative flex min-h-[370px] flex-col overflow-hidden rounded-[2rem] border border-white/20 bg-gradient-to-br from-[#286579] to-[#174354] p-7 shadow-xl transition duration-300 hover:-translate-y-2 hover:border-emerald-200/70 hover:shadow-2xl sm:p-8"
      >
        <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full border border-white/15 transition duration-500 group-hover:scale-110" />

        <div className="relative flex items-start justify-between">
          <div className="rounded-2xl border border-white/40 bg-white/10 p-3 text-white">
            <Microscope size={25} />
          </div>
          <span className="text-4xl font-black text-white/40">03</span>
        </div>

        <div className="relative mt-9">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-200">
            International &amp; National
          </p>
          <h3 className="mt-4 text-2xl font-extrabold text-white">
            Scientific Participation
          </h3>

          <div className="my-5 h-px bg-white/20" />

          <p className="text-sm leading-7 text-slate-100">
            Participation in World Congress of Nephrology 2025,
            NSN conferences, APSN-HKSN CME and specialist workshops.
          </p>
        </div>

        <div className="relative mt-auto pt-8">
          <span className="inline-flex rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-emerald-100">
            Scientific Engagement
          </span>
        </div>
      </motion.article>
    </div>

    {/* Closing statement */}
    <motion.div
      {...reveal}
      className="mt-8 flex flex-col gap-5 rounded-[1.75rem] border border-white/20 bg-white/[0.07] p-7 sm:flex-row sm:items-center sm:px-9 sm:py-8"
    >
      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-emerald-300/30 bg-emerald-300/10 text-emerald-300">
        <BookOpen size={26} />
      </div>

      <p className="max-w-4xl text-base font-semibold leading-8 text-white sm:text-lg">
        Continued involvement in academic learning, professional
        collaboration and the advancement of nephrology practice.
      </p>
    </motion.div>
  </div>
</section>

      {/* CONSULTATION LOCATIONS */}
      <section className="bg-white px-6 py-20 sm:px-10 sm:py-24">
        <motion.div
          {...reveal}
          className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-[#0b2939] px-7 py-14 text-center text-white shadow-2xl sm:px-14 sm:py-16"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_10%,rgba(22,135,106,0.35),transparent_35%),radial-gradient(circle_at_90%_90%,rgba(22,135,106,0.25),transparent_35%)]" />

          <div className="absolute right-8 top-8 opacity-10">
            <Sparkles size={90} />
          </div>

          <div className="relative">
            <div className="mx-auto mb-6 inline-flex rounded-2xl bg-emerald-400/15 p-4 text-emerald-300">
              <MapPin size={30} />
            </div>

            <h2 className="text-3xl font-extrabold sm:text-4xl">
              Find Consultation Locations
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-300">
              Explore the hospitals and consultation locations
              where Dr. Anurag Prasad Singh provides specialist
              kidney care in Nepal.
            </p>

            <a
              href="/#consultation-locations"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-emerald-500 px-7 py-4 font-bold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-emerald-400"
            >
              View Consultation Locations
              <ArrowRight size={19} />
            </a>
          </div>
        </motion.div>
      </section>

      <Footer locale={locale} />
    </main>
  );
}