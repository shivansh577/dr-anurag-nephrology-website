import { useState } from "react"
import Head from "next/head"
import {
  Phone,
  Mail,
  MessageCircle,
  MapPin,
  Clock3,
  ArrowUpRight,
  Navigation2,
  Stethoscope,
  ShieldCheck,
  CalendarDays,
  Globe2,
} from "lucide-react"

import { Navigation } from "../components/navigation"
import { Footer } from "../components/footer"

type Locale = "en" | "ne"

const phoneNumber = "+9779821273663"
const whatsappLink = "https://wa.me/9779821273663"
const emailAddress = "raag0977@gmail.com"

const hospitals = [
  {
    id: 1,
    city: "Kathmandu",
    name: "Kathmandu Motherland Hospital",
    nameNe: "काठमाडौं मदरल्याण्ड अस्पताल",
    address: "Kathmandu, Nepal",
    addressNe: "काठमाडौं, नेपाल",
    time: "7:00 AM – 7:30 AM",
    timeNe: "बिहान ७:०० – ७:३०",
    days: "Sunday – Friday",
    daysNe: "आइतबार – शुक्रबार",
  },
  {
    id: 2,
    city: "Kathmandu",
    name: "Nagarik Community Teaching Hospital",
    nameNe: "नागरिक कम्युनिटी टिचिङ अस्पताल",
    address: "Kathmandu, Nepal",
    addressNe: "काठमाडौं, नेपाल",
    time: "7:30 AM – 8:30 AM",
    timeNe: "बिहान ७:३० – ८:३०",
    days: "Sunday – Friday",
    daysNe: "आइतबार – शुक्रबार",
  },
  {
    id: 3,
    city: "Kathmandu",
    name: "Shahid Dharmabhakta National Transplant Center",
    nameNe: "शहीद धर्मभक्त राष्ट्रिय प्रत्यारोपण केन्द्र",
    address: "Dudhpati, Bhaktapur, Nepal",
    addressNe: "दुधपाटी, भक्तपुर, नेपाल",
    time: "9:00 AM – 4:00 PM",
    timeNe: "बिहान ९:०० – दिउँसो ४:००",
    days: "Sunday – Friday",
    daysNe: "आइतबार – शुक्रबार",
  },
  {
    id: 4,
    city: "Kathmandu",
    name: "Sumeru Hospital",
    nameNe: "सुमेरु अस्पताल",
    address: "Dhapakhel, Lalitpur, Nepal",
    addressNe: "धापाखेल, ललितपुर, नेपाल",
    time: "4:30 PM – 5:30 PM",
    timeNe: "बेलुका ४:३० – ५:३०",
    days: "Sunday – Friday",
    daysNe: "आइतबार – शुक्रबार",
  },
  {
    id: 5,
    city: "Kathmandu",
    name: "KIST Medical College",
    nameNe: "किष्ट मेडिकल कलेज",
    address: "Lalitpur, Nepal",
    addressNe: "ललितपुर, नेपाल",
    time: "6:00 PM – 8:00 PM",
    timeNe: "बेलुका ६:०० – ८:००",
    days: "Sunday – Friday",
    daysNe: "आइतबार – शुक्रबार",
  },
  {
    id: 6,
    city: "Birgunj",
    name: "Indira Wellness Clinic",
    nameNe: "इन्द्र वेलनेस क्लिनिक",
    address: "Birgunj, Nepal",
    addressNe: "वीरगञ्ज, नेपाल",
    time: "9:00 AM – 3:00 PM",
    timeNe: "बिहान ९:०० – दिउँसो ३:००",
    days: "First Saturday of every month",
    daysNe: "हरेक महिनाको पहिलो शनिबार",
  },
  {
    id: 7,
    city: "Birgunj",
    name: "South City Himal Hospital",
    nameNe: "साउथ सिटी हिमाल अस्पताल",
    address: "Birgunj, Nepal",
    addressNe: "वीरगञ्ज, नेपाल",
    time: "9:00 AM – 3:00 PM",
    timeNe: "बिहान ९:०० – दिउँसो ३:००",
    days: "Third Saturday of every month",
    daysNe: "हरेक महिनाको तेस्रो शनिबार",
  },
]

