/**
 * Advanced Kidney Visualization Page
 * Features an interactive 3D kidney model with scroll-based reveal
 * Uses existing @react-three/fiber, @react-three/drei, and framer-motion stack
 * Maintains en/ne locale support and reduceMotion accessibility
 */

import { useState } from "react"
import dynamic from "next/dynamic"
import Head from "next/head"
import { useGSAPScrollTrigger, GSAPScrollTrigger } from "../components/gsap-scroll-reveal"

const AdvancedKidneyVisualization = dynamic(
  () => import("../components/advanced-kidney-visualization").then((mod) => mod.AdvancedKidneyVisualization),
  { ssr: false }
)

type Locale = "en" | "ne"

export default function AdvancedVisualizationPage() {
  const [locale, setLocale] = useState<Locale>("en")

  return (
    <main className="min-h-screen bg-white">
      <Head>
        <title>Advanced Kidney Visualization | Dr. Anurag Prasad Singh</title>
        <meta
          name="description"
          content="Explore kidney anatomy with an interactive 3D visualization from Dr. Anurag Prasad Singh."
        />
        <meta property="og:title" content="Advanced Kidney Visualization" />
        <meta
          property="og:description"
          content="Explore kidney anatomy with an interactive 3D visualization."
        />
        <meta property="og:type" content="website" />
      </Head>
      {/* Navigation */}
      <nav
        className="border-b border-slate-200/50 backdrop-blur-sm fixed top-0 left-0 right-0 z-50 background-white/80"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-xl font-bold text-[#075d5b]">
              Nephrology Care
            </span>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setLocale("en")}
              className={`rounded-full border px-4 py-2 text-sm font-bold transition-colors ${
                locale === "en"
                  ? "border-[#075d5b] bg-[#075d5b] text-white"
                  : "border-slate-300 text-slate-600 hover:border-teal-500 hover:bg-teal-50"
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLocale("ne")}
              className={`rounded-full border px-4 py-2 text-sm font-bold transition-colors ${
                locale === "ne"
                  ? "border-[#075d5b] bg-[#075d5b] text-white"
                  : "border-slate-300 text-slate-600 hover:border-teal-50 hover:bg-teal-50"
              }`}
            >
              नेपाली
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Banner with Scroll Trigger */}
      <section
        className="relative py-24 md:py-32 overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#082f40] via-[#0c5a73] to-[#103a50]"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            {locale === "ne" ? "Advanced Kidney Visualization" : "Advanced Kidney Visualization"}
          </h1>
          <p className="text-lg text-white/70 max-w-xl mx-auto mb-8">
            {locale === "ne"
              ? "किडनीको त्रिविमीय संरचनाका साथ अन्तरक्रियात्मक अनुभव"
              : "Interactive 3D exploration of kidney anatomy"}
          </p>
        </div>
      </section>

      {/* Main Visualization Section */}
      <section
        className="relative py-24 md:py-32 bg-[white]"
      >
        <div className="max-w-7xl mx-auto px-6">
          <AdvancedKidneyVisualization locale={locale} />
        </div>
      </section>

      {/* Care Principles Section Below Visualization */}
      <section
        className="relative py-24 md:py-32 bg-[#f8fbff]"
      >
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-extrabold text-[#075d5b] mb-8 text-center">
            {locale === "ne" ? "Care Principles" : "Care Principles"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-5 rounded-xl border border-[#d5e8f0] hover:border-[#075d5b] transition-colors care-principle-1">
              <div className="text-3xl text-emerald-500 mb-3">✓</div>
              <h3 className="font-bold text-[#102f40] mb-2">Comprehensive Evaluation</h3>
              <p className="text-slate-600 text-sm">
                {locale === "ne"
                  ? "पूरा चिकित्सा इतिहास व परीक्षण"
                  : "Complete medical history and examination"}
              </p>
            </div>
            <GSAPScrollTrigger
              trigger=".care-principle-1"
              start="top 80%"
              end="bottom 20%"
              onEnter={() => console.log('Care principle 1 entered viewport')}
            >
              <div className="p-5 rounded-xl border border-[#d5e8f0] hover:border-[#075d5b] transition-colors">
                <div className="text-3xl text-emerald-500 mb-3">✓</div>
                <h3 className="font-bold text-[#102f40] mb-2">Comprehensive Evaluation</h3>
                <p className="text-slate-600 text-sm">
                  {locale === "ne"
                    ? "पूरा चिकित्सा इतिहास व परीक्षण"
                    : "Complete medical history and examination"}
                </p>
              </div>
            </GSAPScrollTrigger>
            <GSAPScrollTrigger
              trigger=".care-principle-2"
              start="top 80%"
              end="bottom 20%"
              onEnter={() => console.log('Care principle 2 entered viewport')}
            >
              <div className="p-5 rounded-xl border border-[#d5e8f0] hover:border-[#075d5b] transition-colors care-principle-2">
                <div className="text-3xl text-emerald-500 mb-3">✓</div>
                <h3 className="font-bold text-[#102f40] mb-2">Personalized Treatment</h3>
                <p className="text-slate-600 text-sm">
                  {locale === "ne"
                    ? "आवश्यकतानुसार अनुकूलित उपचार योजना"
                    : "Personalized treatment plan based on needs"}
                </p>
              </div>
            </GSAPScrollTrigger>
            <GSAPScrollTrigger
              trigger=".care-principle-3"
              start="top 80%"
              end="bottom 20%"
              onEnter={() => console.log('Care principle 3 entered viewport')}
            >
              <div className="p-5 rounded-xl border border-[#d5e8f0] hover:border-[#075d5b] transition-colors care-principle-3">
                <div className="text-3xl text-emerald-500 mb-3">✓</div>
                <h3 className="font-bold text-[#102f40] mb-2">Ongoing Monitoring</h3>
                <p className="text-slate-600 text-sm">
                  {locale === "ne"
                    ? "निरंतर निगरानी र फॉलोअप"
                    : "Ongoing monitoring and follow-up"}
                </p>
              </div>
            </GSAPScrollTrigger>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section
        className="relative py-24 md:py-32 bg-gradient-to-b from-[#082f40] via-[#0c5a73] to-[#103a50]"
      >
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            {locale === "ne" ? "Schedule a Consultation" : "Schedule a Consultation"}
          </h2>
          <p className="text-white/70 text-lg mb-8 max-w-xl mx-auto">
            {locale === "ne"
              ? "किडनी स्वास्थ्यको लागि विशेषज्ञ परामर्श booking गरीुहोस्।"
              : "Book an expert consultation for kidney health."}
          </p>
          <div className="inline-flex gap-3">
            <button
              className="rounded-full border px-8 py-3 text-sm font-bold transition-colors bg-white text-[#075d5b] hover:bg-teal-50 hover:text-white"
            >
              {locale === "ne" ? "Book Now" : "Book Now"}
            </button>
            <button
              className="rounded-border border-white px-8 py-3 text-sm font-bold transition-colors text-white hover:bg-opacity-30"
            >
              {locale === "ne" ? "Contact Us" : "Contact Us"}
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="border-t border-slate-200/50 py-12 bg-[#f8fbff]"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 sm:col-span-2">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xl font-bold text-[#075d5b]">
                  Nephrology Care
                </span>
              </div>
              <p className="text-slate-600 text-sm">
                {locale === "ne"
                  ? "किडनी स्वास्थ्यमा उत्कृष्टताको स्रोत"
                  : "Source of excellence in kidney health"}
              </p>
            </div>
            <nav className="col-span-1 sm:col-span-2">
              <ul className="space-y-2 text-slate-600 text-sm">
                <li>
                  <a href="#consultation-locations" className="hover:text-[#075d5b] transition-colors">
                    {locale === "ne" ? "Consultation Locations" : "Consultation Locations"}
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-[#075d5b] transition-colors">
                    {locale === "ne" ? "About" : "About"}
                  </a>
                </li>
                <li>
                  <a href="#expertise" className="hover:text-[#075d5b] transition-colors">
                    {locale === "ne" ? "Expertise" : "Expertise"}
                  </a>
                </li>
                <li>
                  <a href="#treatments" className="hover:text-[#075d5b] transition-colors">
                    {locale === "ne" ? "Treatments" : "Treatments"}
                  </a>
                </li>
              </ul>
            </nav>
            <div className="col-span-1 sm:col-span-2">
              <p className="text-slate-600 text-sm mb-4">
                {locale === "ne" ? "परामर्श समय:" : "Consultation Hours:"}
              </p>
              <p className="font-medium text-[#102f40]">
                {locale === "ne"
                  ? "रविवार – शुक्रवार: ७:३० AM – ८:30 AM"
                  : "Sunday – Friday: 7:30 AM – 8:30 AM"}
              </p>
            </div>
            <div className="col-span-1 sm:col-span-2">
              <p className="text-slate-600 text-sm">
                {locale === "ne"
                  ? "दिए गए जानकारी शैक्षणिक उद्देश्यका लिए छ। चिकित्सा सल्लाहको लागि डाक्टरसँग सम्पर्क गर्नुहोस्।"
                  : "The information provided is for educational purposes. Please consult a doctor for medical advice."}
              </p>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-200/50 flex flex-col sm:flex-row justify-between items-center gap-4 text-slate-500 text-xs">
            <p>2026 Dr. Anurag Singh - All rights reserved</p>
            <div className="flex gap-2">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-teal-500 transition-colors"
              >
                <span className="sr-only">Twitter</span>
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M15.05 13.33a2.21 2.21 0 0 1-.35 1.84l.6 2.27a2.22 2.22 0 0 1-1.05 1.58l-2.06-1.56a2.22 2.22 0 0 1-1.71-1.13l-.6-2.19a2.21 2.21 0 0 1-.35-1.84l2.21.06a2.22 2.22 0 0 1 1.57 1.09l2.1 1.84a2.22 2.22 0 0 1 1.36.81l.65.06a2.22 2.22 0 0 1 1.53 1.09l.64-2.19a2.21 2.21 0 0 1 .35-1.83l-2.19-.6a2.22 2.22 0 0 1-1.12-1.57l-2.06 1.56a2.22 2.22 0 0 1-1.04 1.56l.6 2.26a2.21 2.21 0 0 1-.34 1.83l-.6 2.19a2.22 2.22 0 0 1-1.53-1.09l-2.1-1.84a2.22 2.22 0 0 1-1.36-.81l-.65-.06a2.22 2.22 0 0 1-1.54-1.08l-2.06-1.56a2.21 2.21 0 0 1-.35-1.84l-2.21-.06a2.22 2.22 0 0 1-1.57-1.09l-2.11-1.85a2.22 2.22 0 0 1-1.36-.8l-.65-.06zM7.69 20.57c2.17 0 3.74-.98 4.74-2.66l2.17-2.17a5.71 5.71 0 0 0 1.52-4.08 5.71 5.71 0 0 0-4.07-1.52l-2.17 2.17C11.36 19.59 9.86 20.57 7.69 20.57zm4.19-8.15c-1.1 0-2-.89-2-2s.9-2 2-2 2 .89 2 2-.9 2-2 2z" />
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-teal-500 transition-colors"
              >
                <span className="sr-only">LinkedIn</span>
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.41-2.136 2.939v5.667h-5.595c-1.337 0-1.592 2.538-1.592 4.658 0 2.407 1.5 4.308 3.618 4.308 1.892 0 3.527-1.335 3.527-3.108v-5.659H19.83c1.037 0 1.815.785 1.96 1.855v3.555zM5.337 7.433c-1.145 0-2.063-.923-2.063-2.063 0-1.145.923-2.067 2.063-2.067 1.14 0 2.064.922 2.064 2.067 0 1.14-.925 2.063-2.064 2.063zm1.782 13.018H4.455V9.807h3.764v6.802zm7.394-8.308c-.218 0-.416.07-.595.198l-2.868 3.736c-.42.547-1.006.78-1.733.59l3.987-5.005 3.986 5.005c.355.447.538 1.11.557 1.853.016 1.11-.21 2.045-1.028 2.511l-2.867 3.735c-.536.696-1.268.97-2.181.758L15.163 14.03zm-1.826-2.708c.028-.35.045-.707.045-1.065 0-.352-.017-.699-.045-1.048l2.144-2.855c-.09-.12-.226-.198-.372-.198-.147 0-.284.078-.372.198l-2.145 2.855c-.09.12-.177.267-.22.418zM.657 13.92c-.788 0-1.524.31-2.071.837l2.146 2.855c.328.468.692.697 1.168.697s.84-.229 1.168-.697l2.145-2.855c-.546-.268-1.043-.686-1.426-1.228l-2.146-2.855c-.55-.55-1.26-.837-2.071-.837Z" />
                </svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-teal-500 transition-colors"
              >
                <span className="sr-only">Instagram</span>
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 2.163c2.745 0 4.422.888 5.833 2.571a9.89 9.89 0 0 0 1.55-2.077c-.862.415-1.518.977-1.918 1.588a9.86 9.86 0 0 0-.504 2.067l.168.568c-.024.337-.047.684-.047 1.034 0 1.617.935 2.8 2.277 2.8.8 0 1.595-.25 2.16-.618a9.83 9.83 0 0 0 1.786-1.875 9.83 9.83 0 0 0-1.79-1.875c-.055-.523-.257-1.003-.677-1.396a9.84 9.84 0 0 0-1.558-1.1l-.169-.558a9.85 9.85 0 0 0-2.478.668l-.372.14c-.376.148-.778.317-1.206.508a9.88 9.88 0 0 0-1.167.83l-.369.151c-.419.165-.842.332-1.267.498-.906.55-1.58 1.328-2.018 2.318a9.82 9.82 0 0 0 .216 2.616c.053.624.13 1.233.213 1.828a9.86 9.86 0 0 0 .637 2.252l.143.372c.097.243.18.496.25.769a9.83 9.83 0 0 1-.168 2.438c0 .55-.05 1.063-.15 1.558l-.146.55a9.85 9.85 0 0 1-1.886.388l-.372.151c-.384.154-.808.308-1.225.466-.899.376-1.615.68-2.138.872-.658.243-1.331.388-1.964.478a9.85 9.85 0 0 0-1.468.31l-.156.568a9.86 9.86 0 0 1-.61.758l-.138.372c-.065.175-.122.357-.168.526a9.86 9.86 0 0 1-.59.56l-.169.558c-.21.083-.43.125-.65.125-.263 0-.506-.077-.688-.208l-.372.151c-.15.063-.31.106-.47.137a9.86 9.86 0 0 1-.67.277l-.146.55c-.21.083-.418.125-.622.125-.205 0-.393-.046-.567-.138l-.146.55a9.86 9.86 0 0 1-.568.466l-.37.151c-.229.098-.468.147-.708.147-.24 0-.478-.049-.708-.147l-.145-.55c-.096-.208-.143-.426-.143-.653 0-.244.05-.47.143-.688l.37-.151c.15-.063.31-.106.47-.137.419-.066.832-.168.98-.328.128-.135.23-.248.313-.338l.168-.559a9.86 9.86 0 0 1 .57-.6l.169-.559c.178-.535.286-.89.328-1.212.058-.4.066-.8.03-1.187l-2.145-2.855a9.86 9.86 0 0 0-.566-.6l-.145-.559c-.05-.162-.086-.33-.086-.508 0-.22.032-.447.086-.652l.37-.151c.15-.063.31-.106.47-.137.356-.06.689-.138.978-.248.367-.15.756-.27 1.099-.35l-2.146 2.855zM12 6.558a5.427 5.427 0 1 1 0 10.854 5.427 5.427 0 0 1 0-10.854Zm0 1.333a3.714 3.714 0 1 0 0 7.428 3.714 3.714 0 0 0 0-7.428Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}