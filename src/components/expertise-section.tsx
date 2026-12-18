import { useState } from "react"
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
} from "lucide-react"
import type { LucideIcon } from "lucide-react"

interface ExpertiseCard {
  id: number
  title: { en: string; ne: string }
  subtitle: { en: string; ne: string }
  description: { en: string; ne: string }
  details: { en: string[]; ne: string[] }
  icon: LucideIcon
  tag: { en: string; ne: string }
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
      en: "Assessment and ongoing management of chronic kidney conditions.",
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
        "मिर्गौला संरक्षण र नियमित फलोअप सम्बन्धी परामर्श।",
      ],
    },
    icon: Activity,
    tag: { en: "Kidney Health", ne: "मिर्गौला स्वास्थ्य" },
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
        "Monitoring fluid balance and kidney-related investigations.",
        "Management of complications associated with acute kidney injury.",
      ],
      ne: [
        "मिर्गौलाको कार्यक्षमतामा आएको अचानक परिवर्तनको मूल्याङ्कन।",
        "सम्भावित कारणहरूको पहिचान।",
        "शरीरमा तरल पदार्थको सन्तुलन र परीक्षणहरूको निगरानी।",
        "तीव्र मिर्गौला क्षतिसँग सम्बन्धित जटिलताको व्यवस्थापन।",
      ],
    },
    icon: Zap,
    tag: { en: "Specialist Care", ne: "विशेषज्ञ सेवा" },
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
      en: "Specialist assessment and medical care before and after kidney transplantation.",
      ne: "मिर्गौला प्रत्यारोपण अघि र पछि विशेषज्ञ मूल्याङ्कन तथा उपचार।",
    },
    details: {
      en: [
        "Medical evaluation for kidney transplant candidates.",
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
    icon: HeartHandshake,
    tag: { en: "Transplant Medicine", ne: "प्रत्यारोपण चिकित्सा" },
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
    icon: Droplets,
    tag: { en: "Renal Replacement", ne: "मिर्गौला प्रतिस्थापन" },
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
    icon: HeartPulse,
    tag: { en: "Preventive Care", ne: "रोकथाम सेवा" },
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
    icon: ShieldCheck,
    tag: { en: "Metabolic Health", ne: "मेटाबोलिक स्वास्थ्य" },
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
    icon: Microscope,
    tag: { en: "Clinical Nephrology", ne: "क्लिनिकल नेफ्रोलोजी" },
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
    icon: Waves,
    tag: { en: "Medical Management", ne: "चिकित्सा व्यवस्थापन" },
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
    icon: Stethoscope,
    tag: { en: "Consultation", ne: "परामर्श" },
  },
]

interface ExpertiseSectionProps {
  locale?: "en" | "ne"
}

