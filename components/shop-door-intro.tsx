"use client"

import { useState, useEffect } from "react"
import { Sparkles, ArrowRight } from "lucide-react"

const SESSION_KEY = "beecoop_shop_door_opened"

export function ShopDoorIntro() {
  const [visible, setVisible] = useState(false)
  const [opening, setOpening] = useState(false)

  useEffect(() => {
    if (typeof window === "undefined") return

    // Disattiva automaticamente per chi ha impostato la riduzione delle animazioni
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReducedMotion) {
      sessionStorage.setItem(SESSION_KEY, "1")
      return
    }

    // Mostra la porta solo alla prima visita della sessione
    const alreadyOpened = sessionStorage.getItem(SESSION_KEY)
    if (!alreadyOpened) {
      setVisible(true)
      document.body.style.overflow = "hidden"
    }

    return () => {
      document.body.style.overflow = ""
    }
  }, [])

  const openDoor = (scrollToShop = false) => {
    if (opening) return
    setOpening(true)
    sessionStorage.setItem(SESSION_KEY, "1")
    document.body.style.overflow = ""

    setTimeout(() => {
      setVisible(false)
      if (scrollToShop) {
        const shopEl = document.getElementById("prodotti") || document.getElementById("shop")
        if (shopEl) {
          shopEl.scrollIntoView({ behavior: "smooth" })
        }
      }
    }, 850)
  }

  if (!visible) return null

  return (
    <div
      className={`fixed inset-0 z-[200] flex items-center justify-center overflow-hidden transition-opacity duration-300 ${
        opening ? "pointer-events-none" : ""
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Benvenuto nella Bottega Bee Coop"
    >
      {/* Anta Sinistra */}
      <div
        className={`absolute inset-y-0 left-0 w-1/2 origin-left transition-transform duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          opening ? "-translate-x-full" : "translate-x-0"
        }`}
        style={{
          background:
            "linear-gradient(135deg, #5c3a21 0%, #7a4e2d 35%, #663f22 70%, #4b2d17 100%)",
          boxShadow: "inset -6px 0 24px rgba(0,0,0,0.45)",
        }}
      >
        {/* Cornice interna decorativa in legno e miele */}
        <div className="absolute inset-5 sm:inset-10 border border-amber-200/25 rounded-sm pointer-events-none">
          <div className="absolute inset-3 border border-amber-100/10 rounded-sm" />
        </div>
        {/* Maniglia sinistra */}
        <div className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 h-16 w-2 rounded-full bg-gradient-to-b from-amber-300 via-amber-500 to-amber-700 shadow-lg opacity-80" />
      </div>

      {/* Anta Destra */}
      <div
        className={`absolute inset-y-0 right-0 w-1/2 origin-right transition-transform duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          opening ? "translate-x-full" : "translate-x-0"
        }`}
        style={{
          background:
            "linear-gradient(225deg, #5c3a21 0%, #7a4e2d 35%, #663f22 70%, #4b2d17 100%)",
          boxShadow: "inset 6px 0 24px rgba(0,0,0,0.45)",
        }}
      >
        {/* Cornice interna decorativa */}
        <div className="absolute inset-5 sm:inset-10 border border-amber-200/25 rounded-sm pointer-events-none">
          <div className="absolute inset-3 border border-amber-100/10 rounded-sm" />
        </div>
        {/* Maniglia destra */}
        <div className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 h-16 w-2 rounded-full bg-gradient-to-b from-amber-300 via-amber-500 to-amber-700 shadow-lg opacity-80" />
      </div>

      {/* Linea centrale di giunzione */}
      <div
        className={`absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 bg-amber-950/70 transition-opacity duration-300 ${
          opening ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* Contenuto Centrale sopra le ante */}
      <div
        className={`relative z-10 flex flex-col items-center justify-center px-6 text-center max-w-xl transition-all duration-500 ${
          opening ? "opacity-0 scale-95" : "opacity-100 scale-100"
        }`}
      >
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-200/30 bg-amber-950/50 px-4 py-1.5 text-[11px] uppercase tracking-[0.3em] text-amber-200 backdrop-blur-sm">
          <Sparkles className="h-3.5 w-3.5 text-amber-400" />
          <span>Bottega Solidale · Enna</span>
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-light text-amber-50 tracking-tight drop-shadow-md">
          BEE <span className="text-amber-400 font-normal">COOP</span>
        </h1>

        <p className="mt-5 font-serif italic text-xl sm:text-2xl text-amber-100/95 leading-relaxed drop-shadow">
          &ldquo;Il nostro sogno prende forma anche grazie a te.&rdquo;
        </p>

        {/* Pulsante centrale luminoso */}
        <button
          type="button"
          onClick={() => openDoor(false)}
          className="group relative mt-10 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-amber-400 px-9 py-4 text-sm sm:text-base font-semibold uppercase tracking-[0.2em] text-stone-950 shadow-[0_0_30px_rgba(245,158,11,0.55)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_45px_rgba(245,158,11,0.8)] active:scale-95 cursor-pointer"
        >
          <span className="absolute -inset-1 rounded-full bg-amber-400/35 blur-md animate-pulse pointer-events-none" />
          <span className="relative">Entra nel sogno</span>
          <ArrowRight className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </button>

        {/* Link discreto in basso */}
        <button
          type="button"
          onClick={() => openDoor(true)}
          className="mt-10 text-xs uppercase tracking-[0.22em] text-amber-100/75 underline decoration-amber-300/40 underline-offset-4 transition-colors hover:text-amber-200 cursor-pointer"
        >
          Salta e vai allo shop
        </button>
      </div>
    </div>
  )
}
