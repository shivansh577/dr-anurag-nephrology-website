import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import Head from "next/head"
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Droplets,
  HeartPulse,
  ShieldCheck,
  Stethoscope,
  Apple,
} from "lucide-react"
import { Navigation } from "../../components/navigation"
import { Footer } from "../../components/footer"

const KidneyPrevention = () => {
  const [locale, setLocale] = useState<"en" | "ne">("en")
  const isNepali = locale === "ne"

  const tips = [
    {
      icon: Activity,
      title: "Stay Physically Active",
      titleNe: "शारीरिक रूपमा सक्रिय रहनुहोस्",
      description:
        "Regular physical activity supports cardiovascular health and helps manage blood pressure and blood glucose.",
      descriptionNe:
        "नियमित शारीरिक गतिविधिले मुटुको स्वास्थ्य सुधार गर्न र रक्तचाप तथा रक्तचिनी नियन्त्रणमा मद्दत गर्छ।",
    },
    {
      icon: Droplets,
      title: "Stay Properly Hydrated",
      titleNe: "पर्याप्त तरल पदार्थ लिनुहोस्",
      description:
        "Drink an appropriate amount of water for your needs. People with advanced kidney or heart conditions may need individual fluid advice.",
      descriptionNe:
        "आफ्नो आवश्यकता अनुसार पानी पिउनुहोस्। मिर्गौला वा मुटुको गम्भीर समस्या भएका व्यक्तिले चिकित्सकको सल्लाहअनुसार तरल पदार्थ लिनुपर्छ।",
    },
    {
      icon: HeartPulse,
      title: "Control Blood Pressure and Diabetes",
      titleNe: "रक्तचाप र मधुमेह नियन्त्रण गर्नुहोस्",
      description:
        "Monitor blood pressure and blood glucose, follow your treatment plan and attend recommended check-ups.",
      descriptionNe:
        "रक्तचाप र रक्तचिनी जाँच गर्नुहोस्, उपचार योजना पालना गर्नुहोस् र नियमित स्वास्थ्य परीक्षण गराउनुहोस्।",
    },
    {
      icon: Apple,
      title: "Choose a Balanced Diet",
      titleNe: "सन्तुलित आहार खानुहोस्",
      description:
        "Choose a balanced diet with vegetables, fruits and minimally processed foods. Individual dietary needs may vary in kidney disease.",
      descriptionNe:
        "तरकारी, फलफूल र कम प्रशोधित खाद्य पदार्थ समावेश भएको सन्तुलित आहार खानुहोस्। मिर्गौला रोगमा आहारको आवश्यकता फरक हुन सक्छ।",
    },
    {
      icon: ShieldCheck,
      title: "Avoid Smoking and Unnecessary Medicines",
      titleNe: "धूम्रपान र अनावश्यक औषधिबाट बच्नुहोस्",
      description:
        "Avoid tobacco and consult a healthcare professional before using painkillers or supplements regularly.",
      descriptionNe:
        "सुर्तीजन्य पदार्थबाट टाढा रहनुहोस् र दुखाइ कम गर्ने औषधि वा सप्लिमेन्ट नियमित प्रयोग गर्नुअघि चिकित्सकसँग सल्लाह लिनुहोस्।",
    },
    {
      icon: CheckCircle2,
      title: "Get Regular Kidney Check-ups",
      titleNe: "नियमित मिर्गौला परीक्षण गराउनुहोस्",
      description:
        "People at increased risk may benefit from blood and urine tests to detect kidney problems early.",
      descriptionNe:
        "जोखिममा रहेका व्यक्तिले मिर्गौलाको समस्या समयमै पत्ता लगाउन रगत र पिसाब परीक्षण गराउन सक्छन्।",
    },
  ]

  const screeningTests = [
    "Blood pressure measurement",
    "Blood creatinine and eGFR",
    "Urine albumin-to-creatinine ratio",
    "Individualised follow-up with a healthcare professional",
  ]

  const screeningTestsNe = [
    "रक्तचाप मापन",
    "रगतमा क्रिएटिनिन र eGFR परीक्षण",
    "पिसाबमा एल्बुमिन र क्रिएटिनिन अनुपात परीक्षण",
    "स्वास्थ्यकर्मीसँग व्यक्तिगत फलोअप",
  ]

  return (
    <main className="min-h-screen bg-[#F6FAF9] text-[#102C3C]">
      <Head>
        <title>Prevent Kidney Disease | Dr. Anurag Prasad Singh</title>
        <meta
          name="description"
          content="Learn practical steps to protect kidney health and reduce preventable kidney disease risk."
        />
        <meta property="og:title" content="Prevent Kidney Disease" />
        <meta
          property="og:description"
          content="Practical kidney prevention tips for better long-term kidney health."
        />
        <meta property="og:type" content="article" />
      </Head>
      <Navigation locale={locale} setLocale={setLocale} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#071D29] via-[#102C3C] to-[#0D4545] px-5 py-16 text-white md:py-24">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-emerald-400/10 blur-3xl" />
        <div className="absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-teal-400/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wider text-emerald-200">
              <ShieldCheck size={15} />
              {isNepali ? "मिर्गौला रोगको रोकथाम" : "PREVENTION & WELLNESS"}
            </span>

            <h1 className="mt-6 max-w-xl text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
              {isNepali
                ? "मिर्गौला रोगबाट कसरी बच्ने?"
                : "Kidney Disease Prevention"}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-300">
              {isNepali
                ? "स्वस्थ जीवनशैली, नियमित परीक्षण र जोखिम कारकहरूको नियन्त्रणले मिर्गौलाको स्वास्थ्य जोगाउन मद्दत गर्न सक्छ।"
                : "Discover practical lifestyle habits, regular health checks and preventive steps that can help protect your kidneys."}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-5 text-sm text-slate-300">
              <span className="flex items-center gap-2">
                <Clock size={16} />
                {isNepali ? "५ मिनेट पढ्ने समय" : "5 min read"}
              </span>
              <span className="flex items-center gap-2">
                <ShieldCheck size={16} />
                {isNepali ? "सामान्य स्वास्थ्य शिक्षा" : "General Health Education"}
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-3 rounded-3xl bg-emerald-400/20 blur-xl" />
            <Image
              src="/image/healthy-living.jpeg"
              alt="Healthy lifestyle and kidney health"
              width={700}
              height={500}
              priority
              className="relative h-72 w-full rounded-3xl border border-white/20 object-cover shadow-2xl md:h-96"
            />
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:py-16">
        <div className="rounded-3xl border border-[#DCEAE4] bg-white p-7 shadow-sm md:p-10">
          <div className="flex items-center gap-3">
            <HeartPulse size={27} className="text-[#16876A]" />
            <h2 className="text-2xl font-extrabold">
              {isNepali
                ? "मिर्गौलाको स्वास्थ्य किन महत्त्वपूर्ण छ?"
                : "Why Is Kidney Health Important?"}
            </h2>
          </div>

          <p className="mt-5 text-base leading-8 text-slate-600">
            {isNepali
              ? "मिर्गौलाले रगतबाट फोहोर पदार्थ र अतिरिक्त तरल पदार्थ हटाउने, शरीरमा इलेक्ट्रोलाइटको सन्तुलन कायम राख्ने र रक्तचाप नियन्त्रणमा मद्दत गर्ने महत्त्वपूर्ण काम गर्छ। यसको स्वास्थ्य जोगाउन जोखिम कारकहरू नियन्त्रण गर्नु आवश्यक छ।"
              : "Your kidneys remove waste and excess fluid from the blood, help maintain electrolyte balance and play an important role in blood pressure regulation. Protecting kidney health means managing risk factors and identifying problems early."}
          </p>
        </div>
      </section>

      {/* Prevention tips */}
      <section className="mx-auto max-w-6xl px-5 pb-16">
        <div className="mb-9">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#16876A]">
            {isNepali ? "स्वस्थ बानीहरू" : "HEALTHY HABITS"}
          </span>
          <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">
            {isNepali
              ? "मिर्गौला स्वस्थ राख्ने ६ उपाय"
              : "6 Ways to Help Protect Your Kidneys"}
          </h2>
          <p className="mt-4 max-w-2xl leading-8 text-slate-600">
            {isNepali
              ? "दैनिक जीवनमा अपनाउन सकिने केही उपयोगी बानीहरू।"
              : "Simple habits that can make a meaningful difference to your overall and kidney health."}
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {tips.map((tip, index) => {
            const Icon = tip.icon

            return (
              <div
                key={tip.title}
                className="group rounded-2xl border border-[#DCEAE4] bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-emerald-300 hover:shadow-xl"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-[#16876A] transition group-hover:bg-[#16876A] group-hover:text-white">
                  <Icon size={24} />
                </div>

                <span className="text-xs font-bold tracking-widest text-[#16876A]">
                  0{index + 1}
                </span>

                <h3 className="mt-2 text-lg font-bold text-[#102C3C]">
                  {isNepali ? tip.titleNe : tip.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {isNepali ? tip.descriptionNe : tip.description}
                </p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Who should be screened */}
      <section className="mx-auto max-w-6xl px-5 pb-16">
        <div className="grid gap-8 overflow-hidden rounded-3xl bg-[#102C3C] p-8 text-white md:grid-cols-2 md:p-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-300">
              {isNepali ? "समयमै पहिचान" : "EARLY DETECTION"}
            </span>
            <h2 className="mt-4 text-3xl font-extrabold">
              {isNepali
                ? "कसले मिर्गौला परीक्षण गराउनुपर्छ?"
                : "Who Should Consider Kidney Screening?"}
            </h2>
            <p className="mt-5 leading-8 text-slate-300">
              {isNepali
                ? "मधुमेह, उच्च रक्तचाप, मुटु तथा रक्तनलीसम्बन्धी रोग, मिर्गौला रोगको पारिवारिक इतिहास वा पहिले मिर्गौलासम्बन्धी समस्या भएका व्यक्तिले आवश्यक परीक्षणबारे स्वास्थ्यकर्मीसँग सल्लाह गर्नुपर्छ।"
                : "People with diabetes, high blood pressure, cardiovascular disease, a family history of kidney disease or previous kidney problems should discuss appropriate screening with their healthcare professional."}
            </p>
          </div>

          <div className="space-y-4">
            {screeningTests.map((item, index) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4"
              >
                <CheckCircle2 className="mt-0.5 shrink-0 text-emerald-300" size={20} />
                <span className="text-sm leading-6 text-slate-200">
                  {isNepali ? screeningTestsNe[index] : item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reminder */}
      <section className="mx-auto max-w-6xl px-5 pb-16">
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-7">
          <div className="flex items-center gap-3">
            <ShieldCheck className="text-[#16876A]" size={27} />
            <h2 className="text-xl font-bold text-[#102C3C]">
              {isNepali ? "महत्त्वपूर्ण स्वास्थ्य जानकारी" : "Important Health Reminder"}
            </h2>
          </div>
          <p className="mt-4 text-sm leading-8 text-slate-700">
            {isNepali
              ? "यी सुझावहरू सामान्य स्वास्थ्य शिक्षाका लागि हुन्। सबैले एउटै तरल पदार्थ वा आहार योजना पालना गर्नुपर्छ भन्ने छैन। मिर्गौला रोग भएका व्यक्तिलाई व्यक्तिगत सल्लाह आवश्यक पर्न सक्छ। आफ्नो स्वास्थ्य अवस्थाअनुसार योग्य स्वास्थ्यकर्मीसँग परामर्श गर्नुहोस्।"
              : "These recommendations are for general education. Not everyone should follow the same fluid or dietary plan. People with kidney disease may need individual advice. Consult a qualified healthcare professional for personal assessment and treatment."}
          </p>
        </div>
      </section>

      {/* Consultation CTA */}
      <section className="mx-auto max-w-6xl px-5 pb-16">
        <div className="flex flex-col items-center justify-between gap-6 rounded-3xl bg-gradient-to-r from-[#071D29] to-[#14564B] p-8 text-center text-white md:flex-row md:text-left md:p-10">
          <div>
            <Stethoscope className="mx-auto mb-4 text-emerald-300 md:mx-0" size={30} />
            <h2 className="text-2xl font-bold">
              {isNepali ? "मिर्गौलाको स्वास्थ्यको ख्याल राख्नुहोस्" : "Take Care of Your Kidney Health"}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-300">
              {isNepali
                ? "मिर्गौलाको स्वास्थ्यसम्बन्धी व्यक्तिगत समस्याका लागि योग्य स्वास्थ्यकर्मीसँग परामर्श गर्नुहोस्।"
                : "For personal kidney health concerns, consult a qualified healthcare professional."}
            </p>
          </div>

          <Link
            href="/#consultation-locations"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-emerald-500 px-6 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-[#102C3C]"
          >
            {isNepali ? "परामर्श स्थानहरू हेर्नुहोस्" : "View Consultation Locations"}
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* Article navigation */}
      <section className="mx-auto max-w-6xl px-5 pb-16">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#DCEAE4] pt-7">
          <Link
            href="/kidney-education/blood-pressure"
            className="inline-flex items-center gap-2 font-semibold text-[#16876A] hover:text-[#102C3C]"
          >
            <ArrowLeft size={18} />
            {isNepali ? "अघिल्लो लेख" : "Previous Article"}
          </Link>

          <Link
            href="/education#articles"
            className="inline-flex items-center gap-2 rounded-full bg-[#102C3C] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#16876A]"
          >
            <BookOpen size={17} />
            {isNepali ? "सबै लेखहरू" : "All Articles"}
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <Footer locale={locale} />
    </main>
  )
}

export default KidneyPrevention