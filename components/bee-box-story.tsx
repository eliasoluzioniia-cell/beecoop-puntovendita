"use client"

import { useEffect, useRef, useState } from "react"
import { Heart, Leaf, Droplets, Sparkles } from "lucide-react"

export function BeeBoxStory() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [progress, setProgress] = useState(0)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    if (typeof window === "undefined") return
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (mq.matches) {
      setReducedMotion(true)
      setProgress(0.85)
      return
    }

    const handleScroll = () => {
      if (!sectionRef.current) return
      const rect = sectionRef.current.getBoundingClientRect()
      const viewportH = window.innerHeight
      // Calcola il progresso da 0 (sezione entra dal basso) a 1 (sezione quasi completata)
      const totalTravel = rect.height - viewportH * 0.25
      const scrolled = viewportH * 0.65 - rect.top
      const raw = totalTravel > 0 ? scrolled / totalTravel : 0
      setProgress(Math.max(0, Math.min(1, raw)))
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    window.addEventListener("resize", handleScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("resize", handleScroll)
    }
  }, [])

  // Fasi dell'animazione (0..1)
  // 0.00 - 0.22: apertura lembi
  // 0.22 - 0.45: scende Olio EVO
  // 0.40 - 0.62: scende Rametto di Ulivo / Erbe
  // 0.58 - 0.78: scende Artigianato
  // 0.72 - 0.88: scende il Cuore color ambra/miele
  // 0.88 - 1.00: chiusura lembi
  const isClosing = !reducedMotion && progress > 0.88
  const lidOpenAmount = reducedMotion
    ? 1
    : isClosing
      ? Math.max(0, 1 - (progress - 0.88) / 0.12)
      : Math.min(1, progress / 0.22)

  const itemDrop = (start: number, end: number) => {
    if (reducedMotion) return 1
    return Math.max(0, Math.min(1, (progress - start) / (end - start)))
  }

  const oilP = itemDrop(0.2, 0.42)
  const herbP = itemDrop(0.38, 0.58)
  const craftP = itemDrop(0.54, 0.74)
  const heartP = itemDrop(0.7, 0.86)

  const currentStepLabel =
    progress < 0.22
      ? "La Bee Box si apre..."
      : progress < 0.42
        ? "1. Olio Extravergine di Borgo Cascino"
        : progress < 0.58
          ? "2. Erbe aromatiche e ulivo siciliano"
          : progress < 0.74
            ? "3. Artigianato creato a mano dai soci"
            : progress < 0.88
              ? "4. Il cuore caldo della nostra comunità"
              : "Pronta per portare autonomia a casa tua"

  return (
    <section
      id="bee-box"
      ref={sectionRef}
      className="relative bg-[#faf6ef] text-stone-800 py-20 md:py-28 px-6 md:px-14 border-b border-amber-900/10"
    >
      <div className="mx-auto max-w-7xl">
        {/* Layout Narrativo + Scatola Animata */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Colonna Animazione Bee Box */}
          <div className="relative flex flex-col items-center justify-center rounded-3xl border border-amber-800/15 bg-gradient-to-b from-[#f4ead8] to-[#efe0c6] p-8 sm:p-12 shadow-inner overflow-hidden min-h-[420px]">
            {/* Bagliore caldo quando la scatola si chiude */}
            <div
              className="pointer-events-none absolute inset-0 transition-opacity duration-500"
              style={{
                opacity: heartP * 0.45,
                background:
                  "radial-gradient(circle at 50% 60%, rgba(245, 158, 11, 0.35), transparent 65%)",
              }}
            />

            {/* Elementi che scendono dall'alto */}
            <div className="relative z-10 h-40 w-full max-w-xs flex items-end justify-center gap-4 mb-2">
              {/* 1. Bottiglia Olio EVO */}
              <div
                className="flex flex-col items-center transition-transform duration-150"
                style={{
                  opacity: oilP,
                  transform: `translateY(${(1 - oilP) * -70 + (isClosing ? 34 : 0)}px) scale(${0.85 + oilP * 0.15})`,
                }}
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#556b2f] text-amber-100 shadow-md border border-amber-200/40">
                  <Droplets className="h-7 w-7 text-amber-300" />
                </div>
                <span className="mt-1.5 text-[10px] font-semibold uppercase tracking-wider text-stone-700">
                  Olio EVO
                </span>
              </div>

              {/* 2. Rametto di Ulivo / Erbe Aromatiche */}
              <div
                className="flex flex-col items-center transition-transform duration-150"
                style={{
                  opacity: herbP,
                  transform: `translateY(${(1 - herbP) * -80 + (isClosing ? 34 : 0)}px) scale(${0.85 + herbP * 0.15})`,
                }}
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#6b7f3a] text-white shadow-md border border-amber-200/40">
                  <Leaf className="h-7 w-7 text-lime-100" />
                </div>
                <span className="mt-1.5 text-[10px] font-semibold uppercase tracking-wider text-stone-700">
                  Erbe &amp; Ulivo
                </span>
              </div>

              {/* 3. Artigianato */}
              <div
                className="flex flex-col items-center transition-transform duration-150"
                style={{
                  opacity: craftP,
                  transform: `translateY(${(1 - craftP) * -70 + (isClosing ? 34 : 0)}px) scale(${0.85 + craftP * 0.15})`,
                }}
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#b86b43] text-amber-50 shadow-md border border-amber-200/40">
                  <Sparkles className="h-7 w-7 text-amber-200" />
                </div>
                <span className="mt-1.5 text-[10px] font-semibold uppercase tracking-wider text-stone-700">
                  Artigianato
                </span>
              </div>
            </div>

            {/* Cuore caldo color ambra/miele che scende per ultimo */}
            <div
              className="relative z-20 -mb-6 transition-transform duration-150"
              style={{
                opacity: heartP,
                transform: `translateY(${(1 - heartP) * -55 + (isClosing ? 24 : 0)}px) scale(${0.8 + heartP * 0.25})`,
              }}
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-amber-600 text-white shadow-[0_0_25px_rgba(245,158,11,0.6)]">
                <Heart className="h-7 w-7 fill-white text-white" />
              </div>
            </div>

            {/* Scatola Naturale (Bee Box) con lembi mobili */}
            <div className="relative z-20 mt-4 w-64 sm:w-72">
              {/* Lembi superiori */}
              <div className="flex justify-between">
                <div
                  className="h-8 w-1/2 origin-bottom-left rounded-tl-md border border-amber-900/25 bg-[#c99b63] shadow-sm transition-transform duration-150"
                  style={{
                    transform: `rotate(${-lidOpenAmount * 115}deg)`,
                  }}
                />
                <div
                  className="h-8 w-1/2 origin-bottom-right rounded-tr-md border border-amber-900/25 bg-[#be8f56] shadow-sm transition-transform duration-150"
                  style={{
                    transform: `rotate(${lidOpenAmount * 115}deg)`,
                  }}
                />
              </div>

              {/* Corpo della Scatola */}
              <div className="relative flex h-36 flex-col items-center justify-center rounded-b-xl border-2 border-amber-900/25 bg-gradient-to-b from-[#d8ad77] to-[#c49257] shadow-xl">
                <div className="rounded-lg border border-amber-950/20 bg-[#faf6ef]/90 px-5 py-2.5 text-center shadow-sm">
                  <div className="font-serif text-xl font-bold tracking-wider text-stone-900">
                    BEE <span className="text-amber-600">BOX</span>
                  </div>
                  <div className="text-[10px] uppercase tracking-[0.22em] text-stone-600">
                    Sicilia · Autonomia
                  </div>
                </div>
              </div>
            </div>

            {/* Stato narrativo corrente */}
            <p className="relative z-10 mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-amber-900/80 text-center">
              {currentStepLabel}
            </p>
          </div>

          {/* Colonna Testo Affiancato */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-amber-800">
              <span className="h-px w-8 bg-amber-600" />
              <span>La Nostra Missione</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl font-light leading-[1.12] text-stone-900">
              Non è solo una scatola. <span className="italic text-amber-700">È autonomia.</span>
            </h2>

            <p className="text-base sm:text-lg leading-relaxed text-stone-700">
              Ogni Bee Box che scegli finanzia ore di lavoro reale, dignità e inclusione nel cuore della Sicilia.
              Scegli la qualità della nostra terra, partecipa al cambiamento.
            </p>

            <div className="pt-2">
              <a
                href="#prodotti"
                className="inline-flex items-center gap-2 rounded-full bg-stone-900 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-amber-50 transition-all hover:bg-amber-700"
              >
                Scegli la tua Bee Box
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