export const ExpertiseSection: React.FC<ExpertiseSectionProps> = ({
  locale = "en",
}) => {
  const [activeCard, setActiveCard] = useState<number | null>(null)
  const reduceMotion = useReducedMotion()
  const isNepali = locale === "ne"

  return (
    <section
      id="expertise"
      className="relative overflow-hidden bg-[#071D29] py-24 sm:py-28"
    >
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-emerald-500/10 blur-[120px]" />
        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Heading */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-300/25 bg-emerald-300/10 px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-200">
            <Activity size={15} />
            {isNepali ? "विशेषज्ञता क्षेत्र" : "Specialist Medical Services"}
          </div>

          <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            {isNepali ? (
              <>मिर्गौला स्वास्थ्यका लागि <span className="text-emerald-300">विशेषज्ञ सेवा</span></>
            ) : (
              <>Comprehensive Care. <span className="text-emerald-300">Specialist Expertise.</span></>
            )}
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            {isNepali
              ? "मिर्गौला रोगको मूल्याङ्कन, उपचार र दीर्घकालीन व्यवस्थापनका विभिन्न क्षेत्रमा विशेषज्ञ परामर्श।"
              : "Explore the areas of nephrology care provided by Dr. Anurag Prasad Singh, from kidney disease management to dialysis and transplant care."}
          </p>
        </motion.div>

        {/* Interactive cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {expertiseCards.map((card, index) => {
            const Icon = card.icon
            const isOpen = activeCard === card.id

            return (
              <motion.article
                key={card.id}
                layout
                initial={reduceMotion ? false : { opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.45,
                  delay: reduceMotion ? 0 : (index % 3) * 0.08,
                }}
                className={`group relative overflow-hidden rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? "border-emerald-300/70 bg-[#123A43] shadow-[0_0_35px_rgba(16,185,129,0.13)]"
                    : "border-white/10 bg-white/[0.055] hover:-translate-y-1 hover:border-emerald-300/40 hover:bg-white/[0.09]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveCard(isOpen ? null : card.id)}
                  aria-expanded={isOpen}
                  className="w-full p-6 text-left sm:p-7"
                >
                  <div className="mb-7 flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-300/25 bg-emerald-300/10 text-emerald-200 transition-all duration-300 group-hover:scale-110 group-hover:bg-emerald-300 group-hover:text-[#071D29]">
                      <Icon size={24} strokeWidth={1.8} />
                    </div>

                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-emerald-200 transition-all duration-300 group-hover:border-emerald-300 group-hover:bg-emerald-300 group-hover:text-[#071D29]">
                      {isOpen ? (
                        <ChevronDown size={18} />
                      ) : (
                        <ArrowUpRight size={18} />
                      )}
                    </span>
                  </div>

                  <span className="mb-3 inline-block rounded-full border border-emerald-300/20 bg-emerald-300/[0.08] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-200">
                    {card.tag[locale]}
                  </span>

                  <h3 className="mb-2 text-xl font-bold leading-snug text-white">
                    {card.title[locale]}
                  </h3>

                  <p className="mb-4 text-sm font-medium text-emerald-200/80">
                    {card.subtitle[locale]}
                  </p>

                  <p className="min-h-[52px] text-sm leading-7 text-slate-300">
                    {card.description[locale]}
                  </p>

                  <div className="mt-6 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-emerald-300">
                    {isOpen
                      ? isNepali ? "विवरण बन्द गर्नुहोस्" : "Close Details"
                      : isNepali ? "विवरण हेर्नुहोस्" : "Explore Details"}
                    <ArrowUpRight size={15} />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="details"
                      initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: reduceMotion ? 0 : 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="mx-6 border-t border-emerald-200/20 sm:mx-7" />
                      <div className="px-6 pb-7 pt-5 sm:px-7">
                        <p className="mb-4 text-xs font-bold uppercase tracking-widest text-emerald-200">
                          {isNepali ? "सेवाका मुख्य पक्षहरू" : "Areas of Care"}
                        </p>

                        <ul className="space-y-3">
                          {card.details[locale].map((detail) => (
                            <li
                              key={detail}
                              className="flex items-start gap-3 text-sm leading-6 text-slate-200"
                            >
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-300" />
                              {detail}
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

        {/* Bottom information strip */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 grid gap-4 rounded-2xl border border-white/10 bg-white/[0.045] p-6 sm:grid-cols-3 sm:p-8"
        >
          <div className="flex items-center gap-4">
            <GraduationCap className="shrink-0 text-emerald-300" size={30} />
            <div>
              <p className="font-semibold text-white">
                {isNepali ? "विशेषज्ञ योग्यता" : "Specialist Qualifications"}
              </p>
              <p className="mt-1 text-xs text-slate-400">MBBS · MD · DM Nephrology</p>
            </div>
          </div>

          <div className="flex items-center gap-4 border-white/10 sm:border-x sm:px-6">
            <HeartPulse className="shrink-0 text-emerald-300" size={30} />
            <div>
              <p className="font-semibold text-white">
                {isNepali ? "मिर्गौला तथा प्रत्यारोपण सेवा" : "Kidney & Transplant Care"}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                {isNepali ? "विशेषज्ञ चिकित्सा सेवा" : "Specialist medical care"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Stethoscope className="shrink-0 text-emerald-300" size={30} />
            <div>
              <p className="font-semibold text-white">
                {isNepali ? "अस्पतालमा परामर्श" : "Hospital-Based Consultations"}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Kathmandu · Birgunj, Nepal
              </p>
            </div>
          </div>
        </motion.div>

        <p className="mt-8 text-center text-xs leading-6 text-slate-500">
          {isNepali
            ? "उपचार तथा व्यवस्थापन बिरामीको व्यक्तिगत अवस्था र चिकित्सकीय मूल्याङ्कनअनुसार निर्धारण गरिन्छ।"
            : "Care recommendations are based on individual clinical assessment and medical needs."}
        </p>
      </div>
    </section>
  )
}