export default function ContactPage() {
  const [locale, setLocale] = useState<Locale>("en")

  const isNe = locale === "ne"

  const content = {
    eyebrow: isNe ? "सम्पर्क तथा परामर्श" : "CONTACT & CONSULTATION",
    title: isNe
      ? "सही हेरचाहको लागि सम्पर्कमा रहनुहोस्।"
      : "Your kidney health deserves the right care.",
    description: isNe
      ? "डा. अनुराग प्रसाद सिंहसँग सम्पर्क गर्नुहोस् र उहाँको परामर्श स्थान तथा समयबारे जानकारी लिनुहोस्।"
      : "Connect with Dr. Anurag Prasad Singh to learn about consultation locations, visiting schedules and contact information.",
    call: isNe ? "फोन गर्नुहोस्" : "Call Now",
    whatsapp: isNe ? "WhatsApp मा सम्पर्क गर्नुहोस्" : "Chat on WhatsApp",
    email: isNe ? "इमेल पठाउनुहोस्" : "Send an Email",
    contactTitle: isNe ? "सम्पर्क गर्ने तरिका" : "Let's Stay Connected",
    contactDescription: isNe
      ? "आवश्यक जानकारीका लागि तलका माध्यमबाट सम्पर्क गर्नुहोस्।"
      : "Reach out through your preferred contact channel.",
    locationsEyebrow: isNe ? "परामर्श स्थानहरू" : "CONSULTATION LOCATIONS",
    locationsTitle: isNe
      ? "डा. सिंहलाई कहाँ भेट्ने?"
      : "Where to Find Dr. Singh",
    locationsDescription: isNe
      ? "डा. सिंह काठमाडौंका विभिन्न अस्पतालहरूमा नियमित रूपमा र वीरगञ्जमा महिनामा दुई पटक परामर्श दिनुहुन्छ।"
      : "Dr. Singh consults at multiple hospitals across Kathmandu and visits Birgunj twice every month.",
    kathmandu: isNe ? "काठमाडौं" : "Kathmandu",
    birgunj: isNe ? "वीरगञ्ज" : "Birgunj",
    directions: isNe ? "दिशा हेर्नुहोस्" : "Get Directions",
    schedule: isNe ? "परामर्श समय" : "Consultation Hours",
    days: isNe ? "दिन" : "Consultation Days",
    note: isNe
      ? "अस्पताल जानुअघि परामर्श समय पुष्टि गर्नुहोस्। अस्पतालको तालिका परिवर्तन हुन सक्छ।"
      : "Please confirm the consultation schedule before travelling. Hospital schedules may change.",
    finalTitle: isNe
      ? "तपाईंको स्वास्थ्य हाम्रो प्राथमिकता हो।"
      : "Your health is always the priority.",
    finalDescription: isNe
      ? "मिर्गौला स्वास्थ्यसम्बन्धी जानकारी र परामर्शका लागि सम्पर्क गर्नुहोस्।"
      : "For kidney health information and consultation enquiries, get in touch.",
  }

  const getMapLink = (hospital: string) =>
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      hospital + ", Nepal"
    )}`

  return (
    <>
      <Head>
        <title>Contact | Dr. Anurag Prasad Singh</title>
        <meta
          name="description"
          content="Contact Dr. Anurag Prasad Singh, Nephrologist and Transplant Physician. Find consultation locations in Kathmandu and Birgunj."
        />
      </Head>

      <main className="min-h-screen overflow-hidden bg-[#f7faf9] text-navy">
        <Navigation locale={locale} setLocale={setLocale} />

        {/* HERO */}
        <section className="relative isolate overflow-hidden bg-navy">
          <div className="absolute inset-0 -z-10">
            <div className="absolute -right-32 -top-32 h-[450px] w-[450px] rounded-full bg-teal/20 blur-[110px]" />
            <div className="absolute -bottom-48 left-0 h-[450px] w-[450px] rounded-full bg-emerald/20 blur-[120px]" />
            <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,0.25)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.25)_1px,transparent_1px)] [background-size:55px_55px]" />
          </div>

          <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 pb-24 pt-28 md:px-10 md:pb-32 md:pt-36 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="max-w-2xl">
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold tracking-[0.2em] text-teal-200">
                <span className="h-2 w-2 rounded-full bg-emerald" />
                {content.eyebrow}
              </div>

              <h1 className="text-4xl font-bold leading-[1.13] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
                {content.title}
              </h1>

              <p className="mt-7 max-w-xl text-base leading-8 text-white/65 md:text-lg">
                {content.description}
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href={`tel:${phoneNumber}`}
                  className="inline-flex items-center justify-center gap-3 rounded-xl bg-emerald px-7 py-4 font-semibold text-white shadow-lg shadow-emerald/20 transition duration-300 hover:-translate-y-1 hover:bg-emerald/90"
                >
                  <Phone size={19} />
                  {content.call}
                  <ArrowUpRight size={17} />
                </a>

                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/20 bg-white/5 px-7 py-4 font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-white/10"
                >
                  <MessageCircle size={19} />
                  {content.whatsapp}
                  <ArrowUpRight size={17} />
                </a>
              </div>

              <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 text-sm text-white/55">
                <span className="flex items-center gap-2">
                  <MapPin size={16} className="text-teal-300" />
                  Kathmandu
                </span>
                <span className="flex items-center gap-2">
                  <MapPin size={16} className="text-teal-300" />
                  Birgunj
                </span>
                <span className="flex items-center gap-2">
                  <ShieldCheck size={16} className="text-teal-300" />
                  {isNe ? "मिर्गौला विशेषज्ञ" : "Kidney Specialist"}
                </span>
              </div>
            </div>

            {/* Hero visual */}
            <div className="relative mx-auto w-full max-w-md">
              <div className="absolute inset-8 rounded-full bg-teal/20 blur-3xl" />

              <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-white/[0.07] p-7 shadow-2xl backdrop-blur-xl md:p-9">
                <div className="mb-9 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold tracking-[0.2em] text-teal-300">
                      {isNe ? "विशेषज्ञ परामर्श" : "SPECIALIST CONSULTATION"}
                    </p>
                    <p className="mt-2 text-xl font-bold text-white">
                      {isNe ? "मिर्गौला स्वास्थ्य" : "Kidney Health"}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-teal-300/20 bg-teal-300/10 p-3 text-teal-200">
                    <Stethoscope size={27} />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-5">
                    <div className="flex items-center gap-4">
                      <div className="rounded-xl bg-emerald/20 p-3 text-emerald-300">
                        <MapPin size={23} />
                      </div>
                      <div>
                        <p className="text-sm text-white/50">
                          {isNe ? "परामर्श क्षेत्र" : "Consultation Areas"}
                        </p>
                        <p className="mt-1 font-semibold text-white">
                          Kathmandu & Birgunj
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-5">
                    <div className="flex items-center gap-4">
                      <div className="rounded-xl bg-teal/20 p-3 text-teal-200">
                        <CalendarDays size={23} />
                      </div>
                      <div>
                        <p className="text-sm text-white/50">
                          {isNe ? "नियमित परामर्श" : "Regular Consultations"}
                        </p>
                        <p className="mt-1 font-semibold text-white">
                          {isNe ? "आइतबार – शुक्रबार" : "Sunday – Friday"}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-5">
                    <div className="flex items-center gap-4">
                      <div className="rounded-xl bg-emerald/20 p-3 text-emerald-300">
                        <MessageCircle size={23} />
                      </div>
                      <div>
                        <p className="text-sm text-white/50">
                          {isNe ? "सम्पर्क नम्बर" : "Contact Number"}
                        </p>
                        <p className="mt-1 font-semibold text-white">
                          +977 9821273663
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-7 border-t border-white/10 pt-6">
                  <p className="text-sm leading-7 text-white/45">
                    {isNe
                      ? "तपाईंलाई सही परामर्श स्थान र समय पत्ता लगाउन हामी सहयोग गर्नेछौं।"
                      : "Find the right consultation location and schedule for your visit."}
                  </p>
                </div>
              </div>

              <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-white/10 bg-emerald px-5 py-4 text-white shadow-xl sm:block">
                <p className="text-xs text-white/75">
                  {isNe ? "समर्पित विशेषज्ञ सेवा" : "Dedicated Specialist Care"}
                </p>
                <p className="mt-1 font-bold">
                  {isNe ? "मिर्गौला स्वास्थ्य" : "Kidney Care"}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT OPTIONS */}
        <section className="relative z-10 mx-auto -mt-10 max-w-7xl px-6 md:px-10">
          <div className="grid gap-5 md:grid-cols-3">
            <a
              href={`tel:${phoneNumber}`}
              className="group rounded-2xl border border-gray-100 bg-white p-7 shadow-xl shadow-navy/5 transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <div className="rounded-2xl bg-emerald/10 p-4 text-emerald transition group-hover:bg-emerald group-hover:text-white">
                  <Phone size={24} />
                </div>
                <ArrowUpRight className="text-gray-400 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-emerald" />
              </div>
              <h3 className="mt-6 text-xl font-bold text-navy">
                {isNe ? "फोन सम्पर्क" : "Call Directly"}
              </h3>
              <p className="mt-2 text-sm text-gray-500">
                {isNe ? "सीधै फोन गरेर सम्पर्क गर्नुहोस्।" : "Speak to us directly for enquiries."}
              </p>
              <p className="mt-5 font-semibold text-emerald">
                +977 9821273663
              </p>
            </a>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-gray-100 bg-white p-7 shadow-xl shadow-navy/5 transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <div className="rounded-2xl bg-teal/10 p-4 text-teal transition group-hover:bg-teal group-hover:text-white">
                  <MessageCircle size={24} />
                </div>
                <ArrowUpRight className="text-gray-400 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-teal" />
              </div>
              <h3 className="mt-6 text-xl font-bold text-navy">
                WhatsApp
              </h3>
              <p className="mt-2 text-sm text-gray-500">
                {isNe ? "सन्देश पठाएर जानकारी लिनुहोस्।" : "Send a message for general enquiries."}
              </p>
              <p className="mt-5 font-semibold text-teal">
                {isNe ? "WhatsApp मा कुरा गर्नुहोस्" : "Start a Conversation"}
              </p>
            </a>

           <a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=raag0977@gmail.com&su=Consultation%20Enquiry"
  className="group rounded-2xl border border-gray-100 bg-white p-7 shadow-xl shadow-navy/5 transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
>
              <div className="flex items-center justify-between">
                <div className="rounded-2xl bg-navy/5 p-4 text-navy transition group-hover:bg-navy group-hover:text-white">
                  <Mail size={24} />
                </div>
                <ArrowUpRight className="text-gray-400 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-navy" />
              </div>
              <h3 className="mt-6 text-xl font-bold text-navy">
                {isNe ? "इमेल" : "Email"}
              </h3>
              <p className="mt-2 text-sm text-gray-500">
                {isNe ? "विस्तृत जानकारीका लागि इमेल पठाउनुहोस्।" : "Send an email for detailed enquiries."}
              </p>
              <p className="mt-5 break-all font-semibold text-navy">
                {emailAddress}
              </p>
            </a>
          </div>
        </section>

      {/* CONSULTATION LOCATIONS LINK */}
<section className="mx-auto max-w-7xl px-6 py-16 md:px-10">
  <div className="relative overflow-hidden rounded-[2rem] bg-navy px-7 py-12 md:px-14 md:py-16">
    <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-teal/20 blur-[90px]" />
    <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-emerald/20 blur-[90px]" />

    <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
      <div className="max-w-2xl">
        <div className="mb-4 flex items-center gap-3 text-xs font-bold tracking-[0.2em] text-teal-200">
          <MapPin size={17} />
          CONSULTATION LOCATIONS
        </div>

        <h2 className="text-3xl font-bold leading-tight text-white md:text-4xl">
          Find Dr. Singh at a Hospital Near You
        </h2>

        <p className="mt-4 text-base leading-7 text-white/60">
          Explore all consultation locations, hospital addresses
          and visiting schedules across Kathmandu and Birgunj.
        </p>
      </div>

      <a
        href="/#consultation-locations"
        className="inline-flex shrink-0 items-center gap-3 rounded-xl bg-emerald px-7 py-4 font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-emerald/90"
      >
        View Consultation Locations
        <ArrowUpRight size={19} />
      </a>
    </div>
  </div>
</section>

        <Footer locale={locale} />
      </main>
    </>
  )
}