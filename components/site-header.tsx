"use client"

import { MessageCircle, Sparkles } from "lucide-react"

const WHATSAPP_URL = `https://wa.me/393403965366?text=${encodeURIComponent(
  "Ciao Bee Coop! Vorrei informazioni sui vostri prodotti."
)}`

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-amber-200/15 bg-stone-950/65 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-3.5 text-amber-50 sm:px-6 md:px-10 md:py-4">
        {/* Brand Logo */}
        <a
          href="/#hero"
          className="flex shrink-0 items-center gap-1 text-lg font-black tracking-wider text-amber-50 transition-opacity hover:opacity-85 sm:text-xl md:text-2xl"
        >
          <span className="font-serif">BEE</span>
          <span className="text-amber-400 font-serif">COOP</span>
        </a>

        {/* Navigation */}
        <nav className="flex items-center gap-2.5 text-[10px] sm:gap-5 md:gap-8 sm:text-[11px] md:text-xs uppercase tracking-[0.16em] sm:tracking-[0.2em] text-amber-50/90 whitespace-nowrap">
          <a href="/#bee-box" className="hidden sm:inline transition-colors hover:text-amber-300">
            Bee Box
          </a>
          <a href="/#prodotti" className="font-semibold text-amber-300 transition-colors hover:text-amber-200">
            Shop
          </a>
          <a href="/#partner" className="hidden md:inline transition-colors hover:text-amber-300">
            Partner
          </a>
          <a href="/#blog" className="transition-colors hover:text-amber-300">
            Diario
          </a>
          <a href="/#contact" className="hidden sm:inline transition-colors hover:text-amber-300">
            Contatti
          </a>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent("beecoop:open-intro"))}
            className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/35 bg-amber-500/15 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-amber-200 transition-all hover:bg-amber-500/30 hover:text-amber-50 cursor-pointer"
            title="Torna alla porta d'ingresso animata"
          >
            <Sparkles className="h-3 w-3 text-amber-300" />
            <span>Intro</span>
          </button>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-white transition-all hover:bg-emerald-500"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>
        </nav>
      </div>
    </header>
  )
}
