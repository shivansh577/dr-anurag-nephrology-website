import { motion, useReducedMotion } from "framer-motion"
import {
  BookOpen,
  ArrowRight,
  Clock,
  ShieldCheck,
  HeartPulse,
  Users,
  Activity,
  AlertTriangle,
  FlaskConical,
  Droplets,
  HeartHandshake,
  Leaf,
  CalendarDays,
  Stethoscope,
} from "lucide-react"

interface KidneyEducationSectionProps {
  locale: "en" | "ne"
}

const articles = [
  {
    id: "kidney-basics",
    tag: "KIDNEY BASICS",
    title: "Understanding Kidney Function",
    description:
      "Learn how your kidneys filter blood, remove waste and maintain fluid balance.",
    time: "5 min read",
    image: "/image/kidney-basics.jpeg",
    icon: Activity,
  },
  {
    id: "warning-signs",
    tag: "EARLY AWARENESS",
    title: "Early Signs of Kidney Problems",
    description:
      "Recognize common warning signs and when to seek medical advice.",
    time: "4 min read",
    image: "/image/kidney-warning-signs.jpeg",
    icon: AlertTriangle,
  },
  {
    id: "kidney-tests",
    tag: "MEDICAL TESTS",
    title: "Importance of Kidney Function Tests",
    description:
      "Understand key blood and urine tests used to assess kidney health.",
    time: "3 min read",
    image: "/image/kidney-function-tests.jpeg",
    icon: FlaskConical,
  },
  {
    id: "diabetes-kidney-health",
    tag: "DIABETES AWARENESS",
    title: "Diabetes and Kidney Health",
    description:
      "Learn how high blood sugar can affect kidney function and what you can do to reduce the risk.",
    time: "4 min read",
    image: "/image/diabetes-awarness.jpeg",
    icon: Droplets,
  },
  {
    id: "blood-pressure",
    tag: "PREVENTION",
    title: "Blood Pressure and Kidney Health",
    description:
      "Discover why blood pressure management matters and how it helps protect your kidneys.",
    time: "4 min read",
    image: "/image/blood-pressure.jpeg",
    icon: HeartPulse,
  },
  {
    id: "kidney-prevention",
    tag: "HEALTHY LIVING",
    title: "Kidney Disease Prevention",
    description:
      "Explore practical lifestyle changes, diet tips and healthy habits to keep your kidneys healthy.",
    time: "5 min read",
    image: "/image/healthy-living.jpeg",
    icon: Leaf,
  },
]

