/**
 * Privacy Policy page
 * Features: Medical privacy compliance, data protection information
 */
import Head from "next/head"

const PrivacyPolicyPage = () => {
  return (
    <main className="min-h-screen bg-gray-50">
      <Head>
        <title>Privacy Policy | Dr. Anurag Prasad Singh</title>
        <meta
          name="description"
          content="Review how this website handles patient and contact information."
        />
        <meta property="og:title" content="Privacy Policy" />
        <meta property="og:type" content="website" />
      </Head>
      <section className="py-24 md:py-32 bg-navy">
        <div className="max-w-3xl mx-auto px-6">
          <div className="bg-white/5 rounded-2xl p-8 md:p-10 border border-navy/10 max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold text-white mb-6">
              Privacy Policy
            </h1>
            <p className="text-white/7 text-base leading-relaxed mb-8">
              Last updated: December 16, 2026
            </p>

            <h2 className="text-2xl font-medium text-white mb-6">
              Information We Collect
            </h2>
            <ul className="list-disc pl-5 text-white/7 space-y-3">
              <li>
                Patient name and contact information
              </li>
              <li>
                Age and gender
              </li>
              <li>
                Medical history and treatment information
              </li>
              <li>
                Appointment details
              </li>
            </ul>

            <h2 className="text-2xl font-medium text-white mb-6">
              How We Use Your Information
            </h2>
            <ul className="list-disc pl-5 text-white/7 space-y-3">
              <li>
                To schedule and manage appointments
              </li>
              <li>
                To provide personalized kidney care
              </li>
              <li>
                To communicate test results and follow-up care
              </li>
              <li>
                To improve our services
              </li>
            </ul>

            <h2 className="text-2xl font-medium text-white mb-6">
              Data Protection
            </h2>
            <p className="text-white/7 text-base leading-relaxed mb-6">
              We maintain strict confidentiality of all patient information. Your data
              is stored securely and accessed only by authorized medical personnel.
            </p>

            <p className="text-white/7 text-base">
              We do not share your personal information with third parties without your
              consent, except as required by law or for medical referral purposes.
            </p>

            <h2 className="text-2xl font-medium text-white mb-6">
              Your Rights
            </h2>
            <ul className="list-disc pl-5 text-white/7 space-y-3">
              <li>
                Access to your medical records
              </li>
              <li>
                Request correction of information
              </li>
              <li>
                Request deletion of data
              </li>
            </ul>
          </div>
        </div>
      </section>

      <footer style={{ background: "transparent" }}></footer>
    </main>
  )
}

export default PrivacyPolicyPage
