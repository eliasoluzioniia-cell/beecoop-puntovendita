"use client"

import { useEffect, useRef, useState } from "react"
import { Volume2, VolumeX } from "lucide-react"

export function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const userPausedRef = useRef(false)
  const [isPlaying, setIsPlaying] = useState(true)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const tryPlay = () => {
      if (userPausedRef.current) return
      audio
        .play()
        .then(() => {
          setIsPlaying(true)
          cleanupUnlock()
        })
        .catch(() => {
          // Il browser attende la prima interazione (es. clic su "Entra nel sogno")
        })
    }

    const cleanupUnlock = () => {
      window.removeEventListener("pointerdown", tryPlay)
      window.removeEventListener("keydown", tryPlay)
      window.removeEventListener("touchstart", tryPlay)
    }

    tryPlay()
    window.addEventListener("pointerdown", tryPlay, { passive: true })
    window.addEventListener("keydown", tryPlay, { passive: true })
    window.addEventListener("touchstart", tryPlay, { passive: true })

    return () => {
      cleanupUnlock()
    }
  }, [])

  const toggleMusic = () => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      userPausedRef.current = true
      audio.pause()
      setIsPlaying(false)
    } else {
      userPausedRef.current = false
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch((err) => console.warn("Riproduzione audio bloccata dal browser:", err))
    }
  }

  return (
    <>
      <audio ref={audioRef} autoPlay loop preload="auto">
        <source src="/assets/beecoop-inno.mp3" type="audio/mpeg" />
      </audio>

      <div className="fixed bottom-5 left-5 z-50">
        <button
          type="button"
          onClick={toggleMusic}
          role="switch"
          aria-checked={isPlaying}
          aria-label={isPlaying ? "Disattiva musica di sottofondo" : "Attiva musica di sottofondo"}
          className={`group flex items-center gap-2.5 rounded-full border px-4 py-2.5 text-xs font-semibold uppercase tracking-wider shadow-xl backdrop-blur-md transition-all duration-300 cursor-pointer ${
            isPlaying
              ? "border-amber-400 bg-amber-500 text-stone-950 shadow-[0_0_24px_rgba(245,158,11,0.45)]"
              : "border-amber-200/30 bg-stone-900/85 text-amber-100 hover:border-amber-400/70 hover:bg-stone-900"
          }`}
        >
          {isPlaying ? (
            <Volume2 className="h-4 w-4 animate-pulse shrink-0" />
          ) : (
            <VolumeX className="h-4 w-4 text-amber-300 shrink-0" />
          )}
          <span className="hidden sm:inline">{isPlaying ? "Musica ON" : "Musica OFF"}</span>
          {/* Mini interruttore visivo */}
          <span
            className={`relative inline-flex h-4 w-7 items-center rounded-full transition-colors ${
              isPlaying ? "bg-stone-900/30" : "bg-amber-100/20"
            }`}
          >
            <span
              className={`inline-block h-3 w-3 transform rounded-full bg-white shadow transition-transform ${
                isPlaying ? "translate-x-3.5" : "translate-x-0.5"
              }`}
            />
          </span>
        </button>
      </div>
    </>
  )
}
