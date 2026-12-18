/**
 * Homepage - Premium nephrology website homepage
 * Integrates all existing components: navigation, hero, introduction,
 * why-choose, expertise, kidney education, appointment, clinic locations, footer
 */

import { useState } from "react"
import { Navigation } from "../components/navigation"
import { HeroSection } from "../components/hero-section"
import { IntroductionSection } from "../components/introduction-section"
import { WhyChooseSection } from "../components/why-choose-section"
import { KidneyEducationSection } from "../components/kidney-education-section"
import { ClinicLocationSection } from "../components/clinic-location-section"
import { Footer } from "../components/footer"

export const Homepage = () => {
  const [locale, setLocale] = useState<"en" | "ne">("en")

  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <Navigation locale={locale} setLocale={setLocale} />

      {/* Hero Section */}
      <HeroSection locale={locale} />

      {/* Doctor Introduction */}
      <IntroductionSection locale={locale} />

      {/* Why Choose This Doctor */}
      <WhyChooseSection locale={locale} />

    

      {/* Kidney Health Education */}
      <KidneyEducationSection locale={locale} />


      {/* Clinic Locations */}
      <ClinicLocationSection locale={locale} />

      {/* Footer */}
      <Footer locale={locale} />
    </main>
  )
}

export default Homepage
