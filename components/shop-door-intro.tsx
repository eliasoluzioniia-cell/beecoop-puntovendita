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
      window.dispatchEvent(new CustomEvent("beecoop:intro-closed"))
      return
    }

    // Mostra la porta solo alla prima visita della sessione
    const alreadyOpened = sessionStorage.getItem(SESSION_KEY)
    if (!alreadyOpened) {
      setVisible(true)
      document.body.style.overflow = "hidden"
    } else {
      window.dispatchEvent(new CustomEvent("beecoop:intro-closed"))
    }

    const handleReopen = () => {
      setOpening(false)
      setVisible(true)
      document.body.style.overflow = "hidden"
    }

    window.addEventListener("beecoop:open-intro", handleReopen)

    return () => {
      window.removeEventListener("beecoop:open-intro", handleReopen)
      document.body.style.overflow = ""
    }
  }, [])

  const openDoor = (scrollToShop = false) => {
    if (opening) return
    setOpening(true)
    sessionStorage.setItem(SESSION_KEY, "1")
    document.body.style.overflow = ""
    // Avvia subito il video hero dietro mentre la porta sfuma
    window.dispatchEvent(new CustomEvent("beecoop:intro-closed"))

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
      className={`fixed inset-0 z-[200] flex items-center justify-center overflow-hidden bg-stone-950 transition-opacity duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        opening ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Benvenuto nella Bottega Bee Coop"
    >
      {/* Video Animazione Vetrina Magica Bee Coop (/assets/bee coop.mp4) */}
      <div
        className={`absolute inset-0 overflow-hidden transition-transform duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          opening ? "scale-[1.25]" : "scale-100"
        }`}
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="h-full w-full object-cover scale-[1.35] will-change-transform"
        >
          <source src="/assets/bee%20coop.mp4" type="video/mp4" />
        </video>

        {/* Leggero velo scuro caldo per massima leggibilità */}
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950/60 via-stone-950/35 to-stone-950/75 pointer-events-none" />
      </div>

      {/* Contenuto Centrale */}
      <div
        className={`relative z-10 flex flex-col items-center justify-center px-6 text-center max-w-xl transition-all duration-500 ${
          opening ? "opacity-0 scale-105" : "opacity-100 scale-100"
        }`}
      >
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-200/35 bg-stone-950/55 px-4 py-1.5 text-[11px] uppercase tracking-[0.3em] text-amber-200 backdrop-blur-sm">
          <Sparkles className="h-3.5 w-3.5 text-amber-400" />
          <span>Bottega Solidale · Enna</span>
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-light text-amber-50 tracking-tight drop-shadow-[0_4px_16px_rgba(0,0,0,0.7)]">
          BEE <span className="text-amber-400 font-normal">COOP</span>
        </h1>

        <p className="mt-5 font-serif italic text-xl sm:text-2xl text-amber-100 leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)]">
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
          className="mt-10 text-xs uppercase tracking-[0.22em] text-amber-100/85 underline decoration-amber-300/50 underline-offset-4 transition-colors hover:text-amber-200 drop-shadow cursor-pointer"
        >
          Salta e vai allo shop
        </button>
      </div>
    </div>
  )
}
