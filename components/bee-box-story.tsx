"use client"

import { useEffect, useRef, useState } from "react"

export function BeeBoxStory() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const targetTimeRef = useRef(0)
  const rafRef = useRef<number | null>(null)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (typeof window === "undefined") return
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (mq.matches) {
      setReducedMotion(true)
      return
    }

    const handleScroll = () => {
      const section = sectionRef.current
      const video = videoRef.current
      if (!section) return

      const rect = section.getBoundingClientRect()
      const viewportH = window.innerHeight
      const scrollable = Math.max(1, rect.height - viewportH)
      const scrolled = Math.max(0, Math.min(scrollable, -rect.top))
      const fraction = scrolled / scrollable

      setProgress(fraction)

      if (video && video.duration && !Number.isNaN(video.duration)) {
        targetTimeRef.current = fraction * video.duration
      }
    }

    const animate = () => {
      const video = videoRef.current
      if (video && video.readyState >= 2 && video.duration && !Number.isNaN(video.duration)) {
        const diff = targetTimeRef.current - video.currentTime
        if (Math.abs(diff) > 0.015) {
          video.currentTime += diff * 0.16
        }
      }
      rafRef.current = requestAnimationFrame(animate)
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    window.addEventListener("resize", handleScroll, { passive: true })
    rafRef.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("resize", handleScroll)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <section
      id="bee-box"
      ref={sectionRef}
      className="relative bg-[#faf6ef] text-stone-800 border-b border-amber-900/10 min-h-[175vh] md:min-h-[210vh]"
    >
      <div className="sticky top-0 min-h-[100dvh] flex items-center pt-20 pb-8 md:pt-24 md:pb-10 px-4 sm:px-6 md:px-10">
        <div className="mx-auto w-full max-w-[1400px] flex flex-col gap-5 md:gap-6">
          {/* Video Bee Box a quasi piena larghezza controllato dallo scorrimento */}
          <div className="relative w-full overflow-hidden rounded-2xl md:rounded-3xl border border-amber-900/15 bg-[#f4ead8] shadow-xl">
            <video
              ref={videoRef}
              muted
              playsInline
              preload="metadata"
              autoPlay={reducedMotion}
              loop={reducedMotion}
              className="w-full aspect-[16/9] max-h-[46dvh] sm:max-h-[50dvh] md:max-h-[52dvh] object-cover block"
            >
              <source src="/video/bee-box.mp4" type="video/mp4" />
            </video>

            {/* Sottile barra di avanzamento legata allo scroll */}
            {!reducedMotion && (
              <div className="absolute inset-x-0 bottom-0 h-1.5 bg-stone-900/15">
                <div
                  className="h-full bg-amber-500 transition-[width] duration-75"
                  style={{ width: `${Math.round(progress * 100)}%` }}
                />
              </div>
            )}
          </div>

          {/* Testo sotto al video, compatto e leggibile su desktop e mobile */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 px-1">
            <div className="max-w-2xl space-y-2.5">
              <div className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-amber-800">
                <span className="h-px w-8 bg-amber-600" />
                <span>La Nostra Missione</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light leading-[1.1] text-stone-900">
                Non è solo una scatola. <span className="italic text-amber-700">È autonomia.</span>
              </h2>

              <p className="text-sm sm:text-base md:text-lg leading-relaxed text-stone-700">
                Ogni Bee Box che scegli finanzia ore di lavoro reale, dignità e inclusione nel cuore della Sicilia.
                Scegli la qualità della nostra terra, partecipa al cambiamento.
              </p>
            </div>

            <div className="shrink-0">
              <a
                href="#prodotti"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-stone-900 px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-amber-50 transition-all hover:bg-amber-700"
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
