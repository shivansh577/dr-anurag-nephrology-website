/**
 * Medical Disclaimer page
 * Features: Comprehensive medical disclaimer, emergency information
 */
import Head from "next/head"

const MedicalDisclaimerPage = () => {
  return (
    <main className="min-h-screen bg-gray-50">
      <Head>
        <title>Medical Disclaimer | Dr. Anurag Prasad Singh</title>
        <meta
          name="description"
          content="Read the medical information disclaimer for this nephrology website."
        />
        <meta property="og:title" content="Medical Disclaimer" />
        <meta property="og:type" content="website" />
      </Head>
      <section className="py-24 md:py-32 bg-navy">
        <div className="max-w-3xl mx-auto px-6">
          <div className="bg-white/5 rounded-2xl p-8 md:p-10 border border-navy/10 max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold text-white mb-6">
              Medical Disclaimer
            </h1>
            <p className="text-white/7 text-base leading-relaxed mb-8">
              This website and its content are provided for informational purposes
              only and do not constitute medical advice, diagnosis, or treatment.
            </p>

            <h2 className="text-2xl font-medium text-white mb-6">
              Emergency Situations
            </h2>
            <p className="text-white/7 text-base leading-relaxed mb-6">
              If you are experiencing a medical emergency, please call your local
              emergency services immediately or go to the nearest emergency room.
            </p>

            <h2 className="text-2xl font-medium text-white mb-6">
              No Physician-Patient Relationship
            </h2>
            <p className="text-white/7 text-base leading-relaxed mb-6">
              Use of this website does not create a physician-patient relationship.
              The information provided herein is general in nature and should not
              be used as a substitute for professional medical care, diagnosis, or
              treatment.
            </p>

            <h2 className="text-2xl font-medium text-white mb-6">
              Accuracy of Information
            </h2>
            <p className="text-white/7 text-base leading-relaxed mb-6">
              While we endeavor to provide accurate and up-to-date information, we
              make no representations or warranties regarding the accuracy,
              completeness, or timeliness of the content on this website.
            </p>

            <h2 className="text-2xl font-medium text-white mb-6">
              Reliance on Information
            </h2>
            <p className="text-white/7 text-base">
              Any reliance you place on the information contained on this website is
              strictly at your own risk.
            </p>

            <h2 className="text-2xl font-medium text-white mb-6">
              Third-Party Content
            </h2>
            <p className="text-white/7 text-base leading-relaxed mb-6">
              The website may contain links to third-party resources. Such links are
              provided for convenience only and do not constitute an endorsement.
              Dr. Anurag Prasad Singh is not responsible for the content of any
              third-party resources.
            </p>

            <h2 className="text-2xl font-medium text-white mb-6">
              Treatment Decisions
            </h2>
            <p className="text-white/7 text-base leading-relaxed mb-6">
              Never disregard professional medical advice or delay in seeking it
              because of something you have read on this website. If you have any
              questions about a medical condition, always seek the advice of a
              physician or other qualified health provider.
            </p>
          </div>
        </div>
      </section>

      <footer style={{ background: "transparent" }}></footer>
    </main>
  )
}

export default MedicalDisclaimerPage
