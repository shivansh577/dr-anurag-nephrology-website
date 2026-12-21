import Image from "next/image"
import Link from "next/link"
import dynamic from "next/dynamic"
import Head from "next/head"
import { useMemo, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  ArrowRight,
  BookOpen,
  Clock3,
  Activity,
  HeartPulse,
  Microscope,
  Droplets,
  ShieldCheck,
  Search,
  Stethoscope,
  ChevronRight,
  Sparkles,
  Heart,
  X,
  BookMarked,
} from "lucide-react"

import { Navigation } from "../components/navigation"
import { Footer } from "../components/footer"

type Locale = "en" | "ne"

const DualKidneyMiniViewer = dynamic(
  () => import("../components/dual-kidney-mini-viewer"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full min-h-[260px] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-teal-300/20 border-t-teal-300" />
      </div>
    ),
  }
)

const articles = [
  {
    id: 1,
    category: { en: "Kidney Basics", ne: "मिर्गौला परिचय" },
    icon: Activity,
    color: "from-teal-500 to-emerald-500",
    readingTime: "5 min",
    title: {
      en: "Understanding Kidney Function",
      ne: "मिर्गौलाको कार्यप्रणाली बुझौं",
    },
    subtitle: {
      en: "Discover how your kidneys filter blood, remove waste and maintain the body's balance.",
      ne: "मिर्गौलाले कसरी रगत सफा गर्छ र शरीरको सन्तुलन कायम राख्छ भन्ने बुझ्नुहोस्।",
    },
    link: "/kidney-education/kidney-basics",
  },
  {
    id: 2,
    category: { en: "Early Detection", ne: "प्रारम्भिक पहिचान" },
    icon: HeartPulse,
    color: "from-rose-500 to-orange-400",
    readingTime: "7 min",
    title: {
      en: "Early Signs of Kidney Disease",
      ne: "मिर्गौला रोगका प्रारम्भिक लक्षणहरू",
    },
    subtitle: {
      en: "Learn to recognize possible warning signs and understand when medical evaluation is important.",
      ne: "मिर्गौला रोगका सम्भावित लक्षणहरू र स्वास्थ्य जाँचको महत्त्व बुझ्नुहोस्।",
    },
    link: "/kidney-education/warning-signs",
  },
  {
    id: 3,
    category: { en: "Diagnostic Tests", ne: "निदान परीक्षण" },
    icon: Microscope,
    color: "from-blue-500 to-cyan-400",
    readingTime: "6 min",
    title: {
      en: "Kidney Function Tests Explained",
      ne: "मिर्गौला कार्य परीक्षणबारे जानकारी",
    },
    subtitle: {
      en: "Understand creatinine, eGFR, urine tests and what your kidney reports can indicate.",
      ne: "क्रिएटिनिन, eGFR र पिसाब परीक्षणले के जनाउँछन् भन्ने बुझ्नुहोस्।",
    },
    link: "/kidney-education/kidney-tests",
  },
  {
    id: 4,
    category: { en: "Health Conditions", ne: "स्वास्थ्य अवस्था" },
    icon: Droplets,
    color: "from-violet-500 to-purple-400",
    readingTime: "8 min",
    title: {
      en: "Diabetes and Kidney Health",
      ne: "मधुमेह र मिर्गौला स्वास्थ्य",
    },
    subtitle: {
      en: "Explore how diabetes can affect the kidneys and how regular monitoring helps.",
      ne: "मधुमेहले मिर्गौलामा पार्ने असर र नियमित जाँचको महत्त्व जान्नुहोस्।",
    },
    link: "/kidney-education/diabetes-kidney-health",
  },
  {
    id: 5,
    category: { en: "Prevention", ne: "रोकथाम" },
    icon: ShieldCheck,
    color: "from-amber-500 to-yellow-400",
    readingTime: "6 min",
    title: {
      en: "Blood Pressure and Kidney Health",
      ne: "रक्तचाप र मिर्गौला स्वास्थ्य",
    },
    subtitle: {
      en: "Learn why controlling blood pressure is essential for protecting kidney health.",
      ne: "मिर्गौलाको स्वास्थ्य जोगाउन रक्तचाप नियन्त्रण किन आवश्यक छ भन्ने जान्नुहोस्।",
    },
    link: "/kidney-education/blood-pressure",
  },
  {
    id: 6,
    category: { en: "Healthy Living", ne: "स्वस्थ जीवनशैली" },
    icon: HeartPulse,
    color: "from-emerald-500 to-teal-400",
    readingTime: "5 min",
    title: {
      en: "Kidney Disease Prevention",
      ne: "मिर्गौला रोगबाट बच्ने उपायहरू",
    },
    subtitle: {
      en: "Explore practical lifestyle habits that can support long-term kidney health.",
      ne: "दीर्घकालीन मिर्गौला स्वास्थ्यका लागि उपयोगी जीवनशैलीका बानीहरू जान्नुहोस्।",
    },
    link: "/kidney-education/kidney-prevention",
  },
]

