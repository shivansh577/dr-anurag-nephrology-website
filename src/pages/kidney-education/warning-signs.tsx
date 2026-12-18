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
  Moon,
  Footprints,
  Utensils,
  AlertTriangle,
  Stethoscope,
  BookOpen,
  HeartPulse,
  FlaskConical,
} from "lucide-react"

export default function WarningSignsPage() {
  const [locale, setLocale] = useState<"en" | "ne">("en")
  const ne = locale === "ne"

  const data = {
    back: ne ? "मिर्गौला शिक्षा" : "Back to Kidney Education",
    category: ne ? "प्रारम्भिक चेतावनी संकेत" : "EARLY AWARENESS",
    title: ne ? "मिर्गौला समस्याका प्रारम्भिक संकेतहरू" : "Early Signs of Kidney Problems",
    subtitle: ne
      ? "मिर्गौलामा समस्या हुँदा देखिन सक्ने सामान्य संकेतहरू पहिचान गर्नुहोस् र कहिले चिकित्सकीय सल्लाह लिनुपर्छ भन्ने बुझ्नुहोस्।"
      : "Learn to recognize possible warning signs of kidney problems, understand what they may mean and know when to seek medical advice.",
    read: ne ? "४ मिनेट पढ्ने" : "4 min read",
    intro: ne ? "प्रारम्भिक संकेतहरू किन महत्त्वपूर्ण छन्?" : "Why Are Early Signs Important?",
    introText: ne
      ? "मिर्गौला रोग सुरुका चरणमा कुनै स्पष्ट लक्षण नदेखिन सक्छ। त्यसैले जोखिम भएका व्यक्तिहरूमा नियमित परीक्षण महत्त्वपूर्ण हुन्छ। केही लक्षण देखिएमा त्यसको कारण मिर्गौला नै हो भन्ने निश्चित हुँदैन, तर चिकित्सकसँग छलफल गर्नु उचित हुन्छ।"
      : "Kidney disease may develop without obvious symptoms, especially in its early stages. This is why testing is important for people at increased risk. Some symptoms can be associated with kidney problems, but they may also have other causes. A healthcare professional can help determine what is happening.",
    signs: ne ? "ध्यान दिनुपर्ने सम्भावित संकेतहरू" : "Possible Warning Signs to Watch For",
    signsIntro: ne
      ? "यी संकेतहरू देखिएमा आफ्नो स्वास्थ्य अवस्थाबारे चिकित्सकसँग कुरा गर्नुहोस्।"
      : "The following symptoms can occur with kidney problems. They are not proof of kidney disease, but they should not be ignored if persistent or unexplained.",
    swelling: ne ? "शरीर सुन्निनु" : "Swelling",
    swellingText: ne
      ? "खुट्टा, गोलीगाँठो, हात वा आँखाको वरिपरि सुन्निनु शरीरमा अतिरिक्त तरल पदार्थ जम्मा भएको संकेत हुन सक्छ।"
      : "Swelling around the feet, ankles, hands or eyes may occur when the body retains excess fluid.",
    urine: ne ? "पिसाबमा परिवर्तन" : "Changes in Urination",
    urineText: ne
      ? "पिसाबको मात्रा, रङ वा बारम्बार पिसाब लाग्ने बानीमा परिवर्तन देखिन सक्छ।"
      : "Changes in how often you urinate, the amount of urine, its appearance or persistent foaming may need medical assessment.",
    fatigue: ne ? "थकान र कमजोरी" : "Fatigue and Weakness",
    fatigueText: ne
      ? "मिर्गौलाको कार्यक्षमता घट्दा रगतमा फोहोर पदार्थ जम्मा हुन वा रक्तअल्पता हुन सक्छ, जसले थकान गराउन सक्छ।"
      : "Reduced kidney function can contribute to waste buildup or anaemia, which may cause persistent tiredness and weakness.",
    appetite: ne ? "भोक कम लाग्नु" : "Reduced Appetite",
    appetiteText: ne
      ? "वाकवाकी लाग्नु, खान मन नलाग्नु वा स्वादमा परिवर्तन हुन सक्छ।"
      : "Some people experience nausea, reduced appetite or changes in taste as kidney disease progresses.",
    sleep: ne ? "निद्रामा समस्या" : "Sleep Problems",
    sleepText: ne
      ? "राति निद्रा नलाग्नु वा बारम्बार पिसाब लागेर निद्रा बिग्रन सक्छ।"
      : "Sleep may be disrupted by discomfort, restless legs or needing to urinate frequently at night.",
    breath: ne ? "सास फेर्न गाह्रो हुनु" : "Shortness of Breath",
    breathText: ne
      ? "शरीरमा तरल पदार्थ बढी जम्मा भएमा सास फेर्न गाह्रो हुन सक्छ।"
      : "Fluid buildup can sometimes affect the lungs and cause breathlessness. This symptom needs prompt medical assessment.",
    blood: ne ? "पिसाबमा रगत देखिनु" : "Blood in the Urine",
    bloodText: ne
      ? "पिसाब गुलाबी, रातो वा खैरो देखिएमा तुरुन्त चिकित्सकीय मूल्याङ्कन गराउनुहोस्।"
      : "Pink, red or brown urine may indicate blood. It can have several causes and should always be medically evaluated.",
    risk: ne ? "कसलाई बढी जोखिम हुन्छ?" : "Who Is at Higher Risk?",
    riskText: ne
      ? "मधुमेह, उच्च रक्तचाप, मुटु रोग वा परिवारमा मिर्गौला रोगको इतिहास भएका व्यक्तिहरूमा जोखिम बढी हुन सक्छ।"
      : "People with diabetes, high blood pressure, heart disease or a family history of kidney disease may have a higher risk. Previous kidney injury and certain medications can also matter.",
    tests: ne ? "मिर्गौला स्वास्थ्य जाँच" : "How Can Kidney Health Be Checked?",
    testsText: ne
      ? "रगतमा क्रिएटिनिन र eGFR तथा पिसाबमा एल्बुमिन जाँचले मिर्गौलाको कार्यक्षमता मूल्याङ्कन गर्न मद्दत गर्छ।"
      : "A blood test for serum creatinine and estimated glomerular filtration rate (eGFR), together with a urine albumin test, can help assess kidney health. Your clinician may recommend additional tests based on your symptoms and risk factors.",
    urgent: ne ? "कहिले तुरुन्त सहायता लिने?" : "When Should You Seek Urgent Help?",
    urgentText: ne
      ? "सास फेर्न अत्यन्त गाह्रो हुनु, छाती दुख्नु, बेहोस हुनु वा पिसाब अचानक बन्द हुनुजस्ता समस्या भएमा तुरुन्त आपतकालीन स्वास्थ्य सेवा लिनुहोस्।"
      : "Seek emergency medical care for severe difficulty breathing, chest pain, fainting, confusion or a sudden inability to pass urine. Do not wait for a routine appointment.",
    reminder: ne ? "महत्त्वपूर्ण स्वास्थ्य जानकारी" : "Important Health Reminder",
    reminderText: ne
      ? "यी लक्षणहरू अन्य स्वास्थ्य समस्याका कारण पनि हुन सक्छन्। लक्षणका आधारमा मात्र मिर्गौला रोगको निदान गर्न सकिँदैन।"
      : "These symptoms can have many causes. Symptoms alone cannot diagnose kidney disease. Proper medical assessment and appropriate tests are needed.",
    consult: ne ? "परामर्श स्थानहरू हेर्नुहोस्" : "View Consultation Locations",
  }

  const signs = [
    { icon: Footprints, title: data.swelling, description: data.swellingText },
    { icon: Droplets, title: data.urine, description: data.urineText },
    { icon: Activity, title: data.fatigue, description: data.fatigueText },
    { icon: Utensils, title: data.appetite, description: data.appetiteText },
    { icon: Moon, title: data.sleep, description: data.sleepText },
    { icon: HeartPulse, title: data.breath, description: data.breathText },
    { icon: AlertTriangle, title: data.blood, description: data.bloodText },
  ]

  return (
    <>
      <Head>
        <title>Early Signs of Kidney Problems | Dr. Anurag Prasad Singh</title>
        <meta
          name="description"
          content="Understand possible warning signs of kidney problems, kidney disease risk factors and when to seek medical advice."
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
              {data.back}
            </Link>

            <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
              <div>
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#159b91]/40 bg-white/80 px-4 py-2 text-xs font-extrabold tracking-wider text-[#087c78]">
                  <ShieldCheck size={16} />
                  {data.category}
                </div>

                <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                  {data.title}
                </h1>

                <p className="mt-6 max-w-2xl text-base leading-8 text-[#536b78] sm:text-lg">
                  {data.subtitle}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-5 text-sm font-semibold text-[#536b78]">
                  <span className="flex items-center gap-2">
                    <Clock size={17} className="text-[#07877d]" />
                    {data.read}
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
                  src="/image/kidney-warning-signs.jpeg"
                  alt="Illustration representing possible kidney warning signs"
                  width={700}
                  height={500}
                  priority
                  className="relative h-72 w-full rounded-[2rem] border-4 border-white object-cover shadow-2xl sm:h-96"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Article content */}
        <section className="px-5 py-16 sm:py-20">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[minmax(0,1fr)_300px]">
            <article className="min-w-0 space-y-14">
              <section>
                <div className="mb-5 flex items-center gap-3">
                  <span className="h-9 w-1.5 rounded-full bg-[#079b84]" />
                  <h2 className="text-2xl font-extrabold sm:text-3xl">
                    {data.intro}
                  </h2>
                </div>
                <p className="text-base leading-8 text-[#536b78]">
                  {data.introText}
                </p>
              </section>

              <section>
                <div className="mb-5 flex items-center gap-3">
                  <span className="h-9 w-1.5 rounded-full bg-[#079b84]" />
                  <h2 className="text-2xl font-extrabold sm:text-3xl">
                    {data.signs}
                  </h2>
                </div>
                <p className="mb-7 text-base leading-8 text-[#536b78]">
                  {data.signsIntro}
                </p>

                <div className="grid gap-4 sm:grid-cols-2">
                  {signs.map((item, index) => {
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
                    {data.risk}
                  </h2>
                </div>
                <p className="text-base leading-8 text-[#536b78]">
                  {data.riskText}
                </p>
              </section>

              <section>
                <div className="mb-5 flex items-center gap-3">
                  <span className="h-9 w-1.5 rounded-full bg-[#079b84]" />
                  <h2 className="text-2xl font-extrabold sm:text-3xl">
                    {data.tests}
                  </h2>
                </div>
                <p className="text-base leading-8 text-[#536b78]">
                  {data.testsText}
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[#dceeed] bg-white p-6">
                    <FlaskConical className="mb-3 text-[#07877d]" size={27} />
                    <h3 className="font-extrabold">
                      {ne ? "रगत परीक्षण" : "Blood Tests"}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-[#607783]">
                      {ne
                        ? "क्रिएटिनिन र eGFR ले मिर्गौलाको फिल्टर गर्ने क्षमताबारे जानकारी दिन्छ।"
                        : "Creatinine and eGFR help assess how effectively the kidneys filter blood."}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[#dceeed] bg-white p-6">
                    <Droplets className="mb-3 text-[#07877d]" size={27} />
                    <h3 className="font-extrabold">
                      {ne ? "पिसाब परीक्षण" : "Urine Tests"}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-[#607783]">
                      {ne
                        ? "पिसाबमा एल्बुमिन र अन्य असामान्य पदार्थ जाँच गर्न सकिन्छ।"
                        : "Urine tests can detect albumin and other abnormalities that may indicate kidney damage."}
                    </p>
                  </div>
                </div>
              </section>

              <section>
                <div className="mb-5 flex items-center gap-3">
                  <span className="h-9 w-1.5 rounded-full bg-[#079b84]" />
                  <h2 className="text-2xl font-extrabold sm:text-3xl">
                    {data.urgent}
                  </h2>
                </div>
                <div className="rounded-2xl border border-red-200 bg-red-50 p-6">
                  <div className="flex items-start gap-4">
                    <AlertTriangle className="shrink-0 text-red-600" size={27} />
                    <p className="text-sm leading-7 text-[#714747]">
                      {data.urgentText}
                    </p>
                  </div>
                </div>
              </section>

              <div className="rounded-2xl border border-[#a8dcd4] bg-[#e7f7f3] p-6 sm:p-8">
                <div className="flex items-start gap-4">
                  <ShieldCheck className="shrink-0 text-[#07877d]" size={29} />
                  <div>
                    <h3 className="text-lg font-extrabold">{data.reminder}</h3>
                    <p className="mt-2 text-sm leading-7 text-[#536b78]">
                      {data.reminderText}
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
                    {data.consult}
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
                    {data.back}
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
              href="/kidney-education/kidney-basics"
              className="inline-flex items-center gap-2 font-bold text-[#087c78] hover:text-[#064c55]"
            >
              <ArrowLeft size={18} />
              {ne ? "अघिल्लो लेख" : "Previous Article"}
            </Link>

            <Link
              href="/kidney-education/kidney-tests"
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