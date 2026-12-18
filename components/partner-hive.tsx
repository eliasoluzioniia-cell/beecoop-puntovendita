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
          {/* Ape animata che passa sopra l'alveare */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute z-30 animate-bee-flight"
          >
            <div className="relative flex items-center">
              {/* Scia dorata */}
              <div className="h-1 w-10 -mr-2 rounded-full bg-gradient-to-r from-transparent via-amber-400/50 to-amber-500/80 blur-[1px]" />
              {/* Ape SVG */}
              <svg
                width="38"
                height="32"
                viewBox="0 0 38 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="drop-shadow-[0_4px_8px_rgba(180,83,9,0.45)]"
              >
                {/* Ali */}
                <g className="animate-bee-wings">
                  <ellipse cx="17" cy="9" rx="6" ry="4" fill="#fef3c7" fillOpacity="0.9" stroke="#f59e0b" strokeWidth="1" />
                  <ellipse cx="22" cy="10" rx="5" ry="3.5" fill="#fffbeb" fillOpacity="0.85" stroke="#f59e0b" strokeWidth="1" />
                </g>
                {/* Corpo */}
                <ellipse cx="19" cy="18" rx="10" ry="6.5" fill="#f59e0b" stroke="#451a03" strokeWidth="1.5" />
                {/* Strisce */}
                <path d="M15 12.2V23.8M20 11.6V24.4M24.5 13V23" stroke="#292524" strokeWidth="2.4" strokeLinecap="round" />
                {/* Occhio e antenna */}
                <circle cx="26.5" cy="16.5" r="1.2" fill="#292524" />
                <path d="M27.5 13.5C29 11 31 10.5 32 11.5" stroke="#451a03" strokeWidth="1.3" strokeLinecap="round" />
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
