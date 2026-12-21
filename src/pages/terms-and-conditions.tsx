/**
 * Terms and Conditions page
 * Features: Usage terms, medical disclaimer, user obligations
 */
import Head from "next/head"

const TermsAndConditionsPage = () => {
  return (
    <main className="min-h-screen bg-gray-50">
      <Head>
        <title>Terms and Conditions | Dr. Anurag Prasad Singh</title>
        <meta
          name="description"
          content="Read the terms and conditions for using this nephrology website."
        />
        <meta property="og:title" content="Terms and Conditions" />
        <meta property="og:type" content="website" />
      </Head>
      <section className="py-24 md:py-32 bg-navy">
        <div className="max-w-3xl mx-auto px-6">
          <div className="bg-white/5 rounded-2xl p-8 md:p-10 border border-navy/10 max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold text-white mb-6">
              Terms and Conditions
            </h1>
            <p className="text-white/7 text-base leading-relaxed mb-8">
              Effective Date: December 16, 2026
            </p>

            <h2 className="text-2xl font-medium text-white mb-6">
              Use of This Website
            </h2>
            <p className="text-white/7 text-base leading-relaxed mb-6">
              By accessing this website, you agree to comply with these terms and
              conditions. Do not use this website for any illegal or unauthorized
              purpose.
            </p>

            <h2 className="text-2xl font-medium text-white mb-6">
              Medical Information Disclaimer
            </h2>
            <p className="text-white/7 text-base leading-relaxed mb-6">
              The information provided on this website is for educational purposes
              only and is not intended as medical advice. Always consult with a
              qualified healthcare professional regarding any medical condition or
              treatment decisions.
            </p>

            <p className="text-white/7 text-base">
              While we strive to provide accurate and up-to-date information, we make
              no representations or warranties of any kind, express or implied, about
              the completeness, accuracy, reliability, suitability or availability
              with respect to the website or the information, products, services, or
              related graphics contained on the website for any purpose.
            </p>

            <h2 className="text-2xl font-medium text-white mb-6">
              Appointment Requests
            </h2>
            <ul className="list-disc pl-5 text-white/7 space-y-3">
              <li>
                All appointment requests are subject to clinic approval
              </li>
              <li>
                Submission of a request does not guarantee an appointment
              </li>
              <li>
                Response time may vary based on clinic availability
              </li>
            </ul>

            <h2 className="text-2xl font-medium text-white mb-6">
              Intellectual Property
            </h2>
            <p className="text-white/7 text-base leading-relaxed mb-6">
              All content included on this website, such as text, graphics, logos,
              images, and software, is the property of Dr. Anurag Prasad Singh or
              its licensors and is protected by applicable intellectual property laws.
            </p>

            <h2 className="text-2xl font-medium text-white mb-6">
              Links to Third-Party Sites
            </h2>
            <p className="text-white/7 text-base leading-relaxed mb-6">
              This website may contain links to third-party websites or services that
              are not owned or controlled by Dr. Anurag Prasad Singh.
            </p>

            <p className="text-white/7 text-base">
              Dr. Anurag Prasad Singh has no control over, and assumes no liability
              for, the content, privacy policies, or practices of any third-party
              websites or services. You acknowledge and agree that Dr. Anurag Prasad
              Singh shall not be responsible or liable for any damage or loss caused
              by or in connection with use of or reliance on any such content,
              goods, or services available on or through any such websites or services.
            </p>
          </div>
        </div>
      </section>

      <footer style={{ background: "transparent" }}></footer>
    </main>
  )
}

export default TermsAndConditionsPage