export const KidneyEducationSection = ({
  locale,
}: KidneyEducationSectionProps) => {
  const reducedMotion = useReducedMotion()
  const isNepali = locale === "ne"

  const text = {
    label: isNepali ? "मिर्गौला स्वास्थ्य शिक्षा" : "KIDNEY HEALTH EDUCATION",
    heading: isNepali
      ? "स्वस्थ जीवनका लागि ज्ञान।"
      : "Knowledge for a Healthier Life.",
    description: isNepali
      ? "मिर्गौलाको स्वास्थ्य बुझ्न, सम्भावित समस्या पहिचान गर्न र सही स्वास्थ्य निर्णय लिन उपयोगी जानकारी।"
      : "Explore simple, reliable and doctor-reviewed resources to understand kidney health, recognize early warning signs and make informed health decisions.",
    reviewed: isNepali ? "चिकित्सकद्वारा समीक्षा" : "Doctor Reviewed",
    easy: isNepali ? "सजिलै बुझिने" : "Easy to Understand",
    patient: isNepali ? "बिरामी केन्द्रित" : "Patient Focused",
    read: isNepali ? "लेख पढ्नुहोस्" : "Read Article",
    reminder: isNepali
      ? "महत्त्वपूर्ण स्वास्थ्य जानकारी"
      : "An Important Health Reminder",
    reminderText: isNepali
      ? "यी शैक्षिक सामग्री सामान्य जानकारीका लागि मात्र हुन्। यसले व्यक्तिगत चिकित्सकीय सल्लाह, निदान वा उपचारको स्थान लिन सक्दैन।"
      : "These educational resources are for general awareness only and do not replace professional medical advice, diagnosis or treatment.",
    question: isNepali
      ? "मिर्गौलाको स्वास्थ्यबारे प्रश्न छ?"
      : "Have a Question About Your Kidney Health?",
    consult: isNepali
      ? "डा. अनुराग प्रसाद सिंहसँग परामर्श"
      : "Consult Dr. Anurag Prasad Singh",
  }

  return (
    <section
      id="kidney-education"
      className="relative overflow-hidden bg-[#f2fafb] py-20 sm:py-24"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#9ce5df]/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-[#b4e9ed]/40 blur-3xl" />

      {/* Hero */}
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="mx-auto mb-14 max-w-4xl text-center"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#159b91]/40 bg-white/80 px-5 py-2 text-sm font-bold tracking-wide text-[#087c78] shadow-sm">
            <BookOpen size={17} />
            {text.label}
          </div>

          <h2 className="text-4xl font-extrabold leading-tight tracking-tight text-[#102d3c] sm:text-5xl lg:text-6xl">
            {isNepali ? (
              text.heading
            ) : (
              <>
                Knowledge for a{" "}
                <span className="bg-gradient-to-r from-[#087c78] to-[#10a783] bg-clip-text text-transparent">
                  Healthier Life.
                </span>
              </>
            )}
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-[#526b78] sm:text-lg">
            {text.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-sm font-semibold text-[#193746]">
            <div className="flex items-center gap-2">
              <ShieldCheck size={23} className="text-[#087f77]" />
              {text.reviewed}
            </div>

            <div className="hidden h-6 w-px bg-[#b9d7d7] sm:block" />

            <div className="flex items-center gap-2">
              <HeartPulse size={25} className="text-[#087f77]" />
              {text.easy}
            </div>

            <div className="hidden h-6 w-px bg-[#b9d7d7] sm:block" />

            <div className="flex items-center gap-2">
              <Users size={24} className="text-[#087f77]" />
              {text.patient}
            </div>
          </div>
        </motion.div>

        {/* Article cards */}
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article, index) => {
            const Icon = article.icon

            return (
              <motion.article
                key={article.id}
                initial={reducedMotion ? false : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: reducedMotion ? 0 : index * 0.08,
                }}
                whileHover={reducedMotion ? undefined : { y: -7 }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white bg-white shadow-[0_8px_30px_rgba(18,74,82,0.08)] transition-shadow duration-300 hover:shadow-[0_18px_45px_rgba(18,74,82,0.16)]"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden bg-[#d9eeee] sm:h-52">
                  <img
                    src={article.image}
                    alt={article.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#062b35]/30 via-transparent to-transparent" />

                  <div className="absolute bottom-0 left-5 translate-y-1/2">
                    <div className="flex items-center gap-2 rounded-full border border-[#d9efec] bg-white px-4 py-2 text-xs font-extrabold text-[#173746] shadow-md">
                      <Icon size={15} className="text-[#078b7b]" />
                      {article.tag}
                    </div>
                  </div>
                </div>

                {/* Card content */}
                <div className="flex flex-1 flex-col px-6 pb-6 pt-8">
                  <h3 className="text-xl font-extrabold leading-snug text-[#102d3c] transition-colors group-hover:text-[#07877d]">
                    {article.title}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-6 text-[#536b78]">
                    {article.description}
                  </p>

                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#e8f0f0] pt-5">
                    <div className="flex items-center gap-2 whitespace-nowrap text-sm font-medium text-[#536b78]">
                      <Clock size={16} />
                      {article.time}
                    </div>

                    <a
                      href={`/kidney-education/${article.id}`}
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#087b79] to-[#07515c] px-4 py-2.5 text-sm font-bold text-white shadow-md transition-all hover:from-[#079b84] hover:to-[#087b79] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#078b7b] focus:ring-offset-2"
                    >
                      {text.read}
                      <ArrowRight size={16} />
                    </a>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>

      {/* Health reminder */}
      <div className="relative mx-auto mt-16 max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid items-center gap-8 rounded-3xl border border-[#247d7e] bg-gradient-to-br from-[#07505a] via-[#073c4a] to-[#062c3a] p-7 text-white shadow-[0_18px_45px_rgba(5,58,67,0.2)] sm:p-10 lg:grid-cols-[1.3fr_1fr]"
        >
          <div className="flex items-start gap-5">
            <div className="hidden h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-[#6de0c9]/30 bg-[#ffffff]/10 text-[#7df0d4] sm:flex">
              <HeartPulse size={42} />
            </div>

            <div>
              <h3 className="text-2xl font-extrabold">
                {text.reminder}
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-[#d5e9e9]">
                {text.reminderText}
              </p>
            </div>
          </div>

          <div className="border-t border-white/20 pt-7 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div className="mb-5 flex items-center gap-4">
              <CalendarDays size={35} className="shrink-0 text-[#7de5cf]" />
              <h4 className="text-lg font-extrabold leading-snug">
                {text.question}
              </h4>
            </div>

            <a
              href="/#consultation-locations"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#75f0cf] to-[#9af5d8] px-5 py-4 text-center text-sm font-extrabold text-[#073a40] shadow-lg transition-transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#07505a]"
            >
              <Stethoscope size={18} />
              {text.consult}
              <ArrowRight size={17} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default KidneyEducationSection