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
      <div className="sticky top-0 min-h-[100dvh] flex items-center py-16 md:py-24 px-5 sm:px-6 md:px-14">
        <div className="mx-auto max-w-7xl w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 sm:gap-10 lg:gap-16 items-center">
            {/* Colonna Video Bee Box controllato dallo scorrimento */}
            <div className="relative overflow-hidden rounded-3xl border border-amber-900/15 bg-[#f4ead8] shadow-lg">
              <video
                ref={videoRef}
                muted
                playsInline
                preload="auto"
                autoPlay={reducedMotion}
                loop={reducedMotion}
                className="w-full h-auto aspect-[4/3] sm:aspect-[16/10] object-cover block"
              >
                <source src="/video/bee-box.mp4" type="video/mp4" />
              </video>

              {/* Sottile barra di avanzamento legata allo scroll */}
              {!reducedMotion && (
                <div className="absolute inset-x-0 bottom-0 h-1 bg-stone-900/15">
                  <div
                    className="h-full bg-amber-500 transition-[width] duration-75"
                    style={{ width: `${Math.round(progress * 100)}%` }}
                  />
                </div>
              )}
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
      </div>
    </section>
  )
}
