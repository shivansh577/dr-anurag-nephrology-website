import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import Head from "next/head"
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Clock,
  HeartPulse,
  ShieldCheck,
  Droplets,
  Stethoscope,
} from "lucide-react"
import { Navigation } from "../../components/navigation"
import { Footer } from "../../components/footer"

const DiabetesKidneyHealth = () => {
  const [locale, setLocale] = useState<"en" | "ne">("en")
  const isNepali = locale === "ne"

  const sections = [
    {
      icon: Activity,
      title: "How Does Diabetes Affect the Kidneys?",
      description:
        "Persistently high blood glucose can damage the small blood vessels in the kidneys. Over time, this may reduce their ability to filter waste and excess fluid from the blood.",
    },
    {
      icon: ShieldCheck,
      title: "Why Is Early Detection Important?",
      description:
        "Diabetic kidney disease may develop without noticeable symptoms. Regular screening can help identify early changes and allow healthcare professionals to plan appropriate care.",
    },
    {
      icon: Droplets,
      title: "Which Tests Help Monitor Kidney Health?",
      description:
        "Common tests include estimated glomerular filtration rate (eGFR), blood creatinine and urine albumin-to-creatinine ratio (uACR). Your doctor may recommend other tests based on your health.",
    },
    {
      icon: HeartPulse,
      title: "How Can You Protect Your Kidneys?",
      description:
        "Follow your diabetes treatment plan, monitor blood pressure and blood glucose, attend recommended check-ups, and discuss medicines and lifestyle changes with your healthcare professional.",
    },
  ]

  return (
    <main className="min-h-screen bg-[#F6FAF9] text-[#102C3C]">
      <Head>
        <title>Diabetes and Kidney Health | Dr. Anurag Prasad Singh</title>
        <meta
          name="description"
          content="Learn how diabetes affects kidney health and which blood and urine tests help with monitoring."
        />
        <meta property="og:title" content="Diabetes and Kidney Health" />
        <meta
          property="og:description"
          content="Understand diabetic kidney disease, screening and prevention."
        />
        <meta property="og:type" content="article" />
      </Head>
      <Navigation locale={locale} setLocale={setLocale} />

      <div className="mx-auto max-w-7xl px-5 pb-20 pt-10 sm:px-8 lg:px-10">
        <Link
          href="/education#articles"
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#16876A] transition hover:gap-3"
        >
          <ArrowLeft size={17} />
          {isNepali ? "मिर्गौला शिक्षा" : "Back to Kidney Education"}
        </Link>

        {/* Article hero */}
        <section className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#CDE5DC] bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#16876A]">
              <HeartPulse size={15} />
              {isNepali ? "मधुमेह र मिर्गौला स्वास्थ्य" : "Diabetes & Kidney Health"}
            </span>

            <h1 className="mt-6 max-w-2xl text-4xl font-extrabold leading-tight tracking-tight text-[#102C3C] sm:text-5xl">
              {isNepali
                ? "मधुमेह र मिर्गौला स्वास्थ्य"
                : "Diabetes and Kidney Health"}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-8 text-slate-600">
              {isNepali
                ? "मधुमेहले मिर्गौलालाई कसरी असर गर्न सक्छ, नियमित जाँच किन महत्त्वपूर्ण छ र मिर्गौलाको स्वास्थ्य कसरी जोगाउन सकिन्छ भन्ने बुझ्नुहोस्।"
                : "Understand how diabetes can affect your kidneys, why early screening matters, and what steps can help protect your kidney health."}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-5 text-sm text-slate-500">
              <span className="flex items-center gap-2">
                <Clock size={16} />
                5 min read
              </span>
              <span className="flex items-center gap-2">
                <ShieldCheck size={16} className="text-[#16876A]" />
                {isNepali ? "सामान्य स्वास्थ्य शिक्षा" : "General Health Education"}
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-[#16876A]/20 to-[#102C3C]/10 blur-xl" />
            <Image
              src="/image/diabetes-awarness.jpeg"
              alt="Blood glucose testing"
              width={700}
              height={500}
              priority
              className="relative h-[280px] w-full rounded-[1.8rem] border-4 border-white object-cover shadow-xl sm:h-[360px]"
            />
          </div>
        </section>

        {/* Article content */}
        <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_290px]">
          <article className="min-w-0">
            <section className="mb-10">
              <h2 className="border-l-4 border-[#16876A] pl-4 text-2xl font-bold">
                What Is Diabetic Kidney Disease?
              </h2>
              <p className="mt-4 leading-8 text-slate-600">
                Diabetic kidney disease is a complication of diabetes that can
                affect the kidneys over time. High blood glucose can damage
                the small blood vessels that help the kidneys filter waste
                from the blood. It may develop gradually, often without
                obvious symptoms in its early stages.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="border-l-4 border-[#16876A] pl-4 text-2xl font-bold">
                How Does Diabetes Affect the Kidneys?
              </h2>
              <p className="mt-4 leading-8 text-slate-600">
                The kidneys contain millions of tiny filtering units called
                nephrons. Long-term high blood glucose can damage these
                structures and affect their filtering function. Some people
                may develop increased albumin in their urine, an early sign
                that the kidneys may be affected.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="border-l-4 border-[#16876A] pl-4 text-2xl font-bold">
                Important Things to Know
              </h2>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {sections.map((item, index) => {
                  const Icon = item.icon
                  return (
                    <div
                      key={index}
                      className="rounded-2xl border border-[#DCEAE4] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                    >
                      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF5F0] text-[#16876A]">
                        <Icon size={22} />
                      </div>
                      <h3 className="text-base font-bold text-[#102C3C]">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-slate-600">
                        {item.description}
                      </p>
                    </div>
                  )
                })}
              </div>
            </section>

            <section className="mb-10">
              <h2 className="border-l-4 border-[#16876A] pl-4 text-2xl font-bold">
                Who Should Discuss Kidney Screening?
              </h2>
              <p className="mt-4 leading-8 text-slate-600">
                People living with diabetes should discuss regular kidney
                screening with their healthcare professional. The appropriate
                tests and frequency depend on the type of diabetes, medical
                history and individual risk factors.
              </p>
            </section>

            {/* Health reminder */}
            <section className="rounded-2xl border border-[#DCEAE4] bg-white p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <ShieldCheck size={25} className="text-[#16876A]" />
                <h2 className="text-lg font-bold">Important Health Reminder</h2>
              </div>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                Diabetic kidney disease can develop without noticeable
                symptoms. Regular screening is important. Do not stop or
                change prescribed medicines without discussing it with your
                healthcare professional.
              </p>
            </section>

            {/* Article navigation */}
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#DCEAE4] pt-7">
              <Link
                href="/kidney-education/kidney-tests"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#16876A] hover:underline"
              >
                <ArrowLeft size={17} />
                Previous Article
              </Link>

              <Link
                href="/education#articles"
                className="inline-flex items-center gap-2 rounded-full bg-[#102C3C] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#16876A]"
              >
                All Articles
                <ArrowRight size={16} />
              </Link>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="space-y-5">
            <div className="sticky top-28 space-y-5">
              <div className="rounded-2xl border border-[#DCEAE4] bg-white p-6 shadow-sm">
                <Stethoscope size={25} className="text-[#16876A]" />
                <h3 className="mt-4 text-lg font-bold">
                  Need Specialist Guidance?
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  For individual concerns about diabetes and kidney health,
                  explore the doctor's consultation locations.
                </p>
                <Link
                  href="/#consultation-locations"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#16876A] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#102C3C]"
                >
                  View Consultation Locations
                  <ArrowRight size={16} />
                </Link>
              </div>

              <div className="rounded-2xl bg-gradient-to-br from-[#102C3C] to-[#071D29] p-6 text-white shadow-lg">
                <BookOpen size={24} className="text-[#70D5B0]" />
                <h3 className="mt-4 text-lg font-bold">Continue Learning</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  Explore more educational articles about kidney health.
                </p>
                <Link
                  href="/education#articles"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#70D5B0] hover:underline"
                >
                  Back to Kidney Education
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <Footer locale={locale} />
    </main>
  )
}

export default DiabetesKidneyHealth