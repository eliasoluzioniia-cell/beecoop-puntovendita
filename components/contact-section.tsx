"use client"

import { ArrowUpRight, Globe, Heart, MessageCircle, Sparkles, MapPin } from "lucide-react"

const WHATSAPP_NUMBER = "393403965366"
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Ciao Bee Coop! Vorrei informazioni sui vostri prodotti o sul ritiro in bottega a Enna."
)}`

export function ContactSection() {
  const currentYear = new Date().getFullYear()

  return (
    <footer
      id="contact"
      className="relative border-t border-amber-900/15 bg-[#241911] px-6 py-20 text-amber-50 md:px-14 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center gap-3 text-xs uppercase tracking-[0.35em] text-amber-300/80">
          <span className="h-px w-8 bg-amber-500" />
          Contatti &amp; Bottega
        </div>

        <div className="mt-8 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-balance font-serif text-4xl font-light leading-[1.05] tracking-tight md:text-6xl">
              Uniti nella
              <br />
              follia sociale <span className="italic text-amber-400">positiva.</span>
            </h2>
          </div>

          <div className="flex flex-col items-start md:items-end gap-4">
            <a
              href="mailto:info@beecoop.it"
              className="group inline-flex items-center gap-3 text-lg tracking-tight transition-all hover:text-amber-300 md:text-2xl"
            >
              <span className="font-serif italic text-amber-100 group-hover:text-amber-300">
                info@beecoop.it
              </span>
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-amber-200/25 bg-amber-50/5 transition-transform duration-300 group-hover:rotate-45 group-hover:border-amber-400 group-hover:bg-amber-500 group-hover:text-stone-950">
                <ArrowUpRight className="h-4 w-4" />
              </div>
            </a>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-emerald-600 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white shadow-lg transition-all hover:bg-emerald-500 hover:scale-[1.02]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Business · 340 3965366</span>
            </a>
          </div>
        </div>

        {/* Links row */}
        <div className="mt-16 grid grid-cols-1 gap-10 border-t border-amber-100/10 pt-10 text-sm sm:grid-cols-2 md:grid-cols-4">
          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-amber-300/70 flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" /> Sede Bottega
            </div>
            <p className="mt-4 leading-relaxed text-amber-100/80">
              Via Roma (Bassa)
              <br />
              Enna, Sicilia, Italia
            </p>
          </div>

          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-amber-300/70">Social &amp; Link</div>
            <ul className="mt-4 space-y-3 text-amber-100/80">
              <li>
                <a
                  href="https://www.beecoop.it/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 transition-all hover:text-amber-300"
                >
                  <Globe className="h-4 w-4" /> Sito Ufficiale
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 transition-all hover:text-emerald-400"
                >
                  <MessageCircle className="h-4 w-4" /> Ordini su WhatsApp
                </a>
              </li>
              <li>
                <a
                  href="https://elia-soluzioni-ia.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 transition-all hover:text-amber-300"
                >
                  <Sparkles className="h-4 w-4" /> ELIA Soluzioni IA
                </a>
              </li>
            </ul>
          </div>

          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-amber-300/70">La Nostra Visione</div>
            <p className="mt-4 leading-relaxed text-amber-100/80">
              Cooperativa sociale di tipo B per l&apos;indipendenza economica e la dignità del lavoro delle persone fragili.
            </p>
          </div>

          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-amber-300/70">Sostienici</div>
            <p className="mt-4 leading-relaxed text-amber-100/80">
              Acquista i nostri prodotti, parla del progetto e aiutaci ad accendere una vetrina di speranza nel cuore di Enna.
            </p>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 text-xs uppercase tracking-[0.2em] text-amber-100/60 md:flex-row md:items-center md:justify-between border-t border-amber-100/10 pt-8">
          <span className="flex items-center gap-1.5">
            © {currentYear} Bee Coop · Made with love{" "}
            <Heart className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" /> by ELIA Team
          </span>
          <span>Aprire una vetrina dove troppe se ne sono spente.</span>
        </div>
      </div>
    </footer>
  )
}
