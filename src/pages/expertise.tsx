import { useState } from "react"
import Image from "next/image"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"
import {
  Activity,
  HeartPulse,
  Droplets,
  Stethoscope,
  ShieldCheck,
  Microscope,
  HeartHandshake,
  ArrowUpRight,
  ChevronDown,
  GraduationCap,
  Zap,
  Waves,
  CheckCircle2,
  Sparkles,
} from "lucide-react"
import { Navigation } from "../components/navigation"
import { Footer } from "../components/footer"

type Locale = "en" | "ne"

interface ExpertiseCard {
  id: number
  title: Record<Locale, string>
  subtitle: Record<Locale, string>
  description: Record<Locale, string>
  details: Record<Locale, string[]>
  tag: Record<Locale, string>
  icon: React.ElementType
}

const expertiseCards: ExpertiseCard[] = [
  {
    id: 1,
    title: {
      en: "Chronic Kidney Disease",
      ne: "दीर्घकालीन मिर्गौला रोग",
    },
    subtitle: {
      en: "CKD assessment & management",
      ne: "मिर्गौला रोगको मूल्याङ्कन र व्यवस्थापन",
    },
    description: {
      en: "Assessment and ongoing medical management of chronic kidney conditions.",
      ne: "दीर्घकालीन मिर्गौला रोगको मूल्याङ्कन तथा निरन्तर व्यवस्थापन।",
    },
    details: {
      en: [
        "Assessment of kidney function and disease progression.",
        "Monitoring kidney-related investigations.",
        "Management of associated complications.",
        "Guidance on kidney protection and follow-up care.",
      ],
      ne: [
        "मिर्गौलाको कार्यक्षमता र रोगको प्रगतिको मूल्याङ्कन।",
        "मिर्गौला सम्बन्धी परीक्षणहरूको निगरानी।",
        "सम्बन्धित जटिलताहरूको व्यवस्थापन।",
        "मिर्गौला संरक्षण र फलोअप सम्बन्धी परामर्श।",
      ],
    },
    tag: { en: "Kidney Health", ne: "मिर्गौला स्वास्थ्य" },
    icon: Activity,
  },
  {
    id: 2,
    title: {
      en: "Acute Kidney Injury",
      ne: "तीव्र मिर्गौला क्षति",
    },
    subtitle: {
      en: "AKI evaluation & treatment",
      ne: "तीव्र मिर्गौला क्षतिको उपचार",
    },
    description: {
      en: "Evaluation and management of sudden changes in kidney function.",
      ne: "मिर्गौलाको कार्यक्षमतामा अचानक आउने परिवर्तनको मूल्याङ्कन र व्यवस्थापन।",
    },
    details: {
      en: [
        "Evaluation of sudden kidney function changes.",
        "Assessment of possible underlying causes.",
        "Monitoring fluid balance and investigations.",
        "Management of associated complications.",
      ],
      ne: [
        "मिर्गौलाको कार्यक्षमतामा आएको अचानक परिवर्तनको मूल्याङ्कन।",
        "सम्भावित कारणहरूको पहिचान।",
        "शरीरमा तरल पदार्थको सन्तुलनको निगरानी।",
        "सम्बन्धित जटिलताको व्यवस्थापन।",
      ],
    },
    tag: { en: "Specialist Care", ne: "विशेषज्ञ सेवा" },
    icon: Zap,
  },
  {
    id: 3,
    title: {
      en: "Kidney Transplant Care",
      ne: "मिर्गौला प्रत्यारोपण सेवा",
    },
    subtitle: {
      en: "Pre & post-transplant management",
      ne: "प्रत्यारोपण अघि र पछिको व्यवस्थापन",
    },
    description: {
      en: "Specialist medical assessment and care before and after kidney transplantation.",
      ne: "मिर्गौला प्रत्यारोपण अघि र पछि विशेषज्ञ मूल्याङ्कन तथा उपचार।",
    },
    details: {
      en: [
        "Medical evaluation of kidney transplant candidates.",
        "Pre-transplant assessment and preparation.",
        "Post-transplant kidney function monitoring.",
        "Assessment of transplant-related complications.",
        "Interpretation of transplant immunological investigations.",
      ],
      ne: [
        "मिर्गौला प्रत्यारोपणका लागि बिरामीको मूल्याङ्कन।",
        "प्रत्यारोपण पूर्वको तयारी र परीक्षण।",
        "प्रत्यारोपणपछि मिर्गौलाको कार्यक्षमताको निगरानी।",
        "प्रत्यारोपणसँग सम्बन्धित जटिलताको मूल्याङ्कन।",
      ],
    },
    tag: { en: "Transplant Medicine", ne: "प्रत्यारोपण चिकित्सा" },
    icon: HeartHandshake,
  },
  {
    id: 4,
    title: {
      en: "Dialysis Care",
      ne: "डायलाइसिस सेवा",
    },
    subtitle: {
      en: "Hemodialysis & peritoneal dialysis",
      ne: "हेमोडायलाइसिस र पेरिटोनियल डायलाइसिस",
    },
    description: {
      en: "Medical management and guidance for patients requiring dialysis.",
      ne: "डायलाइसिस आवश्यक पर्ने बिरामीहरूको उपचार र परामर्श।",
    },
    details: {
      en: [
        "Hemodialysis-related medical management.",
        "Peritoneal dialysis care and monitoring.",
        "Assessment of dialysis-related complications.",
        "Guidance on dialysis treatment and follow-up.",
      ],
      ne: [
        "हेमोडायलाइसिस सम्बन्धी उपचार व्यवस्थापन।",
        "पेरिटोनियल डायलाइसिसको हेरचाह र निगरानी।",
        "डायलाइसिससँग सम्बन्धित जटिलताको मूल्याङ्कन।",
        "डायलाइसिस उपचार र फलोअप सम्बन्धी परामर्श।",
      ],
    },
    tag: { en: "Renal Replacement", ne: "मिर्गौला प्रतिस्थापन" },
    icon: Droplets,
  },
  {
    id: 5,
    title: {
      en: "Hypertension & Kidney Health",
      ne: "उच्च रक्तचाप र मिर्गौला स्वास्थ्य",
    },
    subtitle: {
      en: "Blood pressure & kidney protection",
      ne: "रक्तचाप नियन्त्रण र मिर्गौला संरक्षण",
    },
    description: {
      en: "Evaluation of the relationship between high blood pressure and kidney function.",
      ne: "उच्च रक्तचाप र मिर्गौलाको कार्यक्षमताबीचको सम्बन्धको मूल्याङ्कन।",
    },
    details: {
      en: [
        "Assessment of blood pressure and kidney health.",
        "Evaluation of hypertension-related kidney complications.",
        "Medical management and monitoring.",
        "Advice on long-term kidney protection.",
      ],
      ne: [
        "रक्तचाप र मिर्गौला स्वास्थ्यको मूल्याङ्कन।",
        "उच्च रक्तचापका कारण हुने मिर्गौला समस्याको परीक्षण।",
        "उपचार र नियमित निगरानी।",
        "दीर्घकालीन मिर्गौला संरक्षण सम्बन्धी परामर्श।",
      ],
    },
    tag: { en: "Preventive Care", ne: "रोकथाम सेवा" },
    icon: HeartPulse,
  },
  {
    id: 6,
    title: {
      en: "Diabetic Kidney Disease",
      ne: "मधुमेहजन्य मिर्गौला रोग",
    },
    subtitle: {
      en: "Diabetes-related kidney complications",
      ne: "मधुमेहका कारण हुने मिर्गौला समस्या",
    },
    description: {
      en: "Assessment and management of kidney complications associated with diabetes.",
      ne: "मधुमेहसँग सम्बन्धित मिर्गौला समस्याको मूल्याङ्कन र व्यवस्थापन।",
    },
    details: {
      en: [
        "Assessment of kidney involvement in diabetes.",
        "Monitoring kidney function and urine investigations.",
        "Evaluation of diabetes-related kidney complications.",
        "Guidance on ongoing kidney health monitoring.",
      ],
      ne: [
        "मधुमेहका कारण मिर्गौलामा परेको असरको मूल्याङ्कन।",
        "मिर्गौलाको कार्यक्षमता र पिसाब परीक्षणको निगरानी।",
        "मधुमेहसँग सम्बन्धित मिर्गौला जटिलताको मूल्याङ्कन।",
        "नियमित मिर्गौला स्वास्थ्य परीक्षण सम्बन्धी परामर्श।",
      ],
    },
    tag: { en: "Metabolic Health", ne: "मेटाबोलिक स्वास्थ्य" },
    icon: ShieldCheck,
  },
  {
    id: 7,
    title: {
      en: "Glomerular Diseases",
      ne: "ग्लोमेरुलर मिर्गौला रोग",
    },
    subtitle: {
      en: "Disorders affecting kidney filters",
      ne: "मिर्गौलाको छान्ने भागमा हुने रोग",
    },
    description: {
      en: "Evaluation of conditions affecting the kidney's filtering units.",
      ne: "मिर्गौलाको रगत छान्ने भागमा असर गर्ने रोगहरूको मूल्याङ्कन।",
    },
    details: {
      en: [
        "Evaluation of suspected glomerular disorders.",
        "Assessment of urine and kidney function findings.",
        "Kidney biopsy assessment when clinically indicated.",
        "Medical management and follow-up.",
      ],
      ne: [
        "ग्लोमेरुलर रोगहरूको मूल्याङ्कन।",
        "पिसाब र मिर्गौला परीक्षणको विश्लेषण।",
        "आवश्यकताअनुसार मिर्गौला बायोप्सीको मूल्याङ्कन।",
        "उपचार र फलोअप।",
      ],
    },
    tag: { en: "Clinical Nephrology", ne: "क्लिनिकल नेफ्रोलोजी" },
    icon: Microscope,
  },
  {
    id: 8,
    title: {
      en: "Electrolyte Disorders",
      ne: "इलेक्ट्रोलाइट असन्तुलन",
    },
    subtitle: {
      en: "Sodium, potassium & calcium",
      ne: "सोडियम, पोटासियम र क्याल्सियम",
    },
    description: {
      en: "Assessment and management of electrolyte and fluid imbalances.",
      ne: "इलेक्ट्रोलाइट तथा शरीरको तरल पदार्थको असन्तुलनको व्यवस्थापन।",
    },
    details: {
      en: [
        "Assessment of sodium and potassium abnormalities.",
        "Evaluation of calcium and other electrolyte disturbances.",
        "Assessment of fluid balance.",
        "Monitoring and management of related complications.",
      ],
      ne: [
        "सोडियम र पोटासियमको असन्तुलनको मूल्याङ्कन।",
        "क्याल्सियम तथा अन्य इलेक्ट्रोलाइट समस्याको परीक्षण।",
        "शरीरमा तरल पदार्थको सन्तुलनको मूल्याङ्कन।",
        "सम्बन्धित जटिलताको निगरानी र व्यवस्थापन।",
      ],
    },
    tag: { en: "Medical Management", ne: "चिकित्सा व्यवस्थापन" },
    icon: Waves,
  },
  {
    id: 9,
    title: {
      en: "General Nephrology Consultation",
      ne: "सामान्य मिर्गौला परामर्श",
    },
    subtitle: {
      en: "Comprehensive kidney assessment",
      ne: "समग्र मिर्गौला स्वास्थ्य मूल्याङ्कन",
    },
    description: {
      en: "Consultation for kidney-related symptoms, investigations and ongoing care.",
      ne: "मिर्गौला सम्बन्धी लक्षण, परीक्षण र निरन्तर हेरचाहका लागि परामर्श।",
    },
    details: {
      en: [
        "Review of kidney-related symptoms and medical history.",
        "Interpretation of relevant laboratory investigations.",
        "Assessment of kidney health and risk factors.",
        "Guidance on further evaluation and follow-up.",
      ],
      ne: [
        "मिर्गौला सम्बन्धी लक्षण र स्वास्थ्य इतिहासको समीक्षा।",
        "सम्बन्धित प्रयोगशाला परीक्षणको विश्लेषण।",
        "मिर्गौला स्वास्थ्य र जोखिम कारकहरूको मूल्याङ्कन।",
        "थप परीक्षण र फलोअप सम्बन्धी परामर्श।",
      ],
    },
    tag: { en: "Consultation", ne: "परामर्श" },
    icon: Stethoscope,
  },
]

