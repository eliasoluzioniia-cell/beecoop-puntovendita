"use client"

import { ExternalLink, Sprout, Handshake, Plus } from "lucide-react"
import { GalleryItem } from "@/lib/notion"

interface PartnerCard {
  name: string
  role: string
  description: string
  image: string
  url: string
  isCta?: boolean
}

const WHATSAPP_PARTNER_URL = `https://wa.me/393403965366?text=${encodeURIComponent(
  "Ciao Bee Coop! Vorrei candidare la mia azienda per diventare partner della vostra rete etica."
)}`

const FALLBACK_PARTNERS: PartnerCard[] = [
  {
    name: "Azienda Agricola F.lli Torrisi",
    role: "Partner per la raccolta",
    description: "Collaborazione attiva nei campi e nella filiera agricola siciliana.",
    image: "/assets/blog/raccolta-ulivo-rastrello.jpg",
    url: "https://www.beecoop.it/",
  },
  {
    name: "Tenute Balsamo",
    role: "Fornitore solidale",
    description: "Eccellenze della terra ennese unite ai valori dell'inclusione sociale.",
    image: "/assets/olio.jpg",
    url: "https://www.beecoop.it/",
  },
  {
    name: "Agricola Terre di Ramursura",
    role: "Alleato della biodiversità",
    description: "Custodi delle tradizioni contadine e della filiera corta a Km 0.",
    image: "/assets/arance-sanguinella.jpg",
    url: "https://www.beecoop.it/",
  },
]

const CTA_PARTNER: PartnerCard = {
  name: "Diventa Partner",
  role: "Unisciti alla Rete Etica",
  description: "Sei un produttore, un'azienda agricola o un artigiano siciliano? Entra nel nostro alveare.",
  image: "/assets/blog/gruppo-raccolta-olive.jpg",
  url: WHATSAPP_PARTNER_URL,
  isCta: true,
}

function getImageUrl(url: string | undefined) {
  if (!url) return "/assets/blog/gruppo-raccolta-olive.jpg"
  if (url.startsWith("data:") || url.endsWith(".svg") || url.startsWith("/assets/")) {
    return url
  }
  return `/_next/image?url=${encodeURIComponent(url)}&w=640&q=75`
}

