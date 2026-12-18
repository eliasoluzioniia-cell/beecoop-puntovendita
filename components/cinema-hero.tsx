"use client"

import { useState, useEffect } from "react"
import { ArrowDown, ShoppingBag, HeartHandshake } from "lucide-react"

export function CinemaHero() {
  const [useStaticCover, setUseStaticCover] = useState(false)
  const [canLoadVideo, setCanLoadVideo] = useState(false)

  useEffect(() => {
    if (typeof window === "undefined") return
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection
    const isSlowConnection =
      Boolean(connection?.saveData) ||
      connection?.effectiveType === "slow-2g" ||
      connection?.effectiveType === "2g"

    if (prefersReducedMotion || isSlowConnection) {
      setUseStaticCover(true)
      return
    }

    // Se l'intro è già stata aperta in questa sessione, carica subito il video hero
    if (sessionStorage.getItem("beecoop_shop_door_opened")) {
      setCanLoadVideo(true)
      return
    }

    // Altrimenti attendi che la porta d'ingresso si chiuda, così tutta la banda va alla Intro
    const handleIntroClosed = () => setCanLoadVideo(true)
    window.addEventListener("beecoop:intro-closed", handleIntroClosed)
    return () => window.removeEventListener("beecoop:intro-closed", handleIntroClosed)
  }, [])

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section
      id="hero"
      className="relative flex min-h-[92vh] sm:min-h-screen w-full items-center justify-center overflow-hidden bg-stone-900 text-amber-50"
    >
      {/* Sfondo Video o Copertina Statica */}
      <div className="absolute inset-0 z-0">
        {useStaticCover || !canLoadVideo ? (
          <img
            src="/assets/blog/gruppo-raccolta-olive.jpg"
            alt="I soci della cooperativa Bee Coop a Borgo Cascino"
            className="h-full w-full object-cover brightness-110"
          />
        ) : (
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/assets/blog/gruppo-raccolta-olive.jpg"
            onError={() => setUseStaticCover(true)}
            className="h-full w-full object-cover brightness-110"
          >
            <source src="/video/hero-beecoop.mp4" type="video/mp4" />
          </video>
        )}

        {/* Leggero velo scuro caldo per massima leggibilità */}
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950/40 via-stone-950/20 to-stone-950/50" />
      </div>

      {/* Contenuto in Sovrimpressione */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 py-28 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/35 bg-stone-950/45 px-4 py-1.5 text-[11px] uppercase tracking-[0.3em] text-amber-200 backdrop-blur-sm">
          Cooperativa Sociale di Tipo B · Enna
        </span>

        <h1 className="mt-6 font-serif text-4xl sm:text-6xl md:text-7xl font-light leading-[1.08] tracking-tight text-amber-50 drop-shadow-[0_4px_20px_rgba(0,0,0,0.55)]">
          La follia che si fa realtà
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-pretty text-base sm:text-lg md:text-xl leading-relaxed text-amber-50/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
          Aprire una vetrina dove troppe se ne sono spente. Prodotti siciliani autentici,
          coltivati e creati dal <strong className="font-semibold text-amber-300">75% di soci con disabilità</strong>.
        </p>

        {/* Due Pulsanti */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => scrollToSection("prodotti")}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-amber-500 px-8 py-4 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-stone-950 shadow-[0_8px_28px_rgba(245,158,11,0.4)] transition-all duration-300 hover:bg-amber-400 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Scopri i prodotti</span>
          </button>

          <button
            type="button"
            onClick={() => scrollToSection("bee-box")}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full border border-amber-100/40 bg-stone-950/40 px-8 py-4 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-amber-50 backdrop-blur-md transition-all duration-300 hover:border-amber-300 hover:bg-stone-900/60 cursor-pointer"
          >
            <HeartHandshake className="h-4 w-4 text-amber-300" />
            <span>La nostra storia</span>
          </button>
        </div>
      </div>

      {/* Indicatore di scorrimento */}
      <button
        type="button"
        onClick={() => scrollToSection("bee-box")}
        aria-label="Scorri alla sezione Bee Box"
        className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center gap-1 text-amber-100/70 hover:text-amber-300 transition-colors cursor-pointer"
      >
        <span className="text-[10px] uppercase tracking-[0.28em]">Scopri</span>
        <ArrowDown className="h-4 w-4 animate-bounce" />
      </button>
    </section>
  )
}
