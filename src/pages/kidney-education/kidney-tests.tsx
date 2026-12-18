import { useState } from "react"
import Head from "next/head"
import Link from "next/link"
import Image from "next/image"
import { Navigation } from "../../components/navigation"
import { Footer } from "../../components/footer"
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  ShieldCheck,
  Droplets,
  Activity,
  FlaskConical,
  Microscope,
  Stethoscope,
  BookOpen,
  ClipboardCheck,
} from "lucide-react"

export default function KidneyTestsPage() {
  const [locale, setLocale] = useState<"en" | "ne">("en")
  const ne = locale === "ne"

  const t = {
    back: ne ? "मिर्गौला शिक्षा" : "Back to Kidney Education",
    category: ne ? "मिर्गौला स्वास्थ्य परीक्षण" : "MEDICAL TESTS",
    title: ne ? "मिर्गौला कार्यक्षमता परीक्षणको महत्त्व" : "Importance of Kidney Function Tests",
    subtitle: ne
      ? "रगत र पिसाब परीक्षणले मिर्गौलाको स्वास्थ्यबारे कसरी जानकारी दिन्छ भन्ने बुझ्नुहोस्।"
      : "Understand how common blood and urine tests help assess kidney health, detect possible problems and monitor kidney function.",
    read: ne ? "५ मिनेट पढ्ने" : "5 min read",
    intro: ne ? "मिर्गौला परीक्षण किन महत्त्वपूर्ण छन्?" : "Why Are Kidney Tests Important?",
    introText: ne
      ? "मिर्गौलाले शरीरबाट फोहोर पदार्थ र अतिरिक्त तरल पदार्थ हटाउँछ। मिर्गौलाको कार्यक्षमता घट्दा सुरुमा स्पष्ट लक्षण नदेखिन सक्छ। नियमित परीक्षणले समस्या चाँडै पहिचान गर्न र उपचारको योजना बनाउन मद्दत गर्छ।"
      : "The kidneys remove waste and extra fluid from the body. Kidney function can decline without obvious symptoms, particularly in the early stages. Appropriate blood and urine tests can help detect changes, assess kidney health and guide follow-up care.",
    blood: ne ? "रगत परीक्षण" : "Blood Tests",
    creatinine: ne ? "सिरम क्रिएटिनिन" : "Serum Creatinine",
    creatinineText: ne
      ? "क्रिएटिनिन मांसपेशीबाट बन्ने फोहोर पदार्थ हो। रगतमा यसको मात्रा बढ्नु मिर्गौलाको फिल्टर गर्ने क्षमतामा कमी आएको संकेत हुन सक्छ।"
      : "Creatinine is a waste product produced by normal muscle activity. A higher blood creatinine level can indicate reduced kidney filtering function, although other factors may affect the result.",
    egfr: ne ? "eGFR" : "Estimated GFR (eGFR)",
    egfrText: ne
      ? "eGFR ले मिर्गौलाले रगत कति राम्रोसँग फिल्टर गरिरहेको छ भन्ने अनुमान गर्न मद्दत गर्छ। यसको व्याख्या उमेर र अन्य स्वास्थ्य अवस्थासँगै गरिन्छ।"
      : "Estimated glomerular filtration rate (eGFR) uses blood creatinine and other information to estimate how well the kidneys filter blood. It is interpreted alongside other clinical information.",
    urine: ne ? "पिसाब परीक्षण" : "Urine Tests",
    albumin: ne ? "पिसाबमा एल्बुमिन" : "Urine Albumin",
    albuminText: ne
      ? "पिसाबमा एल्बुमिन नामक प्रोटिन देखिनु मिर्गौलाको फिल्टरमा क्षति भएको संकेत हुन सक्छ।"
      : "Albumin is a protein normally found in the blood. Its presence in urine can be an early sign of kidney damage. The urine albumin-to-creatinine ratio (uACR) is commonly used to assess it.",
    urinalysis: ne ? "युरिन एनालाइसिस" : "Urinalysis",
    urinalysisText: ne
      ? "यस परीक्षणले पिसाबमा रगत, प्रोटिन र अन्य असामान्य पदार्थहरू छन् कि छैनन् भनेर जाँच गर्छ।"
      : "A urinalysis checks a urine sample for substances such as blood, protein, glucose and signs that may suggest infection or other conditions.",
    other: ne ? "अन्य परीक्षणहरू" : "Other Tests Your Doctor May Recommend",
    otherText: ne
      ? "तपाईंको लक्षण र स्वास्थ्य अवस्थाअनुसार चिकित्सकले अल्ट्रासाउन्ड, इलेक्ट्रोलाइट परीक्षण वा अन्य जाँच सिफारिस गर्न सक्छन्।"
      : "Depending on your symptoms and medical history, a healthcare professional may recommend additional tests such as electrolytes, kidney ultrasound or other investigations.",
    who: ne ? "कसले परीक्षण गराउनुपर्छ?" : "Who Should Consider Kidney Testing?",
    whoText: ne
      ? "मधुमेह, उच्च रक्तचाप, मुटु रोग, परिवारमा मिर्गौला रोगको इतिहास वा पहिले मिर्गौलामा समस्या भएका व्यक्तिहरूले चिकित्सकसँग नियमित परीक्षणबारे छलफल गर्नुपर्छ।"
      : "People with diabetes, high blood pressure, heart disease, a family history of kidney disease or a previous kidney injury may benefit from discussing regular kidney checks with their healthcare professional.",
    results: ne ? "नतिजा कसरी बुझ्ने?" : "How Should Test Results Be Interpreted?",
    resultsText: ne
      ? "एउटै परीक्षणको नतिजाले मात्र मिर्गौला रोगको निदान गर्दैन। चिकित्सकले eGFR, पिसाबमा एल्बुमिन, पुराना नतिजा र अन्य स्वास्थ्य अवस्थालाई सँगै मूल्याङ्कन गर्छन्।"
      : "A single test result does not always establish a diagnosis. Clinicians interpret eGFR and urine albumin together with previous results, medical history and other findings. Changes over time are often important.",
    reminder: ne ? "महत्त्वपूर्ण स्वास्थ्य जानकारी" : "Important Health Reminder",
    reminderText: ne
      ? "परीक्षणको आवश्यकता र समय तपाईंको स्वास्थ्य अवस्था र जोखिमअनुसार फरक हुन्छ। नतिजाको व्याख्या स्वास्थ्यकर्मीसँग गर्नुहोस्।"
      : "The type and frequency of testing depend on your health and risk factors. Do not interpret results in isolation; discuss them with a qualified healthcare professional.",
    consult: ne ? "परामर्श स्थानहरू हेर्नुहोस्" : "View Consultation Locations",
  }

  const testCards = [
    {
      icon: FlaskConical,
      title: t.creatinine,
      description: t.creatinineText,
      tag: ne ? "रगत" : "BLOOD TEST",
    },
    {
      icon: Activity,
      title: t.egfr,
      description: t.egfrText,
      tag: ne ? "मिर्गौला कार्यक्षमता" : "KIDNEY FUNCTION",
    },
    {
      icon: Droplets,
      title: t.albumin,
      description: t.albuminText,
      tag: ne ? "पिसाब" : "URINE TEST",
    },
    {
      icon: Microscope,
      title: t.urinalysis,
      description: t.urinalysisText,
      tag: ne ? "पिसाब" : "URINE TEST",
    },
  ]

  return (
    <>
      <Head>
        <title>Importance of Kidney Function Tests | Dr. Anurag Prasad Singh</title>
        <meta
          name="description"
          content="Learn about creatinine, eGFR, urine albumin and other tests used to assess kidney health."
        />
      </Head>

      <main className="min-h-screen bg-[#f2fafb] text-[#102d3c]">
        <Navigation locale={locale} setLocale={setLocale} />

        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#e5f7f6] via-white to-[#e8f5f8] px-5 py-14 sm:py-20">
          <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-[#8de0d5]/30 blur-3xl" />

          <div className="relative mx-auto max-w-6xl">
            <Link
              href="/education#articles"
              className="mb-10 inline-flex items-center gap-2 text-sm font-bold text-[#087c78] hover:text-[#064c55]"
            >
              <ArrowLeft size={17} />
              {t.back}
            </Link>

            <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
              <div>
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#159b91]/40 bg-white/80 px-4 py-2 text-xs font-extrabold tracking-wider text-[#087c78]">
                  <ClipboardCheck size={16} />
                  {t.category}
                </div>

                <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                  {t.title}
                </h1>

                <p className="mt-6 max-w-2xl text-base leading-8 text-[#536b78] sm:text-lg">
                  {t.subtitle}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-5 text-sm font-semibold text-[#536b78]">
                  <span className="flex items-center gap-2">
                    <Clock size={17} className="text-[#07877d]" />
                    {t.read}
                  </span>
                  <span className="flex items-center gap-2">
                    <ShieldCheck size={18} className="text-[#07877d]" />
                    {ne ? "सामान्य स्वास्थ्य शिक्षा" : "General Health Education"}
                  </span>
                </div>
              </div>

              <div className="relative">
                <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-[#75d9cd]/40 to-[#b8e9ed]/30 blur-xl" />
                <Image
                  src="/image/kidney-function-tests.jpeg"
                  alt="Medical laboratory testing for kidney function"
                  width={700}
                  height={500}
                  priority
                  className="relative h-72 w-full rounded-[2rem] border-4 border-white object-cover shadow-2xl sm:h-96"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Main article */}
        <section className="px-5 py-16 sm:py-20">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[minmax(0,1fr)_300px]">
            <article className="min-w-0 space-y-14">
              <section>
                <div className="mb-5 flex items-center gap-3">
                  <span className="h-9 w-1.5 rounded-full bg-[#079b84]" />
                  <h2 className="text-2xl font-extrabold sm:text-3xl">
                    {t.intro}
                  </h2>
                </div>
                <p className="text-base leading-8 text-[#536b78]">
                  {t.introText}
                </p>
              </section>

              <section>
                <div className="mb-5 flex items-center gap-3">
                  <span className="h-9 w-1.5 rounded-full bg-[#079b84]" />
                  <h2 className="text-2xl font-extrabold sm:text-3xl">
                    {t.blood}
                  </h2>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  {testCards.slice(0, 2).map((item, index) => {
                    const Icon = item.icon
                    return (
                      <div
                        key={index}
                        className="rounded-2xl border border-[#dceeed] bg-white p-6 shadow-[0_6px_25px_rgba(18,74,82,0.05)] transition hover:-translate-y-1 hover:shadow-lg"
                      >
                        <div className="mb-5 flex items-center justify-between">
                          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#e4f7f3] text-[#07877d]">
                            <Icon size={24} />
                          </div>
                          <span className="rounded-full bg-[#eaf7f4] px-3 py-1 text-[10px] font-extrabold tracking-wider text-[#087c78]">
                            {item.tag}
                          </span>
                        </div>
                        <h3 className="text-lg font-extrabold">
                          {item.title}
                        </h3>
                        <p className="mt-3 text-sm leading-7 text-[#607783]">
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
                    {t.urine}
                  </h2>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  {testCards.slice(2).map((item, index) => {
                    const Icon = item.icon
                    return (
                      <div
                        key={index}
                        className="rounded-2xl border border-[#dceeed] bg-white p-6 shadow-[0_6px_25px_rgba(18,74,82,0.05)] transition hover:-translate-y-1 hover:shadow-lg"
                      >
                        <div className="mb-5 flex items-center justify-between">
                          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#e4f7f3] text-[#07877d]">
                            <Icon size={24} />
                          </div>
                          <span className="rounded-full bg-[#eaf7f4] px-3 py-1 text-[10px] font-extrabold tracking-wider text-[#087c78]">
                            {item.tag}
                          </span>
                        </div>
                        <h3 className="text-lg font-extrabold">
                          {item.title}
                        </h3>
                        <p className="mt-3 text-sm leading-7 text-[#607783]">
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
                    {t.other}
                  </h2>
                </div>
                <p className="text-base leading-8 text-[#536b78]">
                  {t.otherText}
                </p>
              </section>

              <section>
                <div className="mb-5 flex items-center gap-3">
                  <span className="h-9 w-1.5 rounded-full bg-[#079b84]" />
                  <h2 className="text-2xl font-extrabold sm:text-3xl">
                    {t.who}
                  </h2>
                </div>
                <p className="text-base leading-8 text-[#536b78]">
                  {t.whoText}
                </p>
              </section>

              <section>
                <div className="mb-5 flex items-center gap-3">
                  <span className="h-9 w-1.5 rounded-full bg-[#079b84]" />
                  <h2 className="text-2xl font-extrabold sm:text-3xl">
                    {t.results}
                  </h2>
                </div>
                <p className="text-base leading-8 text-[#536b78]">
                  {t.resultsText}
                </p>
              </section>

              <div className="rounded-2xl border border-[#a8dcd4] bg-[#e7f7f3] p-6 sm:p-8">
                <div className="flex items-start gap-4">
                  <ShieldCheck className="shrink-0 text-[#07877d]" size={29} />
                  <div>
                    <h3 className="text-lg font-extrabold">{t.reminder}</h3>
                    <p className="mt-2 text-sm leading-7 text-[#536b78]">
                      {t.reminderText}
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
                    {ne ? "विशेषज्ञ परामर्श" : "Need Specialist Guidance?"}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#607783]">
                    {ne
                      ? "मिर्गौलाको स्वास्थ्यबारे व्यक्तिगत सल्लाहका लागि परामर्श स्थानहरू हेर्नुहोस्।"
                      : "For individual concerns about your kidney health, explore the doctor's consultation locations."}
                  </p>
                  <a
                    href="/#consultation-locations"
                    className="mt-5 flex items-center justify-center gap-2 rounded-full bg-[#087b79] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#07515c]"
                  >
                    {t.consult}
                    <ArrowRight size={16} />
                  </a>
                </div>

                <div className="rounded-2xl bg-gradient-to-br from-[#07505a] to-[#062c3a] p-6 text-white">
                  <BookOpen size={27} className="text-[#7de5cf]" />
                  <h3 className="mt-4 text-lg font-extrabold">
                    {ne ? "थप जान्नुहोस्" : "Continue Learning"}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#d5e9e9]">
                    {ne
                      ? "मिर्गौला स्वास्थ्यसम्बन्धी अन्य लेखहरू हेर्नुहोस्।"
                      : "Explore more educational articles about kidney health."}
                  </p>
                  <Link
                    href="/education#articles"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#83f0d4] hover:text-white"
                  >
                    {t.back}
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* Article navigation */}
        <section className="border-t border-[#dceeed] bg-white px-5 py-10">
          <div className="mx-auto flex max-w-6xl flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <Link
              href="/kidney-education/warning-signs"
              className="inline-flex items-center gap-2 font-bold text-[#087c78] hover:text-[#064c55]"
            >
              <ArrowLeft size={18} />
              {ne ? "अघिल्लो लेख" : "Previous Article"}
            </Link>

            <Link
              href="/kidney-education/diabetes-kidney-health"
              className="inline-flex items-center gap-2 rounded-full bg-[#087b79] px-6 py-3 font-bold text-white transition hover:bg-[#07515c]"
            >
              {ne ? "अर्को लेख" : "Next Article"}
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>

        <Footer locale={locale} />
      </main>
    </>
  )
}