export function PartnerHive({ partners }: { partners?: GalleryItem[] }) {
  const dynamicPartners: PartnerCard[] =
    partners && partners.length > 0
      ? partners.map((item) => ({
          name: item.description || item.title || "Partner Bee Coop",
          role: item.role || "Partner della Rete Etica",
          description: item.role || item.description || "Fornitore solidale della rete Bee Coop.",
          image: item.src,
          url: item.link || "https://www.beecoop.it/",
        }))
      : FALLBACK_PARTNERS

  const allCells: PartnerCard[] = [...dynamicPartners, CTA_PARTNER]

  return (
    <section
      id="partner"
      className="relative overflow-hidden bg-[#f5efe4] text-stone-800 py-20 md:py-28 px-4 sm:px-8 md:px-10 border-t border-amber-900/10"
    >
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes bee-hive-flight {
          0%   { left: -6%;  top: 42%; transform: rotate(8deg) scale(1); }
          18%  { left: 20%;  top: 26%; transform: rotate(-10deg) scale(1.06); }
          36%  { left: 44%;  top: 56%; transform: rotate(12deg) scale(0.98); }
          55%  { left: 68%;  top: 28%; transform: rotate(-8deg) scale(1.06); }
          74%  { left: 86%;  top: 52%; transform: rotate(10deg) scale(1); }
          92%  { left: 106%; top: 34%; transform: rotate(-6deg) scale(0.95); }
          100% { left: 108%; top: 34%; transform: rotate(-6deg) scale(0.95); }
        }
        @keyframes bee-wing-flutter {
          0%, 100% { transform: scaleY(1); }
          50%      { transform: scaleY(0.55); }
        }
        .animate-bee-flight {
          animation: bee-hive-flight 14s ease-in-out infinite;
        }
        .animate-bee-wings {
          animation: bee-wing-flutter 0.14s ease-in-out infinite;
          transform-origin: center;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-bee-flight, .animate-bee-wings {
            animation: none;
            display: none;
          }
        }
      `}} />

      <div className="mx-auto max-w-7xl relative">
        {/* Intestazione */}
        <div className="flex flex-col items-center text-center mb-14">
          <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-amber-800">
            <span className="h-px w-8 bg-amber-600" />
            <span>La Rete Etica</span>
            <span className="h-px w-8 bg-amber-600" />
          </div>
          <h2 className="mt-4 font-serif text-3xl sm:text-5xl font-light text-stone-900">
            L&apos;Alveare della Rete
          </h2>
          <p className="mt-4 max-w-2xl text-sm sm:text-base text-stone-600 leading-relaxed">
            Nessun sogno cresce da solo. Aziende agricole, artigiani e produttori siciliani che
            camminano al fianco di Bee Coop per costruire lavoro vero e filiera trasparente.
          </p>
        </div>

        {/* Area Alveare con Ape che vola da un fornitore all'altro */}
        <div className="relative">
          {/* Ape grande e realistica che ronza sopra l'alveare */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute z-30 animate-bee-flight"
          >
            <div className="relative flex items-center">
              {/* Scia dorata di polline */}
              <div className="h-1.5 w-16 -mr-3 rounded-full bg-gradient-to-r from-transparent via-amber-400/55 to-amber-500/85 blur-[1.5px]" />
              {/* Ape realistica SVG grande */}
              <svg
                width="74"
                height="62"
                viewBox="0 0 96 80"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="drop-shadow-[0_8px_14px_rgba(69,26,3,0.45)]"
              >
                <defs>
                  <radialGradient id="beeAbdomen" cx="45%" cy="35%" r="65%">
                    <stop offset="0%" stopColor="#fde047" />
                    <stop offset="55%" stopColor="#f59e0b" />
                    <stop offset="100%" stopColor="#b45309" />
                  </radialGradient>
                  <radialGradient id="beeThorax" cx="40%" cy="35%" r="65%">
                    <stop offset="0%" stopColor="#d97706" />
                    <stop offset="70%" stopColor="#78350f" />
                    <stop offset="100%" stopColor="#451a03" />
                  </radialGradient>
                  <linearGradient id="beeWing" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.92" />
                    <stop offset="60%" stopColor="#fef3c7" stopOpacity="0.65" />
                    <stop offset="100%" stopColor="#fde68a" stopOpacity="0.35" />
                  </linearGradient>
                </defs>

                {/* Ali traslucide con venature */}
                <g className="animate-bee-wings">
                  <path
                    d="M46 34 C34 10, 16 6, 14 18 C12 28, 30 34, 46 34 Z"
                    fill="url(#beeWing)"
                    stroke="#d97706"
                    strokeOpacity="0.55"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M52 33 C46 8, 28 2, 24 14 C21 24, 38 32, 52 33 Z"
                    fill="url(#beeWing)"
                    stroke="#b45309"
                    strokeOpacity="0.6"
                    strokeWidth="1.3"
                  />
                  <path d="M24 16 C32 20, 40 26, 48 32" stroke="#d97706" strokeOpacity="0.4" strokeWidth="0.9" />
                  <path d="M28 11 C36 17, 43 24, 50 31" stroke="#d97706" strokeOpacity="0.35" strokeWidth="0.9" />
                </g>

                {/* Zampette */}
                <path d="M44 52 L39 62 L35 64" stroke="#292524" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M52 54 L50 64 L47 67" stroke="#292524" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M60 52 L63 62 L66 64" stroke="#292524" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

                {/* Pungiglione */}
                <path d="M18 45 L10 47 L18 49 Z" fill="#292524" />

                {/* Addome a strisce realistiche */}
                <ellipse cx="36" cy="45" rx="19" ry="13" fill="url(#beeAbdomen)" stroke="#451a03" strokeWidth="1.6" />
                <path d="M26 34 C23 41, 23 49, 26 56" stroke="#1c1917" strokeWidth="4.5" strokeLinecap="round" />
                <path d="M35 32.5 C32 41, 32 49, 35 57.5" stroke="#1c1917" strokeWidth="5" strokeLinecap="round" />
                <path d="M44 33.5 C42 41, 42 49, 44 56.5" stroke="#1c1917" strokeWidth="4.5" strokeLinecap="round" />

                {/* Torace peloso */}
                <ellipse cx="56" cy="43" rx="12" ry="11" fill="url(#beeThorax)" stroke="#292524" strokeWidth="1.5" />
                <path d="M50 34 C54 32, 60 32, 64 35" stroke="#fbbf24" strokeOpacity="0.65" strokeWidth="2" strokeLinecap="round" />

                {/* Testa e occhio composto */}
                <circle cx="69" cy="42" r="8.5" fill="#292524" />
                <ellipse cx="72" cy="41" rx="3.2" ry="4.8" fill="#1c1917" stroke="#57534e" strokeWidth="0.8" />
                <circle cx="73" cy="39.5" r="1.1" fill="#ffffff" fillOpacity="0.7" />

                {/* Antenne */}
                <path d="M74 35 C78 27, 84 25, 88 27" stroke="#292524" strokeWidth="1.8" strokeLinecap="round" />
                <path d="M76 38 C81 32, 87 31, 91 34" stroke="#292524" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </div>
          </div>

          {/* Mosaico Esagonale che si ridimensiona automaticamente in base al numero dei partner */}
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-3 lg:gap-4">
            {allCells.map((partner, idx) => (
              <div
                key={`${partner.name}-${idx}`}
                className="group flex flex-col items-center w-full max-w-[310px] sm:w-[300px] lg:w-[295px] xl:w-[305px]"
              >
                {/* Contenitore Bordo Esagonale Ambra/Miele */}
                <a
                  href={partner.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative block w-72 h-[320px] sm:w-[300px] sm:h-[336px] p-[4px] transition-all duration-300 group-hover:scale-[1.03] drop-shadow-md group-hover:drop-shadow-[0_14px_30px_rgba(217,119,6,0.38)]"
                  style={{
                    clipPath:
                      "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                    background: partner.isCta
                      ? "linear-gradient(135deg, #f59e0b 0%, #b45309 50%, #fbbf24 100%)"
                      : "linear-gradient(135deg, #fbbf24 0%, #d97706 50%, #f59e0b 100%)",
                  }}
                >
                  {/* Interno Esagono */}
                  <div
                    className="relative h-full w-full overflow-hidden bg-stone-900"
                    style={{
                      clipPath:
                        "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                    }}
                  >
                    <img
                      src={getImageUrl(partner.image)}
                      alt={partner.name}
                      loading="lazy"
                      className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-110 ${
                        partner.isCta ? "brightness-50 group-hover:brightness-40" : ""
                      }`}
                      onError={(e) => {
                        const img = e.target as HTMLImageElement
                        if (partner.image && img.src !== partner.image) {
                          img.src = partner.image
                        }
                      }}
                    />

                    {/* Cella speciale "Diventa Partner" */}
                    {partner.isCta ? (
                      <div className="absolute inset-0 flex flex-col items-center justify-center bg-amber-950/55 px-8 text-center">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-amber-300/70 bg-amber-500/25 text-amber-300 mb-3 transition-transform duration-300 group-hover:scale-110">
                          <Plus className="h-6 w-6" />
                        </div>
                        <h3 className="font-serif text-2xl font-semibold text-amber-50 leading-tight">
                          Diventa Partner
                        </h3>
                        <p className="mt-2 text-xs font-medium text-amber-200/95 leading-relaxed">
                          Unisciti alla rete etica di Bee Coop
                        </p>
                        <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-amber-500 px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-stone-950 shadow">
                          <Handshake className="h-3.5 w-3.5" />
                          Scrivici ora
                        </span>
                      </div>
                    ) : (
                      <>
                        {/* Overlay Desktop (hover) */}
                        <div className="hidden md:flex absolute inset-0 flex-col items-center justify-center bg-stone-950/75 px-8 text-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                          <Sprout className="h-6 w-6 text-amber-400 mb-2" />
                          <h3 className="font-serif text-xl font-semibold text-amber-50 leading-snug">
                            {partner.name}
                          </h3>
                          <p className="mt-1.5 text-xs font-medium text-amber-300">
                            {partner.role}
                          </p>
                          <span className="mt-3 inline-flex items-center gap-1 rounded-full border border-amber-300/45 px-3.5 py-1 text-[10px] uppercase tracking-wider text-amber-100">
                            Scopri <ExternalLink className="h-3 w-3" />
                          </span>
                        </div>

                        {/* Badge nome leggibile */}
                        <div className="hidden md:flex absolute inset-x-6 bottom-11 justify-center transition-opacity duration-300 group-hover:opacity-0">
                          <span className="rounded-full bg-stone-950/80 px-4 py-1.5 text-xs font-medium text-amber-100 backdrop-blur-sm text-center leading-tight shadow">
                            {partner.name}
                          </span>
                        </div>
                      </>
                    )}
                  </div>
                </a>

                {/* Info sempre visibili su smartphone sotto l'esagono */}
                <div className="mt-4 text-center md:hidden px-2">
                  <h3 className="font-serif text-xl font-semibold text-stone-900">
                    {partner.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-amber-800">
                    {partner.role}
                  </p>
                  <p className="mt-1.5 text-sm text-stone-600 leading-relaxed">
                    {partner.description}
                  </p>
                  <a
                    href={partner.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-amber-800 underline underline-offset-4"
                  >
                    {partner.isCta ? "Candidati su WhatsApp" : "Visita il partner"}{" "}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