export default function ExpertisePage() {
  const [locale, setLocale] = useState<Locale>("en")
  const [activeCard, setActiveCard] = useState<number | null>(null)
  const reduceMotion = useReducedMotion()
  const isNepali = locale === "ne"

  return (
  <main className="min-h-screen overflow-hidden bg-[#F3F8F7]">
    <Navigation locale={locale} setLocale={setLocale} />

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#082A38]">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-40 top-10 h-[420px] w-[420px] rounded-full bg-emerald-400/15 blur-[120px]" />
          <div className="absolute -right-20 bottom-0 h-[450px] w-[450px] rounded-full bg-cyan-400/15 blur-[130px]" />
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-2 lg:gap-16 lg:py-28">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
           <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-300/70 bg-emerald-400/15 px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.18em] text-white shadow-lg shadow-emerald-950/20">
  <Sparkles size={15} className="text-emerald-300" />
  {isNepali ? "विशेषज्ञता क्षेत्र" : "Areas of Expertise"}
</div>

            <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
              {isNepali ? (
                <>
                  मिर्गौला स्वास्थ्यका लागि
                  <span className="mt-2 block text-emerald-300">
                    विशेषज्ञ सेवा।
                  </span>
                </>
              ) : (
                <>
                  Expertise in
                  <span className="mt-2 block text-emerald-300">
                    Kidney Care.
                  </span>
                </>
              )}
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-200 sm:text-lg">
              {isNepali
                ? "डा. अनुराग प्रसाद सिंहद्वारा प्रदान गरिने मिर्गौला रोगको मूल्याङ्कन, उपचार, डायलाइसिस तथा प्रत्यारोपण सम्बन्धी विशेषज्ञ सेवा।"
                : "Explore specialist nephrology care provided by Dr. Anurag Prasad Singh, including kidney disease management, dialysis and transplant care."}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {[
                isNepali ? "मिर्गौला रोग" : "Kidney Disease",
                isNepali ? "डायलाइसिस" : "Dialysis Care",
                isNepali ? "प्रत्यारोपण" : "Transplant Care",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold text-white"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-3 text-sm font-semibold text-slate-200">
              <GraduationCap size={21} className="text-emerald-300" />
              MBBS <span className="text-emerald-300">·</span> MD
              <span className="text-emerald-300">·</span> DM Nephrology
            </div>

            <div className="mt-9">
             <a
  href="#expertise"
  className="inline-flex items-center gap-3 rounded-xl border border-emerald-300/50 bg-gradient-to-r from-emerald-500 to-teal-400 px-7 py-4 font-extrabold text-white shadow-xl shadow-emerald-950/30 transition-all duration-300 hover:-translate-y-1 hover:from-emerald-400 hover:to-teal-300 hover:shadow-emerald-500/20"
>
  {isNepali ? "विशेषज्ञ सेवा हेर्नुहोस्" : "Explore Medical Expertise"}
  <ArrowUpRight size={19} />
</a>
            </div>
          </motion.div>

         {/* Clinical photograph */}
<motion.div
  initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 20 }}
  animate={{ opacity: 1, scale: 1, y: 0 }}
  transition={{ duration: 0.8, delay: 0.15 }}
  className="relative mx-auto w-full max-w-[540px]"
>
  <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-emerald-300/30 via-cyan-300/10 to-transparent blur-2xl" />

  <div className="relative overflow-hidden rounded-[1.8rem] border border-white/25 bg-[#174451] p-2 shadow-2xl shadow-black/30">
    <div className="relative aspect-[4/5] overflow-hidden rounded-[1.35rem] bg-[#DCEBE7]">
      <Image
        src="/image/fellowship-procedure%20(1).jpeg"
        alt="Dr. Anurag Prasad Singh providing clinical care"
        fill
        priority
        sizes="(max-width: 1024px) 90vw, 540px"
        className="object-cover object-center"
      />

      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#061F2B]/95 via-[#061F2B]/50 to-transparent p-6 pt-24 sm:p-8 sm:pt-28">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-300">
          {isNepali ? "नेफ्रोलोजी विशेषज्ञ" : "Consultant Nephrologist"}
        </p>

        <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
          Dr. Anurag Prasad Singh
        </h2>

       <p className="mt-3 text-sm font-bold leading-relaxed text-white sm:text-base">
  {isNepali
    ? "मिर्गौला तथा प्रत्यारोपण विशेषज्ञ"
    : "Transplant Physician | Kidney Specialist"}
</p>
      </div>
    </div>
  </div>

 

      
    

</motion.div>
        </div>
      </section>

      {/* EXPERTISE CARDS */}
      <section
        id="expertise"
        className="relative bg-[#F3F8F7] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="mx-auto mb-14 max-w-3xl text-center"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">
              <Activity size={15} />
              {isNepali ? "विशेषज्ञता क्षेत्रहरू" : "Areas of Expertise"}
            </div>

            <h2 className="text-3xl font-extrabold leading-tight text-[#103747] sm:text-4xl lg:text-5xl">
              {isNepali ? (
                <>
                  समग्र उपचार।
                  <span className="block text-[#07856F]">
                    विशेषज्ञ अनुभव।
                  </span>
                </>
              ) : (
                <>
                  Comprehensive Care.
                  <span className="block text-[#07856F]">
                    Specialist Expertise.
                  </span>
                </>
              )}
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#526B75] sm:text-lg">
              {isNepali
                ? "मिर्गौला रोगको मूल्याङ्कन, उपचार र दीर्घकालीन व्यवस्थापनका विभिन्न क्षेत्रमा विशेषज्ञ परामर्श।"
                : "Explore the different areas of nephrology practice. Select any service card to learn more about its scope of care."}
            </p>
          </motion.div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {expertiseCards.map((card, index) => {
              const Icon = card.icon
              const isOpen = activeCard === card.id

              return (
                <motion.article
                  key={card.id}
                  layout={!reduceMotion}
                  initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.45,
                    delay: reduceMotion ? 0 : (index % 3) * 0.07,
                  }}
                  className={`group overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
                    isOpen
                      ? "border-emerald-500 shadow-xl shadow-emerald-900/10"
                      : "border-[#D8E7E3] shadow-sm hover:-translate-y-1 hover:border-emerald-400 hover:shadow-xl hover:shadow-emerald-900/10"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setActiveCard(isOpen ? null : card.id)
                    }
                    aria-expanded={isOpen}
                    className="w-full p-6 text-left sm:p-7"
                  >
                    <div className="mb-6 flex items-start justify-between">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E4F5EF] text-[#087D68] transition-all duration-300 group-hover:bg-[#087D68] group-hover:text-white">
                        <Icon size={26} strokeWidth={1.8} />
                      </div>

                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D7E7E2] text-[#087D68] transition-all group-hover:border-[#087D68] group-hover:bg-[#087D68] group-hover:text-white">
                        {isOpen ? (
                          <ChevronDown size={19} />
                        ) : (
                          <ArrowUpRight size={19} />
                        )}
                      </span>
                    </div>

                    <span className="mb-4 inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#08745F]">
                      {card.tag[locale]}
                    </span>

                    <h3 className="text-xl font-extrabold leading-snug text-[#103747]">
                      {card.title[locale]}
                    </h3>

                    <p className="mt-2 text-sm font-semibold text-[#087D68]">
                      {card.subtitle[locale]}
                    </p>

                    <p className="mt-4 min-h-[72px] text-sm leading-7 text-[#526B75]">
                      {card.description[locale]}
                    </p>

                    <div className="mt-6 flex items-center gap-2 border-t border-[#E5EFEC] pt-5 text-xs font-extrabold uppercase tracking-[0.12em] text-[#08745F]">
                      {isOpen
                        ? isNepali
                          ? "विवरण बन्द गर्नुहोस्"
                          : "Close Details"
                        : isNepali
                          ? "विवरण हेर्नुहोस्"
                          : "Explore Details"}
                      <ArrowUpRight size={15} />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="details"
                        initial={
                          reduceMotion
                            ? false
                            : { height: 0, opacity: 0 }
                        }
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: reduceMotion ? 0 : 0.3,
                        }}
                        className="overflow-hidden"
                      >
                        <div className="mx-6 border-t border-[#DCEBE6] sm:mx-7" />
                        <div className="px-6 pb-7 pt-5 sm:px-7">
                          <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.14em] text-[#08745F]">
                            {isNepali
                              ? "सेवाका मुख्य पक्षहरू"
                              : "Areas of Care"}
                          </p>

                          <ul className="space-y-3">
                            {card.details[locale].map((detail) => (
                              <li
                                key={detail}
                                className="flex items-start gap-3 text-sm leading-6 text-[#38515B]"
                              >
                                <CheckCircle2
                                  size={17}
                                  className="mt-1 shrink-0 text-[#07856F]"
                                />
                                <span>{detail}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.article>
              )
            })}
          </div>

          {/* QUALIFICATIONS STRIP */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-16 grid gap-6 rounded-3xl border border-[#D5E8E1] bg-white p-6 shadow-sm sm:grid-cols-3 sm:p-8"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E4F5EF] text-[#087D68]">
                <GraduationCap size={27} />
              </div>
              <div>
                <p className="font-extrabold text-[#103747]">
                  {isNepali ? "विशेषज्ञ योग्यता" : "Specialist Qualifications"}
                </p>
                <p className="mt-1 text-sm font-medium text-[#526B75]">
                  MBBS · MD · DM Nephrology
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 border-[#DCEBE6] sm:border-x sm:px-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E4F5EF] text-[#087D68]">
                <HeartPulse size={26} />
              </div>
              <div>
                <p className="font-extrabold text-[#103747]">
                  {isNepali ? "मिर्गौला तथा प्रत्यारोपण" : "Kidney & Transplant Care"}
                </p>
                <p className="mt-1 text-sm font-medium text-[#526B75]">
                  {isNepali ? "विशेषज्ञ चिकित्सा सेवा" : "Specialist medical care"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E4F5EF] text-[#087D68]">
                <Stethoscope size={26} />
              </div>
              <div>
                <p className="font-extrabold text-[#103747]">
                  {isNepali ? "अस्पतालमा परामर्श" : "Hospital-Based Consultations"}
                </p>
                <p className="mt-1 text-sm font-medium text-[#526B75]">
                  Kathmandu · Birgunj, Nepal
                </p>
              </div>
            </div>
          </motion.div>

          <p className="mt-8 text-center text-sm leading-7 text-[#617780]">
            {isNepali
              ? "उपचार तथा व्यवस्थापन बिरामीको व्यक्तिगत अवस्था र चिकित्सकीय मूल्याङ्कनअनुसार निर्धारण गरिन्छ।"
              : "Care recommendations are based on individual clinical assessment and medical needs."}
          </p>
        </div>
      </section>
{/* PREMIUM KIDNEY CONSULTATION BANNER */}
<section className="relative overflow-hidden bg-[#031F2D] py-16 sm:py-20 lg:py-24">

  {/* Background grid and glow */}
  <div className="pointer-events-none absolute inset-0">
    <div
      className="absolute inset-0 opacity-[0.12]"
      style={{
        backgroundImage:
          "linear-gradient(rgba(45,212,191,.25) 1px, transparent 1px), linear-gradient(90deg, rgba(45,212,191,.25) 1px, transparent 1px)",
        backgroundSize: "54px 54px",
      }}
    />
    <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-cyan-500/20 blur-[130px]" />
    <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-emerald-400/20 blur-[130px]" />
  </div>

  <div className="relative mx-auto max-w-[1500px] px-5 sm:px-8">
    <div className="relative overflow-hidden rounded-[2rem] border border-cyan-400/70 bg-gradient-to-br from-[#07516A] via-[#063B50] to-[#062D40] shadow-[0_0_55px_rgba(20,184,166,0.13)]">

      {/* Decorative gradient shapes */}
      <div className="pointer-events-none absolute -right-20 -top-48 h-[500px] w-[700px] rotate-[-25deg] rounded-full bg-gradient-to-br from-teal-400/20 to-transparent blur-2xl" />
      <div className="pointer-events-none absolute -bottom-72 right-0 h-[500px] w-[700px] rounded-full bg-emerald-400/10 blur-3xl" />

      <div className="relative grid items-center gap-12 px-7 py-12 sm:px-10 sm:py-14 lg:grid-cols-[1.45fr_0.75fr] lg:px-16 lg:py-16">

        {/* LEFT CONTENT */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: -25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >

          {/* Label */}
          <div className="inline-flex items-center gap-3 rounded-full border-2 border-teal-300 bg-teal-300/10 px-5 py-3 text-xs font-extrabold tracking-[0.13em] text-teal-200 sm:text-sm">
            <HeartPulse size={20} />
            {isNepali ? "विशेषज्ञ परामर्श" : "SPECIALIST CONSULTATION"}
          </div>

          {/* Heading */}
          <h2 className="mt-8 max-w-3xl text-4xl font-black leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.6rem]">
            {isNepali ? (
              <>
                मिर्गौला स्वास्थ्यका लागि
                <span className="mt-2 block text-teal-300">
                  विशेषज्ञ परामर्श।
                </span>
              </>
            ) : (
              <>
                Your Kidney Health
                <span className="mt-2 block text-teal-300">
                  Deserves Specialist Care.
                </span>
              </>
            )}
          </h2>

          {/* Description */}
          <p className="mt-7 max-w-3xl text-base leading-8 text-slate-100 sm:text-lg">
            {isNepali
              ? "डा. अनुराग प्रसाद सिंह, नेफ्रोलोजी तथा प्रत्यारोपण विशेषज्ञको अस्पताल परामर्श स्थान र समयको जानकारी प्राप्त गर्नुहोस्।"
              : "Find the hospital consultation locations and visiting hours of Dr. Anurag Prasad Singh, Consultant Nephrologist and Transplant Physician."}
          </p>

          {/* CTA Button */}
          <a
            href="/#consultation-locations"
            className="mt-9 inline-flex min-h-[62px] items-center justify-center gap-4 rounded-2xl border border-teal-200/70 bg-gradient-to-r from-teal-300 to-emerald-400 px-7 py-4 text-base font-extrabold text-[#032B35] shadow-[0_10px_35px_rgba(20,184,166,0.25)] transition-all duration-300 hover:-translate-y-1 hover:from-teal-200 hover:to-emerald-300 hover:shadow-[0_15px_40px_rgba(20,184,166,0.35)] sm:px-9 sm:text-lg"
          >
            <Stethoscope size={23} />
            {isNepali
              ? "परामर्श स्थानहरू हेर्नुहोस्"
              : "View Consultation Locations"}
            <ArrowUpRight size={23} />
          </a>

          {/* Location information */}
          <div className="mt-8 flex flex-wrap items-center gap-3 text-sm leading-6 text-slate-200 sm:text-base">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-teal-300/30 bg-teal-300/10 text-teal-200">
              <Activity size={22} />
            </div>
            <p>
              {isNepali
                ? "काठमाडौं र वीरगञ्जका अस्पतालहरूमा परामर्श"
                : "Hospital-based consultations in "}
              {!isNepali && (
                <span className="font-extrabold text-white">
                  Kathmandu and Birgunj, Nepal
                </span>
              )}
            </p>
          </div>
        </motion.div>

        {/* RIGHT MEDICAL VISUAL */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.88 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto flex w-full max-w-[390px] items-center justify-center py-5"
        >

          {/* Outer glow */}
          <div className="absolute h-[310px] w-[310px] rounded-full bg-teal-300/20 blur-[65px] sm:h-[370px] sm:w-[370px]" />

          {/* Main circular frame */}
          <div className="relative flex aspect-square w-full items-center justify-center rounded-full border-[3px] border-teal-300 bg-gradient-to-br from-[#087B7C] via-[#07515B] to-[#063344] shadow-[0_0_45px_rgba(45,212,191,0.2)]">

            <div className="absolute inset-5 rounded-full border border-teal-200/30" />
            <div className="absolute inset-12 rounded-full border border-dashed border-teal-200/20" />

            {/* Kidney-inspired illustration */}
            <svg
              viewBox="0 0 300 300"
              className="relative z-10 w-[75%] drop-shadow-[0_0_16px_rgba(94,234,212,0.65)]"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-label="Stylised kidney illustration"
            >
              <path
                d="M112 62 C70 37 39 77 45 126 C50 168 79 193 108 174 C129 160 122 137 104 125 C88 114 93 91 112 62Z"
                stroke="#5EEAD4"
                strokeWidth="7"
                strokeLinecap="round"
                fill="#0D7778"
              />
              <path
                d="M188 62 C230 37 261 77 255 126 C250 168 221 193 192 174 C171 160 178 137 196 125 C212 114 207 91 188 62Z"
                stroke="#5EEAD4"
                strokeWidth="7"
                strokeLinecap="round"
                fill="#0D7778"
              />
              <path
                d="M112 85 L132 115 L112 137 L135 158 L145 208"
                stroke="#99F6E4"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <path
                d="M188 85 L168 115 L188 137 L165 158 L155 208"
                stroke="#99F6E4"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <path
                d="M150 208 V235 M150 235 L150 245"
                stroke="#5EEAD4"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <path
                d="M80 120 L105 120 M105 120 L115 105 M105 120 L115 135 M220 120 L195 120 M195 120 L185 105 M195 120 L185 135"
                stroke="#5EEAD4"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>

            {/* ECG line */}
            <div className="absolute bottom-[19%] left-[18%] right-[18%]">
              <svg viewBox="0 0 250 45" className="w-full">
                <path
                  d="M0 23 H72 L88 23 L102 8 L116 39 L132 2 L147 23 H250"
                  stroke="#5EEAD4"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </svg>
            </div>
          </div>

          {/* Floating medical icons */}
          <div className="absolute right-0 top-[8%] flex h-20 w-20 items-center justify-center rounded-3xl border-2 border-teal-300 bg-[#064858] text-teal-200 shadow-xl sm:-right-2">
            <Stethoscope size={39} />
          </div>

          <div className="absolute bottom-[8%] left-0 flex h-20 w-20 items-center justify-center rounded-3xl border-2 border-teal-300 bg-[#064858] text-teal-200 shadow-xl sm:-left-3">
            <HeartPulse size={39} />
          </div>
        </motion.div>
      </div>
    </div>
  </div>
</section>
<Footer locale={locale} />
</main>
    )}