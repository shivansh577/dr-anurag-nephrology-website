import { useState } from "react"
import Head from "next/head"
import Link from "next/link"
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Clock,
  Droplets,
  Activity,
  HeartPulse,
  ShieldCheck,
  Stethoscope,
  FlaskConical,
  CheckCircle2,
} from "lucide-react"
import { Navigation } from "../../components/navigation"
import { Footer } from "../../components/footer"
import Image from "next/image"

export default function KidneyBasicsPage() {
  const [locale, setLocale] = useState<"en" | "ne">("en")
  const isNepali = locale === "ne"

  const content = {
    back: isNepali ? "मिर्गौला शिक्षा" : "Back to Kidney Education",
    category: isNepali ? "मिर्गौला स्वास्थ्य" : "KIDNEY HEALTH EDUCATION",
    title: isNepali
      ? "मिर्गौलाले कसरी काम गर्छ?"
      : "Understanding Kidney Function",
    subtitle: isNepali
      ? "मिर्गौलाले रगत सफा गर्ने, शरीरमा तरल पदार्थ सन्तुलन राख्ने र स्वास्थ्य कायम राख्ने काम कसरी गर्छ भन्ने बुझ्नुहोस्।"
      : "Discover how your kidneys filter blood, remove waste, balance fluids and help maintain your overall health.",
    read: isNepali ? "५ मिनेट पढ्ने" : "5 min read",
    overview: isNepali ? "मिर्गौला के हो?" : "What Are the Kidneys?",
    overviewText: isNepali
      ? "मिर्गौला शरीरका दुईवटा सिमीको आकारका अंग हुन्। यी मेरुदण्डको दुवै छेउमा, करिब कम्मरको माथिल्लो भागमा हुन्छन्। प्रत्येक मिर्गौलामा लाखौँ साना फिल्टरहरू हुन्छन्, जसलाई नेफ्रोन भनिन्छ।"
      : "The kidneys are two bean-shaped organs located on either side of your spine, just below the rib cage. Each kidney contains about a million tiny filtering units called nephrons. These structures work continuously to keep your blood chemistry balanced.",
    functions: isNepali ? "मिर्गौलाका मुख्य कामहरू" : "What Do Your Kidneys Do?",
    functionsText: isNepali
      ? "मिर्गौलाले शरीरमा धेरै महत्त्वपूर्ण काम गर्छन्।"
      : "Your kidneys perform several essential functions that help your body stay healthy.",
    filter: isNepali ? "रगत छान्ने" : "Filter the Blood",
    filterText: isNepali
      ? "रगतबाट फोहोर पदार्थ र अतिरिक्त पानी हटाएर पिसाब बनाउँछन्।"
      : "They remove waste products and excess water from your blood, producing urine.",
    balance: isNepali ? "तरल पदार्थ सन्तुलन" : "Balance Body Fluids",
    balanceText: isNepali
      ? "शरीरमा पानी र आवश्यक खनिजको सन्तुलन कायम राख्छन्।"
      : "They regulate water and important minerals such as sodium and potassium.",
    pressure: isNepali ? "रक्तचाप नियन्त्रण" : "Help Control Blood Pressure",
    pressureText: isNepali
      ? "रक्तचाप नियन्त्रणमा सहयोग गर्ने हर्मोन र प्रणालीमा भूमिका खेल्छन्।"
      : "They help regulate blood pressure through hormones and fluid balance.",
    redCells: isNepali ? "रातो रक्तकोष बनाउन सहयोग" : "Support Red Blood Cell Production",
    redCellsText: isNepali
      ? "रातो रक्तकोष बनाउन आवश्यक इरिथ्रोपोइटिन नामक हर्मोन उत्पादन गर्छन्।"
      : "They produce a hormone called erythropoietin, which signals the bone marrow to make red blood cells.",
    bones: isNepali ? "हड्डी स्वस्थ राख्ने" : "Keep Bones Healthy",
    bonesText: isNepali
      ? "भिटामिन डीलाई सक्रिय बनाउन सहयोग गर्छन्, जुन हड्डीको स्वास्थ्यका लागि महत्त्वपूर्ण हुन्छ।"
      : "They activate vitamin D, which helps your body absorb calcium and maintain healthy bones.",
    process: isNepali ? "मिर्गौलाले कसरी काम गर्छ?" : "How Does Kidney Filtration Work?",
    processText: isNepali
      ? "रगत मिर्गौलामा प्रवेश गर्छ। नेफ्रोनले रगत छान्छन्, आवश्यक पदार्थ शरीरमा फर्काउँछन् र फोहोर पदार्थ पिसाबमार्फत बाहिर निकाल्छन्।"
      : "Blood enters the kidneys through the renal arteries. Tiny filtering units called nephrons separate waste and extra fluid from useful substances. Most water and essential nutrients are returned to the bloodstream, while the remaining waste becomes urine.",
    health: isNepali ? "मिर्गौलालाई स्वस्थ कसरी राख्ने?" : "How Can You Protect Your Kidneys?",
    healthItems: isNepali
      ? [
          "रक्तचाप र रगतमा चिनीको मात्रा नियन्त्रणमा राख्नुहोस्।",
          "पर्याप्त पानी पिउनुहोस् र आफ्नो स्वास्थ्य अवस्थाअनुसार मात्रा मिलाउनुहोस्।",
          "सन्तुलित आहार र नियमित शारीरिक गतिविधि अपनाउनुहोस्।",
          "चिकित्सकको सल्लाहबिना दुखाइ कम गर्ने औषधि लामो समयसम्म नखानुहोस्।",
          "जोखिम भएमा नियमित मिर्गौला परीक्षण गराउनुहोस्।",
        ]
      : [
          "Keep your blood pressure and blood sugar under control.",
          "Drink an appropriate amount of water for your health and activity level.",
          "Eat a balanced diet and stay physically active.",
          "Avoid prolonged or unnecessary use of pain medicines such as NSAIDs without medical advice.",
          "Get kidney function tests when recommended, especially if you have risk factors.",
        ],
    tests: isNepali ? "मिर्गौला स्वास्थ्य कसरी जाँच्ने?" : "How Is Kidney Health Checked?",
    testsText: isNepali
      ? "रगतमा क्रिएटिनिन र eGFR तथा पिसाबमा एल्बुमिन जाँचले मिर्गौलाको स्वास्थ्य बुझ्न मद्दत गर्छ।"
      : "Blood tests such as serum creatinine and estimated glomerular filtration rate (eGFR), along with urine albumin testing, help assess kidney health. Your healthcare professional may recommend additional tests depending on your situation.",
    reminder: isNepali ? "महत्त्वपूर्ण जानकारी" : "Important Health Reminder",
    reminderText: isNepali
      ? "मिर्गौला रोग सुरुका चरणमा लक्षण नदेखिन पनि सक्छ। आफ्नो जोखिम र आवश्यक परीक्षणबारे चिकित्सकसँग कुरा गर्नुहोस्।"
      : "Kidney disease may not cause noticeable symptoms in its early stages. If you have diabetes, high blood pressure, heart disease or a family history of kidney disease, discuss screening with your healthcare professional.",
    consult: isNepali
      ? "परामर्श स्थानहरू हेर्नुहोस्"
      : "View Consultation Locations",
    next: isNepali ? "अर्को लेख" : "Next Article",
  }

  const functionCards = [
    {
      icon: Droplets,
      title: content.filter,
      description: content.filterText,
    },
    {
      icon: Activity,
      title: content.balance,
      description: content.balanceText,
    },
    {
      icon: HeartPulse,
      title: content.pressure,
      description: content.pressureText,
    },
    {
      icon: ShieldCheck,
      title: content.redCells,
      description: content.redCellsText,
    },
    {
      icon: CheckCircle2,
      title: content.bones,
      description: content.bonesText,
    },
  ]

  return (
    <>
      <Head>
        <title>
          Understanding Kidney Function | Dr. Anurag Prasad Singh
        </title>
        <meta
          name="description"
          content="Learn how the kidneys filter blood, balance fluids, regulate blood pressure and support overall health."
        />
      </Head>

      <main className="min-h-screen bg-[#f2fafb] text-[#102d3c]">
        <Navigation locale={locale} setLocale={setLocale} />

        {/* Article hero */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#e5f7f6] via-white to-[#e8f5f8] px-5 pb-16 pt-12 sm:pb-20 sm:pt-16">
          <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-[#8de0d5]/30 blur-3xl" />
          <div className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-[#a8e4e8]/30 blur-3xl" />

          <div className="relative mx-auto max-w-6xl">
            <Link
              href="/education#articles"
              className="mb-10 inline-flex items-center gap-2 text-sm font-bold text-[#087c78] transition hover:text-[#064c55]"
            >
              <ArrowLeft size={17} />
              {content.back}
            </Link>

            <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
              <div>
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#159b91]/40 bg-white/80 px-4 py-2 text-xs font-extrabold tracking-wider text-[#087c78]">
                  <BookOpen size={16} />
                  {content.category}
                </div>

                <h1 className="max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                  {content.title}
                </h1>

                <p className="mt-6 max-w-2xl text-base leading-8 text-[#536b78] sm:text-lg">
                  {content.subtitle}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-5 text-sm font-semibold text-[#536b78]">
                  <span className="flex items-center gap-2">
                    <Clock size={17} className="text-[#07877d]" />
                    {content.read}
                  </span>
                  <span className="flex items-center gap-2">
                    <ShieldCheck size={18} className="text-[#07877d]" />
                    General Health Education
                  </span>
                </div>
              </div>

              <div className="relative">
                <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-[#75d9cd]/40 to-[#b8e9ed]/30 blur-xl" />
               <Image
  src="/image/kidney-basics.jpeg"
  alt="Medical illustration of the human kidneys"
  width={700}
  height={500}
  priority
  className="relative h-72 w-full rounded-[2rem] border-4 border-white object-cover shadow-2xl sm:h-96"
/>
              </div>
            </div>
          </div>
        </section>

        {/* Article body */}
        <section className="px-5 py-16 sm:py-20">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[minmax(0,1fr)_300px]">
            <article className="min-w-0 space-y-14">
              <section>
                <div className="mb-5 flex items-center gap-3">
                  <span className="h-9 w-1.5 rounded-full bg-[#079b84]" />
                  <h2 className="text-2xl font-extrabold sm:text-3xl">
                    {content.overview}
                  </h2>
                </div>
                <p className="text-base leading-8 text-[#536b78]">
                  {content.overviewText}
                </p>
              </section>

              <section>
                <div className="mb-4 flex items-center gap-3">
                  <span className="h-9 w-1.5 rounded-full bg-[#079b84]" />
                  <h2 className="text-2xl font-extrabold sm:text-3xl">
                    {content.functions}
                  </h2>
                </div>
                <p className="mb-7 text-base leading-8 text-[#536b78]">
                  {content.functionsText}
                </p>

                <div className="grid gap-4 sm:grid-cols-2">
                  {functionCards.map((item, index) => {
                    const Icon = item.icon
                    return (
                      <div
                        key={index}
                        className="rounded-2xl border border-[#dceeed] bg-white p-6 shadow-[0_6px_25px_rgba(18,74,82,0.05)] transition hover:-translate-y-1 hover:shadow-lg"
                      >
                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#e4f7f3] text-[#07877d]">
                          <Icon size={24} />
                        </div>
                        <h3 className="text-lg font-extrabold">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-7 text-[#607783]">
                          {item.description}
                        </p>
                      </div>
                    )
                  })}
                </div>
              </section>

              <section>
                <div className="mb-5 flex items-center gap-3">
                  <span className="h-9 w-1.5 rounded-full bg-[#079b84]" />
                  <h2 className="text-2xl font-extrabold sm:text-3xl">
                    {content.process}
                  </h2>
                </div>

                <p className="text-base leading-8 text-[#536b78]">
                  {content.processText}
                </p>

                <div className="my-8 overflow-hidden rounded-2xl border border-[#dceeed] bg-white p-6 sm:p-8">
                  <div className="grid grid-cols-3 items-center gap-3 text-center">
                    <div className="rounded-xl bg-[#e7f6f5] p-4">
                      <Activity className="mx-auto text-[#07877d]" size={30} />
                      <p className="mt-3 text-xs font-bold sm:text-sm">
                        {isNepali ? "रगत प्रवेश" : "Blood enters"}
                      </p>
                    </div>
                    <ArrowRight className="mx-auto text-[#07877d]" />
                    <div className="rounded-xl bg-[#e7f6f5] p-4">
                      <FlaskConical className="mx-auto text-[#07877d]" size={30} />
                      <p className="mt-3 text-xs font-bold sm:text-sm">
                        {isNepali ? "फिल्टर" : "Filtration"}
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 flex justify-center">
                    <ArrowRight className="rotate-90 text-[#07877d]" />
                  </div>
                  <div className="mt-4 rounded-xl bg-[#e7f6f5] p-4 text-center">
                    <Droplets className="mx-auto text-[#07877d]" size={30} />
                    <p className="mt-3 text-sm font-bold">
                      {isNepali ? "फोहोर पदार्थ पिसाबबाट बाहिर" : "Waste leaves as urine"}
                    </p>
                  </div>
                </div>
              </section>

              <section>
                <div className="mb-5 flex items-center gap-3">
                  <span className="h-9 w-1.5 rounded-full bg-[#079b84]" />
                  <h2 className="text-2xl font-extrabold sm:text-3xl">
                    {content.health}
                  </h2>
                </div>

                <div className="space-y-4">
                  {content.healthItems.map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle2
                        size={21}
                        className="mt-1 shrink-0 text-[#079b84]"
                      />
                      <p className="text-base leading-7 text-[#536b78]">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <div className="mb-5 flex items-center gap-3">
                  <span className="h-9 w-1.5 rounded-full bg-[#079b84]" />
                  <h2 className="text-2xl font-extrabold sm:text-3xl">
                    {content.tests}
                  </h2>
                </div>
                <p className="text-base leading-8 text-[#536b78]">
                  {content.testsText}
                </p>
              </section>

              {/* Health reminder */}
              <div className="rounded-2xl border border-[#a8dcd4] bg-[#e7f7f3] p-6 sm:p-8">
                <div className="flex items-start gap-4">
                  <ShieldCheck
                    size={29}
                    className="shrink-0 text-[#07877d]"
                  />
                  <div>
                    <h3 className="text-lg font-extrabold">
                      {content.reminder}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-[#536b78]">
                      {content.reminderText}
                    </p>
                  </div>
                </div>
              </div>
            </article>

            {/* Sidebar */}
            <aside className="space-y-6">
              <div className="sticky top-8 space-y-6">
                <div className="rounded-2xl border border-[#dceeed] bg-white p-6 shadow-sm">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#e4f7f3] text-[#07877d]">
                    <Stethoscope size={25} />
                  </div>
                  <h3 className="text-lg font-extrabold">
                    {isNepali
                      ? "विशेषज्ञ परामर्श"
                      : "Need Specialist Guidance?"}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#607783]">
                    {isNepali
                      ? "मिर्गौलाको स्वास्थ्यबारे व्यक्तिगत सल्लाहका लागि परामर्श स्थानहरू हेर्नुहोस्।"
                      : "For individual concerns about your kidney health, explore the doctor's consultation locations."}
                  </p>
                  <a
                    href="/#consultation-locations"
                    className="mt-5 flex items-center justify-center gap-2 rounded-full bg-[#087b79] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#07515c]"
                  >
                    {content.consult}
                    <ArrowRight size={16} />
                  </a>
                </div>

                <div className="rounded-2xl bg-gradient-to-br from-[#07505a] to-[#062c3a] p-6 text-white">
                  <BookOpen size={27} className="text-[#7de5cf]" />
                  <h3 className="mt-4 text-lg font-extrabold">
                    {isNepali ? "थप जान्नुहोस्" : "Continue Learning"}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#d5e9e9]">
                    {isNepali
                      ? "मिर्गौला स्वास्थ्यसम्बन्धी अन्य शैक्षिक लेखहरू हेर्नुहोस्।"
                      : "Explore more educational articles about kidney health."}
                  </p>
                  <Link
                    href="/#kidney-education"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#83f0d4] hover:text-white"
                  >
                    {content.back}
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* Bottom navigation */}
        <section className="border-t border-[#dceeed] bg-white px-5 py-10">
          <div className="mx-auto flex max-w-6xl flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <Link
              href="/#kidney-education"
              className="inline-flex items-center gap-2 font-bold text-[#087c78] hover:text-[#064c55]"
            >
              <ArrowLeft size={18} />
              {content.back}
            </Link>

            <Link
              href="/kidney-education/warning-signs"
              className="inline-flex items-center gap-2 rounded-full bg-[#087b79] px-6 py-3 font-bold text-white transition hover:bg-[#07515c]"
            >
              {content.next}
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>
        <Footer locale={locale} />
      </main>
    </>
  )
}