const categories = [
  { id: "all", en: "All Topics", ne: "सबै विषय" },
  { id: "Kidney Basics", en: "Kidney Basics", ne: "मिर्गौला परिचय" },
  { id: "Early Detection", en: "Early Detection", ne: "प्रारम्भिक पहिचान" },
  { id: "Diagnostic Tests", en: "Diagnostic Tests", ne: "निदान परीक्षण" },
  { id: "Health Conditions", en: "Health Conditions", ne: "स्वास्थ्य अवस्था" },
  { id: "Prevention", en: "Prevention", ne: "रोकथाम" },
  { id: "Healthy Living", en: "Healthy Living", ne: "स्वस्थ जीवनशैली" },
]

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
}

export default function EducationPage() {
  const [locale, setLocale] = useState<Locale>("en")
  const [search, setSearch] = useState("")
  const [activeCategory, setActiveCategory] = useState("all")

  const isNepali = locale === "ne"

  const filteredArticles = useMemo(() => {
    const query = search.trim().toLowerCase()

    return articles.filter((article) => {
      const matchesCategory =
        activeCategory === "all" || article.category.en === activeCategory

      const matchesSearch =
        !query ||
        article.title[locale].toLowerCase().includes(query) ||
        article.subtitle[locale].toLowerCase().includes(query) ||
        article.category[locale].toLowerCase().includes(query) ||
        article.title.en.toLowerCase().includes(query) ||
        article.category.en.toLowerCase().includes(query)

      return matchesCategory && matchesSearch
    })
  }, [search, activeCategory, locale])

  return (
    <main className="min-h-screen overflow-hidden bg-[#f7faf9] text-[#102d3a]">
      <Head>
        <title>Kidney Education | Dr. Anurag Prasad Singh</title>
        <meta
          name="description"
          content="Learn about kidney health, prevention, blood pressure, diabetes and kidney function tests."
        />
        <meta property="og:title" content="Kidney Education" />
        <meta
          property="og:description"
          content="Patient education resources for kidney health and prevention."
        />
        <meta property="og:type" content="website" />
      </Head>
      <Navigation locale={locale} setLocale={setLocale} />

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#061d2a]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_45%,rgba(13,148,136,0.25),transparent_45%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(110deg,rgba(6,29,42,0.98)_0%,rgba(6,29,42,0.9)_48%,rgba(6,29,42,0.45)_100%)]" />

        <div className="absolute -right-40 -top-48 h-[600px] w-[600px] rounded-full border border-teal-300/[0.08]" />
        <div className="absolute -right-20 -top-28 h-[440px] w-[440px] rounded-full border border-teal-300/[0.08]" />
        <div className="absolute right-20 top-20 h-[280px] w-[280px] rounded-full border border-teal-300/[0.08]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 pb-20 pt-28 md:grid-cols-[1.05fr_0.95fr] md:pb-28 md:pt-36">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-teal-300/20 bg-teal-300/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-teal-200">
              <Sparkles size={15} />
              {isNepali
                ? "मिर्गौला स्वास्थ्य ज्ञान केन्द्र"
                : "The Kidney Health Knowledge Hub"}
            </div>

            <p className="mb-5 text-xs font-bold uppercase tracking-[0.28em] text-teal-300">
              {isNepali
                ? "बुझ्नुहोस् · सिक्नुहोस् · स्वस्थ रहनुहोस्"
                : "Understand · Learn · Stay Healthy"}
            </p>

            <h1 className="max-w-2xl text-4xl font-bold leading-[1.15] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[4.35rem]">
              {isNepali ? (
                <>
                  आफ्नो मिर्गौला
                  <span className="block text-teal-300">बुझ्नुहोस्।</span>
                </>
              ) : (
                <>
                  Knowledge is the
                  <span className="block text-teal-300">first step to</span>
                  better health.
                </>
              )}
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 md:text-lg">
              {isNepali
                ? "मिर्गौलाको स्वास्थ्य, रोगका लक्षण, परीक्षण र रोकथामबारे भरपर्दो जानकारी सरल भाषामा प्राप्त गर्नुहोस्।"
                : "Explore reliable educational resources about kidney health, common conditions, diagnostic tests and prevention — explained in simple language."}
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#articles"
                className="group inline-flex items-center gap-3 rounded-full bg-teal-400 px-7 py-4 text-sm font-bold text-[#062330] shadow-xl shadow-teal-500/20 transition duration-300 hover:-translate-y-1 hover:bg-teal-300"
              >
                {isNepali ? "लेखहरू अन्वेषण गर्नुहोस्" : "Explore the Library"}
                <ArrowRight size={17} className="transition group-hover:translate-x-1" />
              </a>

              <button
                onClick={() => setLocale(isNepali ? "en" : "ne")}
                className="rounded-full border border-white/20 px-6 py-4 text-sm font-semibold text-white transition hover:border-teal-300/50 hover:bg-white/10"
              >
                {isNepali ? "Read in English" : "नेपालीमा पढ्नुहोस्"}
              </button>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-slate-300">
              <span className="flex items-center gap-2">
                <ShieldCheck size={17} className="text-teal-300" />
                {isNepali ? "स्वास्थ्य शिक्षा" : "Health Education"}
              </span>
              <span className="flex items-center gap-2">
                <Stethoscope size={17} className="text-teal-300" />
                {isNepali ? "मिर्गौला हेरचाह" : "Kidney Care"}
              </span>
            </div>
          </motion.div>

          {/* VISUAL SHOWCASE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, x: 25 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative mx-auto w-full max-w-[550px]"
          >
            <div className="absolute inset-8 rounded-full bg-teal-400/20 blur-[90px]" />

            <div className="relative overflow-hidden rounded-[2.3rem] border border-white/10 bg-white/[0.055] p-3 shadow-2xl backdrop-blur-xl">
              <div className="relative overflow-hidden rounded-[1.8rem] bg-[#0b3040]">
                <Image
                  src="/kidney-hero.jpeg"
                  alt="Kidney health educational visual"
                  width={1024}
                  height={1024}
                  priority
                  className="h-[300px] w-full object-cover opacity-80 sm:h-[370px]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#061d2a] via-transparent to-transparent" />

                <div className="absolute left-5 top-5 rounded-full border border-white/20 bg-[#071e2b]/65 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-teal-200 backdrop-blur-md">
                  {isNepali ? "मिर्गौला स्वास्थ्य" : "Kidney Health"}
                </div>

                <div className="absolute bottom-5 left-5 right-5">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-300">
                    {isNepali ? "ज्ञानले सशक्त बनाउँछ" : "Knowledge empowers"}
                  </p>
                  <p className="mt-2 max-w-sm text-xl font-semibold leading-snug text-white sm:text-2xl">
                    {isNepali
                      ? "आफ्नो मिर्गौलालाई बुझ्नुहोस्। आफ्नो स्वास्थ्य जोगाउनुहोस्।"
                      : "Understand your kidneys. Make informed health decisions."}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 p-3">
                <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                  <BookOpen size={19} className="text-teal-300" />
                  <p className="mt-3 text-xl font-bold text-white">06</p>
                  <p className="mt-1 text-xs text-slate-400">
                    {isNepali ? "शैक्षिक विषयहरू" : "Learning topics"}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                  <HeartPulse size={19} className="text-teal-300" />
                  <p className="mt-3 text-xl font-bold text-white">EN / ने</p>
                  <p className="mt-1 text-xs text-slate-400">
                    {isNepali ? "दुई भाषामा" : "Bilingual resources"}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-teal-300/40 to-transparent" />
      </section>

      {/* INTRODUCTION */}
      <section className="relative overflow-hidden px-6 py-20 md:py-28">
        <div className="absolute -left-32 top-10 h-72 w-72 rounded-full bg-teal-100/60 blur-3xl" />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          transition={{ duration: 0.7 }}
          className="relative mx-auto max-w-4xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-teal-800">
            <Sparkles size={14} />
            {isNepali ? "जानकारी नै शक्ति हो" : "Learn About Your Health"}
          </span>

          <h2 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-[#102d3a] md:text-5xl">
            {isNepali
              ? "मिर्गौला स्वास्थ्य बुझ्नु किन महत्त्वपूर्ण छ?"
              : "A little knowledge can make a meaningful difference."}
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-slate-600 md:text-lg">
            {isNepali
              ? "मिर्गौलाले शरीरमा महत्त्वपूर्ण भूमिका खेल्छ। सही जानकारीले सम्भावित समस्या बुझ्न, समयमै जाँच गराउन र स्वस्थ जीवनशैली अपनाउन मद्दत गर्छ।"
              : "Your kidneys perform essential functions every day. Understanding how they work, recognizing possible warning signs and learning about prevention can help you make informed decisions about your health."}
          </p>
        </motion.div>
      </section>

      {/* 3D KIDNEY FEATURE */}
      <section className="px-6 pb-20">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-teal-100 bg-[#eaf5f2]">
          <div className="grid items-center gap-8 p-7 md:grid-cols-2 md:p-12">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ duration: 0.7 }}
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-teal-800 shadow-sm">
                <Activity size={15} />
                {isNepali ? "मिर्गौलाको संरचना" : "Explore Kidney Anatomy"}
              </span>

              <h2 className="mt-5 text-3xl font-bold leading-tight text-[#102d3a] md:text-4xl">
                {isNepali
                  ? "मिर्गौलाको महत्त्व बुझ्नुहोस्"
                  : "A closer look at your kidneys."}
              </h2>

              <p className="mt-5 max-w-lg text-sm leading-8 text-slate-600 md:text-base">
                {isNepali
                  ? "मिर्गौला शरीरको महत्त्वपूर्ण अंग हो। यसले रगत छान्ने र शरीरको सन्तुलन कायम राख्ने काम गर्छ।"
                  : "Your kidneys are vital organs that help filter your blood and maintain the body's internal balance. Explore the educational resources to learn more about their role."}
              </p>

              <a
                href="#articles"
                className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#092735] px-6 py-3.5 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-teal-800"
              >
                {isNepali ? "थप जान्नुहोस्" : "Discover the topics"}
                <ArrowRight size={17} />
              </a>
            </motion.div>

            <div className="relative flex min-h-[300px] items-center justify-center overflow-hidden rounded-[1.7rem] border border-white/80 bg-gradient-to-br from-[#dcefeb] via-white to-[#d9eee9]">
              <div className="absolute h-64 w-64 rounded-full border border-teal-300/40" />
              <div className="absolute h-48 w-48 rounded-full border border-teal-300/30" />
              <div className="absolute h-32 w-32 rounded-full bg-teal-300/20 blur-2xl" />

              <div className="relative z-10 h-[310px] w-full max-w-[430px]">
                <DualKidneyMiniViewer />
              </div>

              <div className="absolute bottom-4 left-4 rounded-full border border-white bg-white/80 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.15em] text-teal-800 shadow-sm backdrop-blur">
                {isNepali ? "३D शैक्षिक दृश्य" : "3D Educational Visual"}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ARTICLE LIBRARY */}
      <section id="articles" className="scroll-mt-24 bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-between gap-7 md:flex-row md:items-end"
          >
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-teal-800">
                <BookMarked size={14} />
                {isNepali ? "शैक्षिक पुस्तकालय" : "The Learning Library"}
              </span>

              <h2 className="mt-5 text-3xl font-bold tracking-tight text-[#102d3a] md:text-5xl">
                {isNepali
                  ? "मिर्गौला स्वास्थ्यका लेखहरू"
                  : "Explore Kidney Health Topics"}
              </h2>

              <p className="mt-4 max-w-xl leading-7 text-slate-500">
                {isNepali
                  ? "आफ्नो स्वास्थ्यबारे अझ बढी जान्न उपयोगी लेखहरू पढ्नुहोस्।"
                  : "Explore simple, informative resources designed to help you understand your kidneys and make informed health decisions."}
              </p>
            </div>

            <div className="relative w-full md:max-w-sm">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder={isNepali ? "लेख खोज्नुहोस्..." : "Search the library..."}
                className="w-full rounded-full border border-slate-200 bg-[#f7faf9] py-4 pl-12 pr-12 text-sm text-slate-700 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-teal-700"
                >
                  <X size={17} />
                </button>
              )}
            </div>
          </motion.div>

          {/* CATEGORY FILTERS */}
          <div className="mt-10 flex gap-2 overflow-x-auto pb-3">
            {categories.map((category) => {
              const selected = activeCategory === category.id

              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  className={`shrink-0 rounded-full px-5 py-3 text-xs font-bold transition duration-300 ${
                    selected
                      ? "bg-[#092735] text-white shadow-lg shadow-[#092735]/15"
                      : "border border-slate-200 bg-white text-slate-500 hover:border-teal-300 hover:text-teal-800"
                  }`}
                >
                  {isNepali ? category.ne : category.en}
                </button>
              )
            })}
          </div>

          <div className="mt-8 flex items-center justify-between border-b border-slate-100 pb-5">
            <p className="text-sm font-semibold text-slate-500">
              {isNepali
                ? `${filteredArticles.length} वटा लेखहरू`
                : `${filteredArticles.length} learning resources`}
            </p>
            <span className="text-xs text-slate-400">
              {isNepali ? "आफ्नो गतिमा पढ्नुहोस्" : "Learn at your own pace"}
            </span>
          </div>

          {/* ARTICLE CARDS */}
          <motion.div
            layout
            className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredArticles.map((article, index) => {
                const Icon = article.icon

                return (
                  <motion.article
                    layout
                    key={article.id}
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35, delay: index * 0.04 }}
                    className="group relative flex h-full flex-col overflow-hidden rounded-[1.7rem] border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-teal-200 hover:shadow-2xl hover:shadow-teal-900/[0.09]"
                  >
                    <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${article.color}`} />

                    <div className="flex items-center justify-between gap-3">
                      <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${article.color} text-white shadow-lg transition duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                        <Icon size={25} />
                      </div>

                      <span className="rounded-full bg-slate-50 px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                        {article.category[locale]}
                      </span>
                    </div>

                    <h3 className="mt-7 text-xl font-bold leading-snug text-[#102d3a] transition group-hover:text-teal-700">
                      {article.title[locale]}
                    </h3>

                    <p className="mt-3 flex-1 text-sm leading-7 text-slate-500">
                      {article.subtitle[locale]}
                    </p>

                    <div className="mt-7 flex items-center justify-between border-t border-slate-100 pt-5">
                      <span className="flex items-center gap-2 text-xs font-medium text-slate-400">
                        <Clock3 size={14} />
                        {isNepali ? `${article.readingTime} पढाइ` : article.readingTime}
                      </span>

                      <Link
                        href={article.link}
                        className="inline-flex items-center gap-2 text-sm font-bold text-teal-700 transition-all group-hover:gap-3"
                      >
                        {isNepali ? "थप पढ्नुहोस्" : "Read Article"}
                        <ChevronRight size={17} />
                      </Link>
                    </div>
                  </motion.article>
                )
              })}
            </AnimatePresence>
          </motion.div>

          {filteredArticles.length === 0 && (
            <div className="rounded-3xl border border-dashed border-slate-200 py-20 text-center">
              <BookOpen className="mx-auto h-12 w-12 text-slate-300" />
              <p className="mt-5 font-semibold text-slate-600">
                {isNepali
                  ? "कुनै लेख भेटिएन। अर्को शब्द प्रयोग गर्नुहोस्।"
                  : "No articles found. Try another search or category."}
              </p>
              <button
                onClick={() => {
                  setSearch("")
                  setActiveCategory("all")
                }}
                className="mt-5 rounded-full bg-teal-50 px-5 py-3 text-sm font-bold text-teal-800 transition hover:bg-teal-100"
              >
                {isNepali ? "सबै लेखहरू देखाउनुहोस्" : "Show all articles"}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* HEALTH REMINDER */}
      <section className="relative overflow-hidden bg-[#eff7f4] px-6 py-20 md:py-24">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-teal-100/70 blur-3xl" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-[#092735] shadow-2xl"
        >
          <div className="absolute -right-20 -top-28 h-80 w-80 rounded-full border border-teal-300/10" />
          <div className="absolute -right-8 -top-16 h-56 w-56 rounded-full border border-teal-300/10" />
          <div className="absolute right-20 top-20 h-32 w-32 rounded-full bg-teal-400/10 blur-3xl" />

          <div className="relative grid items-center gap-10 p-8 md:grid-cols-[1fr_auto] md:p-14">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-teal-300">
                <ShieldCheck size={17} />
                {isNepali ? "स्वास्थ्य सचेतना" : "Your Health Matters"}
              </div>

              <h2 className="mt-5 max-w-2xl text-3xl font-bold leading-tight text-white md:text-4xl">
                {isNepali
                  ? "आफ्नो मिर्गौलाको स्वास्थ्यलाई प्राथमिकता दिनुहोस्।"
                  : "Your kidney health deserves attention."}
              </h2>

              <p className="mt-5 max-w-2xl text-sm leading-8 text-slate-300 md:text-base">
                {isNepali
                  ? "नियमित स्वास्थ्य जाँच र चिकित्सकको सल्लाह महत्त्वपूर्ण हुन्छ।"
                  : "Regular health check-ups and professional medical advice are important, especially if you have diabetes, high blood pressure or other risk factors."}
              </p>
            </div>

            <a
              href="/#consultation-locations"
              className="group inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-full bg-teal-400 px-7 py-4 text-sm font-bold text-[#082633] shadow-lg shadow-teal-500/10 transition hover:-translate-y-1 hover:bg-teal-300"
            >
              {isNepali ? "परामर्श स्थानहरू" : "Consultation Locations"}
              <ArrowRight size={17} className="transition group-hover:translate-x-1" />
            </a>
          </div>
        </motion.div>
      </section>

      {/* DISCLAIMER */}
      <section className="bg-[#f7faf9] px-6 py-9">
        <div className="mx-auto flex max-w-5xl items-start justify-center gap-3 text-center">
          <Heart size={15} className="mt-1 shrink-0 text-teal-600" />
          <p className="text-xs leading-7 text-slate-400">
            {isNepali
              ? "अस्वीकरण: यहाँ दिइएको सामग्री सामान्य स्वास्थ्य शिक्षाका लागि मात्र हो। यो व्यक्तिगत चिकित्सकीय सल्लाह, निदान वा उपचारको विकल्प होइन।"
              : "Disclaimer: The information on this page is intended for general educational purposes only. It is not a substitute for professional medical advice, diagnosis or treatment."}
          </p>
        </div>
      </section>

      <Footer locale={locale} />
    </main>
  )
}