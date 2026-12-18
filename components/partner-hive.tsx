"use client"

import { ExternalLink, Sprout } from "lucide-react"

interface Partner {
  name: string
  role: string
  description: string
  image: string
  url: string
}

const PARTNERS: Partner[] = [
  {
    name: "Azienda Agricola F.lli Torrisi",
    role: "Partner per la raccolta",
    description: "Collaborazione attiva nei campi e nella filiera agricola siciliana.",
    image: "/assets/blog/ulivi-partner.jpg",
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

export function PartnerHive() {
  return (
    <section
      id="partner"
      className="relative bg-[#f5efe4] text-stone-800 py-20 md:py-28 px-6 md:px-14 border-t border-amber-900/10"
    >
      <div className="mx-auto max-w-6xl">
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

        {/* Mosaico Esagonale a forma di Alveare */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-10 md:gap-6 lg:gap-10">
          {PARTNERS.map((partner, idx) => (
            <div
              key={partner.name}
              className={`group flex flex-col items-center w-full max-w-[300px] ${
                idx === 1 ? "md:translate-y-12" : ""
              }`}
            >
              {/* Contenitore Bordo Esagonale Ambra/Miele */}
              <a
                href={partner.url}
                target="_blank"
                rel="noopener noreferrer"
                className="relative block w-64 h-72 sm:w-68 sm:h-76 p-[3px] transition-all duration-300 group-hover:scale-[1.04] drop-shadow-md group-hover:drop-shadow-[0_12px_28px_rgba(217,119,6,0.35)]"
                style={{
                  clipPath:
                    "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                  background:
                    "linear-gradient(135deg, #f59e0b 0%, #d97706 50%, #fbbf24 100%)",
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
                    src={partner.image}
                    alt={partner.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    onError={(e) => {
                      ;(e.target as HTMLImageElement).src =
                        "/assets/blog/gruppo-raccolta-olive.jpg"
                    }}
                  />

                  {/* Overlay Desktop (visibile su hover) */}
                  <div className="hidden md:flex absolute inset-0 flex-col items-center justify-center bg-stone-950/75 px-6 text-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <Sprout className="h-6 w-6 text-amber-400 mb-2" />
                    <h3 className="font-serif text-lg font-semibold text-amber-50 leading-snug">
                      {partner.name}
                    </h3>
                    <p className="mt-1.5 text-xs font-medium text-amber-300">
                      {partner.role}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1 rounded-full border border-amber-300/40 px-3 py-1 text-[10px] uppercase tracking-wider text-amber-100">
                      Scopri <ExternalLink className="h-3 w-3" />
                    </span>
                  </div>

                  {/* Leggero badge in basso su desktop quando non in hover */}
                  <div className="hidden md:flex absolute inset-x-0 bottom-4 justify-center transition-opacity duration-300 group-hover:opacity-0">
                    <span className="rounded-full bg-stone-950/75 px-3.5 py-1 text-[11px] font-medium text-amber-100 backdrop-blur-sm">
                      {partner.name}
                    </span>
                  </div>
                </div>
              </a>

              {/* Info sempre visibili su smartphone sotto l'esagono */}
              <div className="mt-4 text-center md:hidden">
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
                  Visita il partner <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
