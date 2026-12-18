import React, { useState } from "react"
import Image from "next/image"
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion"
import {
  MapPin,
  Clock3,
  CalendarDays,
  ExternalLink,
  Building2,
  Info,
} from "lucide-react"

type Locale = "en" | "ne"
type Region = "kathmandu" | "birgunj"

interface ClinicLocation {
  id: number
  region: Region
  title: { en: string; ne: string }
  subtitle: { en: string; ne: string }
  address: { en: string; ne: string }
  days: { en: string; ne: string }
  hours: { en: string; ne: string }
  mapUrl: string
}

const clinicLocations: ClinicLocation[] = [
  {
    id: 1,
    region: "kathmandu",
    title: {
      en: "Nagarik Community Teaching Hospital",
      ne: "नागरिक कम्युनिटी टिचिङ अस्पताल",
    },
    subtitle: { en: "Kathmandu", ne: "काठमाडौं" },
    address: { en: "Kathmandu, Nepal", ne: "काठमाडौं, नेपाल" },
    days: { en: "Sunday – Friday", ne: "आइतबार – शुक्रबार" },
    hours: { en: "7:30 AM – 8:30 AM", ne: "बिहान ७:३० – ८:३०" },
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Nagarik+Community+Teaching+Hospital+Kathmandu",
  },
  {
    id: 2,
    region: "kathmandu",
    title: {
      en: "Shahid Dharmabhakta National Transplant Center",
      ne: "शहीद धर्मभक्त राष्ट्रिय प्रत्यारोपण केन्द्र",
    },
    subtitle: { en: "Dudhpati, Bhaktapur", ne: "दुधपाटी, भक्तपुर" },
    address: {
      en: "Dudhpati, Bhaktapur, Nepal",
      ne: "दुधपाटी, भक्तपुर, नेपाल",
    },
    days: { en: "Sunday – Friday", ne: "आइतबार – शुक्रबार" },
    hours: { en: "9:00 AM – 4:00 PM", ne: "बिहान ९:०० – दिउँसो ४:००" },
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Shahid+Dharmabhakta+National+Transplant+Center+Bhaktapur",
  },
  {
    id: 3,
    region: "kathmandu",
    title: { en: "Sumeru Hospital", ne: "सुमेरु अस्पताल" },
    subtitle: { en: "Dhapakhel, Lalitpur", ne: "धापाखेल, ललितपुर" },
    address: {
      en: "Dhapakhel, Lalitpur, Nepal",
      ne: "धापाखेल, ललितपुर, नेपाल",
    },
    days: { en: "Sunday – Friday", ne: "आइतबार – शुक्रबार" },
    hours: { en: "4:30 PM – 5:30 PM", ne: "दिउँसो ४:३० – ५:३०" },
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Sumeru+Hospital+Dhapakhel",
  },
  {
    id: 4,
    region: "kathmandu",
    title: { en: "KIST Medical College", ne: "किष्ट मेडिकल कलेज" },
    subtitle: { en: "Lalitpur", ne: "ललितपुर" },
    address: { en: "Lalitpur, Nepal", ne: "ललितपुर, नेपाल" },
    days: { en: "Sunday – Friday", ne: "आइतबार – शुक्रबार" },
    hours: { en: "6:00 PM – 8:00 PM", ne: "साँझ ६:०० – ८:००" },
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=KIST+Medical+College+Lalitpur",
  },
  {
    id: 5,
    region: "kathmandu",
    title: {
      en: "Kathmandu Motherland Hospital",
      ne: "काठमाडौं मदरल्यान्ड अस्पताल",
    },
    subtitle: { en: "Kathmandu", ne: "काठमाडौं" },
    address: { en: "Kathmandu, Nepal", ne: "काठमाडौं, नेपाल" },
    days: { en: "Sunday – Friday", ne: "आइतबार – शुक्रबार" },
    hours: { en: "7:00 AM – 7:30 AM", ne: "बिहान ७:०० – ७:३०" },
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Kathmandu+Motherland+Hospital",
  },
  {
    id: 6,
    region: "birgunj",
    title: { en: "Indira Wellness Clinic", ne: "इन्द्र वेलनेस क्लिनिक" },
    subtitle: { en: "Birgunj", ne: "वीरगञ्ज" },
    address: { en: "Birgunj, Nepal", ne: "वीरगञ्ज, नेपाल" },
    days: {
      en: "First Saturday of every month",
      ne: "हरेक महिनाको पहिलो शनिबार",
    },
    hours: { en: "9:00 AM – 3:00 PM", ne: "बिहान ९:०० – दिउँसो ३:००" },
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Indra+Wellness+Clinic+Birgunj",
  },
  {
    id: 7,
    region: "birgunj",
    title: {
      en: "South City Himal Hospital",
      ne: "साउथ सिटी हिमाल अस्पताल",
    },
    subtitle: { en: "Birgunj", ne: "वीरगञ्ज" },
    address: { en: "Birgunj, Nepal", ne: "वीरगञ्ज, नेपाल" },
    days: {
      en: "Third Saturday of every month",
      ne: "हरेक महिनाको तेस्रो शनिबार",
    },
    hours: { en: "9:00 AM – 3:00 PM", ne: "बिहान ९:०० – दिउँसो ३:००" },
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=South+City+Himal+Hospital+Birgunj",
  },
]

