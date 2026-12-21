import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import Head from "next/head"
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  HeartPulse,
  ShieldCheck,
  Stethoscope,
  Droplets,
  Clock,
  CheckCircle2,
  BookOpen,
} from "lucide-react"

import { Navigation } from "../../components/navigation"
import { Footer } from "../../components/footer"

const BloodPressureKidneyHealth = () => {
  const [locale, setLocale] = useState<"en" | "ne">("en")

  const isNepali = locale === "ne"

  const sections = [
    {
      title: "How Are Blood Pressure and Kidneys Connected?",
      titleNe: "रक्तचाप र मिर्गौलाबीच के सम्बन्ध छ?",
      content:
        "Your kidneys contain millions of tiny blood vessels that help filter waste and excess fluid from your blood. High blood pressure can damage these vessels over time, making it harder for your kidneys to work properly.",
      contentNe:
        "मिर्गौलामा रहेका साना रक्तनलीहरूले रगतबाट फोहोर पदार्थ र अतिरिक्त तरल पदार्थ छान्न मद्दत गर्छन्। उच्च रक्तचापले समयसँगै यी रक्तनलीहरूलाई क्षति पुर्‍याउन सक्छ।",
    },
    {
      title: "Can Kidney Disease Cause High Blood Pressure?",
      titleNe: "के मिर्गौलाको रोगले उच्च रक्तचाप गराउन सक्छ?",
      content:
        "Yes. Damaged kidneys may struggle to regulate salt, water and hormones that influence blood pressure. This can create a cycle in which high blood pressure damages the kidneys, and kidney disease makes blood pressure harder to control.",
      contentNe:
        "सक्छ। मिर्गौलाले नुन, पानी र रक्तचापलाई प्रभाव पार्ने हर्मोनहरू सन्तुलन गर्न नसक्दा रक्तचाप बढ्न सक्छ। यसले उच्च रक्तचाप र मिर्गौला रोगबीच चक्र सिर्जना गर्न सक्छ।",
    },
    {
      title: "Why Is Early Detection Important?",
      titleNe: "समयमै पहिचान किन महत्त्वपूर्ण छ?",
      content:
        "High blood pressure often has no noticeable symptoms. Regular blood pressure checks and appropriate kidney tests can help identify problems early, even when you feel well.",
      contentNe:
        "उच्च रक्तचापमा प्रायः स्पष्ट लक्षण देखिँदैन। नियमित रक्तचाप जाँच र आवश्यक मिर्गौला परीक्षणले समस्या समयमै पहिचान गर्न मद्दत गर्छ।",
    },
    {
      title: "How Can You Protect Your Kidneys?",
      titleNe: "मिर्गौलालाई कसरी सुरक्षित राख्ने?",
      content:
        "Follow your prescribed treatment, monitor your blood pressure, reduce excess salt, stay physically active, avoid tobacco and attend regular medical check-ups. Your healthcare professional can help set an appropriate blood pressure target.",
      contentNe:
        "चिकित्सकले दिएको उपचार पालना गर्नुहोस्, रक्तचाप नियमित जाँच गर्नुहोस्, अत्यधिक नुन कम गर्नुहोस्, शारीरिक रूपमा सक्रिय रहनुहोस् र नियमित स्वास्थ्य परीक्षण गराउनुहोस्।",
    },
  ]

  const tips = [
    {
      title: "Monitor Your Blood Pressure",
      description:
        "Check your blood pressure regularly and maintain a record of your readings.",
    },
    {
      title: "Reduce Excess Salt",
      description:
        "Limit excess salt and highly processed foods as part of a balanced diet.",
    },
    {
      title: "Take Medicines as Prescribed",
      description:
        "Do not stop or change prescribed medicines without consulting your doctor.",
    },
    {
      title: "Attend Regular Check-ups",
      description:
        "Ask your healthcare professional whether kidney function and urine tests are appropriate.",
    },
  ]

  return (
    <main className="min-h-screen bg-[#F6FAF9] text-[#102C3C]">
      <Head>
        <title>Blood Pressure and Kidney Health | Dr. Anurag Prasad Singh</title>
        <meta
          name="description"
          content="Understand the connection between blood pressure and kidney health, and learn practical prevention steps."
        />
        <meta property="og:title" content="Blood Pressure and Kidney Health" />
        <meta
          property="og:description"
          content="Learn how blood pressure affects kidney function and how to protect kidney health."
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
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wider text-emerald-200">
              <HeartPulse size={15} />
              {isNepali ? "रक्तचाप र मिर्गौला स्वास्थ्य" : "PREVENTION & KIDNEY HEALTH"}
            </div>

            <h1 className="max-w-xl text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
              {isNepali
                ? "रक्तचाप र मिर्गौला स्वास्थ्य"
                : "Blood Pressure and Kidney Health"}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-300">
              {isNepali
                ? "उच्च रक्तचापले मिर्गौलालाई कसरी असर गर्छ र आफ्नो मिर्गौलालाई सुरक्षित राख्न के गर्न सकिन्छ भन्ने जान्नुहोस्।"
                : "Discover how high blood pressure affects your kidneys and how managing it can help protect your kidney health."}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-5 text-sm text-slate-300">
              <span className="flex items-center gap-2">
                <Clock size={16} />
                {isNepali ? "४ मिनेट पढ्ने समय" : "4 min read"}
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
              src="/image/blood-pressure.jpeg"
              alt="Digital blood pressure monitor"
              width={700}
              height={500}
              priority
              className="relative h-72 w-full rounded-3xl border border-white/20 object-cover shadow-2xl md:h-96"
            />
          </div>
        </div>
      </section>

      {/* Article content */}
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-14 lg:grid-cols-[1fr_320px] lg:py-20">
        <article>
          <div className="mb-8 rounded-2xl border border-[#DCEAE4] bg-white p-6 shadow-sm">
            <div className="mb-3 flex items-center gap-3">
              <Activity className="text-[#16876A]" size={25} />
              <h2 className="text-xl font-bold">
                {isNepali ? "परिचय" : "Understanding the Connection"}
              </h2>
            </div>
            <p className="leading-8 text-slate-600">
              {isNepali
                ? "मिर्गौला र रक्तचाप एकअर्कासँग नजिकबाट सम्बन्धित छन्। रक्तचाप नियन्त्रणमा राख्नु मिर्गौलाको स्वास्थ्यका लागि महत्त्वपूर्ण हुन्छ।"
                : "Your kidneys and blood pressure are closely connected. Keeping blood pressure under control is an important part of protecting kidney health."}
            </p>
          </div>

          <div className="space-y-8">
            {sections.map((section, index) => (
              <section
                key={section.title}
                className="rounded-2xl border border-[#DCEAE4] bg-white p-6 shadow-sm"
              >
                <div className="flex items-start gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 font-bold text-[#16876A]">
                    {index + 1}
                  </span>
                  <div>
                    <h2 className="text-lg font-bold leading-snug text-[#102C3C]">
                      {isNepali ? section.titleNe : section.title}
                    </h2>
                    <p className="mt-3 text-sm leading-8 text-slate-600 md:text-base">
                      {isNepali ? section.contentNe : section.content}
                    </p>
                  </div>
                </div>
              </section>
            ))}
          </div>

          {/* Practical tips */}
          <section className="mt-10">
            <div className="mb-6 flex items-center gap-3">
              <CheckCircle2 className="text-[#16876A]" size={26} />
              <h2 className="text-2xl font-extrabold">
                {isNepali ? "मिर्गौला सुरक्षाका उपायहरू" : "Practical Kidney Protection Tips"}
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {tips.map((tip, index) => (
                <div
                  key={tip.title}
                  className="rounded-2xl border border-[#DCEAE4] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-[#16876A]">
                    {index === 0 && <Activity size={21} />}
                    {index === 1 && <Droplets size={21} />}
                    {index === 2 && <ShieldCheck size={21} />}
                    {index === 3 && <Stethoscope size={21} />}
                  </div>
                  <h3 className="font-bold text-[#102C3C]">
                    {isNepali
                      ? ["रक्तचाप जाँच गर्नुहोस्", "नुन कम गर्नुहोस्", "औषधि नियमित लिनुहोस्", "नियमित स्वास्थ्य परीक्षण"][index]
                      : tip.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {isNepali
                      ? [
                          "रक्तचाप नियमित जाँच गरी रेकर्ड राख्नुहोस्।",
                          "अत्यधिक नुन र प्रशोधित खाना कम गर्नुहोस्।",
                          "चिकित्सकको सल्लाहबिना औषधि परिवर्तन नगर्नुहोस्।",
                          "आवश्यक मिर्गौला परीक्षणबारे चिकित्सकसँग सल्लाह लिनुहोस्।",
                        ][index]
                      : tip.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Health reminder */}
          <section className="mt-10 rounded-2xl border border-[#DCEAE4] bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <ShieldCheck className="text-[#16876A]" size={26} />
              <h2 className="text-lg font-bold">
                {isNepali ? "महत्त्वपूर्ण स्वास्थ्य जानकारी" : "Important Health Reminder"}
              </h2>
            </div>
            <p className="mt-4 text-sm leading-8 text-slate-600">
              {isNepali
                ? "यो लेख सामान्य स्वास्थ्य जानकारीका लागि मात्र हो। यसले चिकित्सकीय सल्लाह, निदान वा उपचारको विकल्प प्रदान गर्दैन। आफ्नो स्वास्थ्य अवस्थाअनुसार चिकित्सकसँग परामर्श गर्नुहोस्।"
                : "This article is for general educational purposes only. It does not replace professional medical advice, diagnosis or treatment. Blood pressure targets and treatment plans should be individualized by a qualified healthcare professional."}
            </p>
          </section>

          {/* Navigation */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#DCEAE4] pt-7">
            <Link
              href="/kidney-education/diabetes-kidney-health"
              className="inline-flex items-center gap-2 font-semibold text-[#16876A] transition hover:text-[#102C3C]"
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
        </article>

        {/* Sidebar */}
        <aside className="space-y-5">
          <div className="rounded-2xl border border-[#DCEAE4] bg-white p-6 shadow-sm lg:sticky lg:top-28">
            <Stethoscope className="text-[#16876A]" size={28} />
            <h3 className="mt-4 text-lg font-bold">
              {isNepali ? "विशेषज्ञको सल्लाह चाहिन्छ?" : "Need Specialist Guidance?"}
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              {isNepali
                ? "मिर्गौला र रक्तचापसम्बन्धी व्यक्तिगत परामर्शका लागि चिकित्सकको परामर्श स्थानहरू हेर्नुहोस्।"
                : "For individual concerns about blood pressure and kidney health, explore the doctor's consultation locations."}
            </p>
            <Link
              href="/#consultation-locations"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#16876A] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#102C3C]"
            >
              {isNepali ? "परामर्श स्थानहरू हेर्नुहोस्" : "View Consultation Locations"}
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="rounded-2xl bg-gradient-to-br from-[#102C3C] to-[#071D29] p-6 text-white shadow-lg">
            <BookOpen className="text-emerald-300" size={25} />
            <h3 className="mt-4 text-lg font-bold">
              {isNepali ? "थप जानकारी पढ्नुहोस्" : "Continue Learning"}
            </h3>
            <p className="mt-2 text-sm leading-7 text-slate-300">
              {isNepali
                ? "मिर्गौलाको स्वास्थ्यबारे थप शैक्षिक लेखहरू पढ्नुहोस्।"
                : "Explore more educational articles about kidney health."}
            </p>
            <Link
              href="/education#articles"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-emerald-300 hover:text-white"
            >
              {isNepali ? "सबै लेखहरू" : "Back to Kidney Education"}
              <ArrowRight size={16} />
            </Link>
          </div>
        </aside>
      </section>

      <Footer locale={locale} />
    </main>
  )
}

export default BloodPressureKidneyHealth