interface ClinicLocationSectionProps {
  locale?: Locale
}

export const ClinicLocationSection: React.FC<
  ClinicLocationSectionProps
> = ({ locale = "en" }) => {
  const [activeRegion, setActiveRegion] = useState<
    "all" | Region
  >("all")

  const reduceMotion = useReducedMotion()

  const isNepali = locale === "ne"

  const filteredLocations =
    activeRegion === "all"
      ? clinicLocations
      : clinicLocations.filter(
          (location) => location.region === activeRegion
        )

  const labels = {
    eyebrow: isNepali
      ? "परामर्श स्थानहरू"
      : "CONSULTATION LOCATIONS",
    heading: isNepali
      ? "डा. सिंहलाई कहाँ भेट्ने?"
      : "Where to Find Dr. Singh",
    subheading: isNepali
      ? "विशेषज्ञ मिर्गौला उपचार"
      : "Expert Kidney Care",
    description: isNepali
      ? "काठमाडौं र वीरगञ्जका विभिन्न अस्पतालहरूमा विशेषज्ञ मिर्गौला उपचारका लागि परामर्श उपलब्ध छ।"
      : "Consultations are available at the following hospitals in Kathmandu and Birgunj.",
    all: isNepali ? "सबै स्थान" : "All Locations",
    kathmandu: isNepali ? "काठमाडौं" : "Kathmandu",
    birgunj: isNepali ? "वीरगञ्ज" : "Birgunj",
    address: isNepali ? "स्थान" : "Location",
    schedule: isNepali ? "परामर्श समय" : "Consultation Schedule",
    map: isNepali ? "गुगल नक्सामा हेर्नुहोस्" : "View on Google Maps",
    monthly: isNepali ? "मासिक परामर्श" : "Monthly Consultation",
    note: isNepali
      ? "परामर्श समय परिवर्तन हुन सक्ने भएकाले अस्पताल जानुअघि सम्बन्धित अस्पतालसँग समय पुष्टि गर्नुहोस्।"
      : "Consultation schedules may change. Please confirm the timings directly with the hospital before visiting.",
  }

  const reveal = {
    initial: reduceMotion ? false : { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.12 },
    transition: { duration: reduceMotion ? 0 : 0.55 },
  }

  return (
    <section
      id="consultation-locations"
      className="scroll-mt-24 bg-[#eef7fb] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">

        {/* HERO BANNER */}
        <motion.div
          {...reveal}
          className="relative isolate min-h-[250px] overflow-hidden rounded-[1.8rem] bg-[#082f40] shadow-xl sm:min-h-[290px]"
        >
         <div className="absolute inset-0">
  <Image
    src="/image/nephrology-kidney-stethoscope-banner.jpeg"
    alt="Kidney and stethoscope medical banner"
    fill
    priority
    className="object-cover object-center"
  />
</div>

          <div className="relative z-10 flex min-h-[250px] items-center px-6 py-10 sm:min-h-[290px] sm:px-10 md:px-12">
            <div className="max-w-3xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/10 px-4 py-2 text-xs font-bold tracking-[0.12em] text-white backdrop-blur-sm">
                <MapPin size={15} />
                {labels.eyebrow}
              </div>

              <h2 className="max-w-2xl text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-4xl md:text-5xl">
                {labels.heading}
                <span className="mt-1 block text-[#75e2d0]">
                  {labels.subheading}
                </span>
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-white/85 sm:text-base">
                {labels.description}
              </p>
            </div>
          </div>
        </motion.div>

        {/* FILTERS */}
        <motion.div
          {...reveal}
          className="mb-7 mt-8 flex flex-wrap gap-3"
          aria-label="Filter consultation locations"
        >
          {[
            { value: "all" as const, label: labels.all },
            {
              value: "kathmandu" as const,
              label: labels.kathmandu,
            },
            {
              value: "birgunj" as const,
              label: labels.birgunj,
            },
          ].map((filter) => {
            const active = activeRegion === filter.value

            return (
              <button
                key={filter.value}
                type="button"
                onClick={() => setActiveRegion(filter.value)}
                aria-pressed={active}
                className={`rounded-full border px-6 py-3 text-sm font-bold transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-teal-200 ${
                  active
                    ? "border-[#075d5b] bg-[#075d5b] text-white shadow-md"
                    : "border-[#c9dfea] bg-white text-[#173b4c] hover:border-teal-500 hover:bg-teal-50"
                }`}
              >
                {filter.label}
              </button>
            )
          })}
        </motion.div>

        {/* LOCATION CARDS */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-5 lg:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filteredLocations.map((location, index) => (
              <motion.article
                key={location.id}
                layout
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 20 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  reduceMotion
                    ? undefined
                    : { opacity: 0, y: -10 }
                }
                transition={{
                  duration: reduceMotion ? 0 : 0.35,
                  delay: reduceMotion ? 0 : index * 0.035,
                }}
                whileHover={
                  reduceMotion ? undefined : { y: -4 }
                }
                className="group relative overflow-hidden rounded-2xl border border-[#d5e8f0] bg-white p-5 shadow-[0_5px_20px_rgba(12,61,80,0.07)] transition-shadow duration-300 hover:shadow-[0_14px_32px_rgba(12,61,80,0.13)] sm:p-6"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#075d5b] via-[#0c9b83] to-[#7ddfc7]" />

                {/* HOSPITAL HEADER */}
                <div className="flex items-start gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-sm transition-transform duration-300 group-hover:scale-105">
  <Image
    src={
      [
        "/image/nagarik-hospital.jpeg",
        "/image/transplant-center.png",
        "/image/sumeru-hospital.jpeg",
        "/image/kist-hospital.jpeg",
        "/image/motherland-hospital.jpeg",
        "/image/indra-wellness-clinic.jpeg",
        "/image/south-city-himal-hospital.jpeg",
      ][location.id - 1]
    }
    alt={`${location.title.en} logo`}
    width={100}
    height={100}
    className="h-full w-full object-contain"
  />
</div>

                  <div className="min-w-0 flex-1">
                    <span
                      className={`mb-2 inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wide ${
                        location.region === "birgunj"
                          ? "bg-green-100 text-green-900"
                          : "bg-[#dff3ef] text-[#07594f]"
                      }`}
                    >
                      <MapPin size={12} />
                      {location.region === "kathmandu"
                        ? labels.kathmandu
                        : labels.birgunj}
                    </span>

                    <h3 className="text-lg font-extrabold leading-snug text-[#102f40] sm:text-xl">
                      {location.title[locale]}
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      {location.subtitle[locale]}
                    </p>
                  </div>
                </div>

                {/* ADDRESS */}
                <div className="mt-5 flex items-start gap-3 border-t border-slate-100 pt-4">
                  <MapPin
                    size={19}
                    className="mt-0.5 shrink-0 text-[#087968]"
                  />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      {labels.address}
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#24495a]">
                      {location.address[locale]}
                    </p>
                  </div>
                </div>

                {/* CONSULTATION SCHEDULE */}
                <div
                  className={`mt-5 rounded-xl border p-4 ${
                    location.region === "birgunj"
                      ? "border-green-200 bg-green-50"
                      : "border-[#c9e5eb] bg-[#eff8fa]"
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <CalendarDays
                      size={20}
                      className="shrink-0 text-[#087968]"
                    />
                    <span className="text-sm font-bold text-[#163a4b]">
                      {location.days[locale]}
                    </span>
                  </div>

                  <div className="my-3 h-px bg-[#c8dfe2]" />

                  <div className="flex items-center gap-3">
                    <Clock3
                      size={20}
                      className="shrink-0 text-[#087968]"
                    />
                    <span className="text-sm font-extrabold text-[#102f40] sm:text-base">
                      {location.hours[locale]}
                    </span>
                  </div>

                  {location.region === "birgunj" && (
                    <p className="mt-3 inline-flex rounded-full bg-green-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-green-900">
                      {labels.monthly}
                    </p>
                  )}
                </div>

                {/* MAP BUTTON */}
                <a
                  href={location.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#075052] to-[#07966f] px-5 py-3.5 text-sm font-bold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-teal-200"
                >
                  <MapPin size={18} />
                  {labels.map}
                  <ExternalLink size={16} className="ml-1" />
                </a>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* SCHEDULE DISCLAIMER */}
        <motion.div
          {...reveal}
          className="mt-8 flex items-start gap-3 rounded-2xl border border-[#c9dfea] bg-white p-5 shadow-sm"
        >
          <Info
            size={21}
            className="mt-0.5 shrink-0 text-[#087968]"
          />
          <p className="text-sm leading-7 text-slate-600">
            {labels.note}
          </p>
        </motion.div>
      </div>
    </section>
  )
}